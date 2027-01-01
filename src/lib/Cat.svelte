<script lang="ts">
	import { onMount } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { afterNavigate } from '$app/navigation';

	// ---- Things to play with ----
	const size = 104; // how wide she is, in pixels
	const speed = 130; // how fast she runs, in pixels a second
	const stride = 0.15; // seconds per running drawing: lower is quicker legs
	const breath = 1.1; // seconds per breath
	const sitFor = [10, 20]; // shortest and longest sit, in seconds
	const sleepFor = [20, 40];
	const bites = [1, 0.7, 0.7, 1.8]; // seconds for each eating drawing, when she's double-clicked
	const sleepiness = 0.3; // chance of a nap instead of a sit: 0 is never, 1 is always
	const moveAway = 0.4; // chance of leaving for the other area, up top or the field
	const wander = 450; // how far she usually goes in one run, in pixels

	// She only comes out when there's room, so not on phones, even held sideways.
	const roomy = new MediaQuery('(min-width: 700px) and (min-height: 500px)');

	const files = import.meta.glob<string>('./assets/cat/*.webp', { eager: true, import: 'default' });
	const drawings = Object.entries(files).map(([path, src]) => ({
		name: path.split('/').pop()!.replace('.webp', ''),
		src
	}));

	// She only ever runs left and right, along one of these: the top of the name, the top
	// of the menu, or a number for how far back in the field. To change, she runs off the
	// side of the screen and comes back in somewhere else.
	type Path = 'name' | 'menu' | number;

	let ready = $state(false);
	let x = $state(0); // middle of the cat, measured from the left of the page
	let y = $state(0); // the cat's feet, measured from the top of the page
	let layer = $state(2);
	let facingRight = $state(false);
	let drawing = $state('sit-up');

	let mood: 'sit' | 'sleep' | 'run' | 'away' | 'eat' = 'sit';
	let path: Path = 'name';
	let targetX = 0;
	let next: { path: Path; x: number } | null = null; // where she's going after running off
	let timeLeft = 8;
	let still = false; // for people who have asked their device for less motion
	let clock = 0;
	let nextBlink = 2;
	let eaten = 0; // seconds since she started her fish
	let secondClick: ReturnType<typeof setTimeout> | undefined; // waiting to see if there's one

	const between = (low: number, high: number) => low + Math.random() * (high - low);

	/** Measurements of the flower field. They match the sizes in Field, Plant and GrassRow. */
	function measureField() {
		const box = document.querySelector('.viewport')!.getBoundingClientRect();
		return { bottom: box.bottom + scrollY, unit: box.height / 59 };
	}

	/** The name, which is only on the front page. */
	const findName = () => document.querySelector('main section h1');

	/** The height of her feet on a path. */
	function heightOf(path: Path) {
		if (path === 'name') {
			const name = findName();
			if (!name) return y; // just left the front page, so stay level until she's gone
			const box = textBox(name);
			return box.top + scrollY + box.height * 0.24;
		}
		if (path === 'menu') {
			const box = textBox(document.querySelector('nav a')!);
			return box.top + scrollY + box.height * 0.2;
		}
		const { bottom, unit } = measureField();
		return bottom - unit * (6 + path * 0.26);
	}

	/** What she's in front of. */
	function layerOf(path: Path) {
		if (typeof path !== 'number') return 2;
		// Behind just enough grass for the blades to brush over her without hiding her.
		return Math.round(400 - Math.min(path * 1.42 - 42, path) * 2);
	}

	function textBox(element: Element) {
		const range = document.createRange();
		range.selectNodeContents(element);
		return range.getBoundingClientRect();
	}

	/** Where the writing on the page ends, so she can keep below it in the field. */
	function endOfText() {
		const writing = document.querySelectorAll('main :is(h1, p, li, a, iframe, form)');
		return Math.max(...[...writing].map((item) => item.getBoundingClientRect().bottom)) + scrollY;
	}

	/** Whether she'd be on screen and clear of the writing. */
	function isFree(path: Path) {
		if (path === 'name' && !findName()) return false;
		const feet = heightOf(path);
		const head = feet - size * 0.5;
		const visible = head > scrollY && feet < scrollY + innerHeight - 5;
		return visible && (typeof path !== 'number' || head > endOfText());
	}

	function pickDepth() {
		const depths = Array.from({ length: 12 }, () => between(5, 95));
		return depths.find(isFree);
	}

	/** Places to stop along a path. */
	function stopsOn(path: Path) {
		if (typeof path === 'number') {
			return Array.from({ length: 12 }, () => between(0.08, 0.92) * innerWidth);
		}
		const words = path === 'name' ? [findName()!] : [...document.querySelectorAll('nav a')];
		return words.map(textBox).flatMap((box) => {
			const inset = Math.min(size * 0.3, box.width / 2);
			return Array.from({ length: 8 }, () => {
				const stop = between(box.left + inset, box.right - inset);
				return Math.min(Math.max(stop, size / 2), innerWidth - size / 2);
			});
		});
	}

	const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

	function runSomewhere() {
		// From the name or the menu, it's always the side that doesn't cross the other one.
		const left = path === 'name' || (path !== 'menu' && x < innerWidth / 2);
		const upTop: Path[] = left ? ['name', 'menu'] : ['menu', 'name'];
		const field = pickDepth();
		const others = typeof path === 'number' ? [...upTop, field] : [field, ...upTop];
		const other = others.find((other) => other !== undefined && other !== path && isFree(other));
		const stops = isFree(path) ? stopsOn(path).filter((stop) => Math.abs(stop - x) > 60) : [];

		if (other !== undefined && (!stops.length || Math.random() < moveAway)) {
			// Off the nearest side. In the field she comes back in from that same side.
			const choices = stopsOn(other);
			const near = choices.filter((stop) => stop < innerWidth / 2 === left);
			next = { path: other, x: pick(near.length ? near : choices) };
			targetX = left ? -size : innerWidth + size;
		} else if (stops.length) {
			const near = stops.filter((stop) => Math.abs(stop - x) < wander);
			next = null;
			targetX = pick(near.length ? near : stops);
		} else {
			// Nowhere to go, such as halfway down a long page.
			settle();
			return;
		}
		mood = 'run';
	}

	function settle() {
		mood = Math.random() < sleepiness ? 'sleep' : 'sit';
		timeLeft = mood === 'sleep' ? between(sleepFor[0], sleepFor[1]) : between(sitFor[0], sitFor[1]);
	}

	/** One click sends her running and two give her a fish. */
	function clicked() {
		if (secondClick) {
			clearTimeout(secondClick);
			secondClick = undefined;
			if (mood === 'eat') return;
			mood = 'eat';
			eaten = 0;
		} else {
			secondClick = setTimeout(() => {
				secondClick = undefined;
				if (!still && mood !== 'eat') runSomewhere();
			}, 350);
		}
	}

	function eat(seconds: number) {
		eaten += seconds;
		let end = 0;
		const bite = bites.findIndex((length) => eaten < (end += length));
		if (bite >= 0) {
			drawing = `eat-${bite + 1}`;
			return;
		}
		// All gone. If she was on her way somewhere she carries on, otherwise she sits a while.
		mood = x === targetX ? 'sit' : 'run';
		timeLeft = between(sitFor[0], sitFor[1]);
		nextBlink = clock + 2;
		drawing = 'sit-up';
	}

	function update(seconds: number) {
		clock += seconds;
		if (mood === 'eat') {
			y = heightOf(path);
			eat(seconds);
			return;
		}
		if (mood === 'run') {
			const distance = targetX - x;
			const step = speed * seconds;
			facingRight = distance > 0;
			if (Math.abs(distance) > step) {
				x += Math.sign(distance) * step;
			} else {
				x = targetX;
				if (next) {
					mood = 'away';
					timeLeft = between(0.5, 1.5);
				} else settle();
			}
		} else {
			timeLeft -= seconds;
			if (timeLeft <= 0) {
				if (mood === 'away' && next) {
					path = next.path;
					// The name is on the left and the menu on the right, so she never crosses the other.
					if (path === 'name') x = -size;
					if (path === 'menu') x = innerWidth + size;
					targetX = next.x;
					next = null;
					mood = 'run';
				} else runSomewhere();
			}
		}

		y = heightOf(path);
		layer = layerOf(path);

		if (mood === 'run') {
			drawing = Math.floor(clock / stride) % 2 ? 'run-1' : 'run-2';
			return;
		}
		if (clock > nextBlink + 0.18) nextBlink = clock + between(1.5, 5);
		const eyesClosed = clock > nextBlink;
		const pose = mood === 'sleep' ? 'sleep' : eyesClosed ? 'blink' : 'sit';
		// Breathes more slowly when it's asleep.
		const puffed = Math.floor(clock / (mood === 'sleep' ? breath * 1.6 : breath)) % 2 === 0;
		drawing = `${pose}-${puffed ? 'up' : 'down'}`;
	}

	/** Puts the cat straight onto the name, or the menu on other pages. */
	function appear() {
		path = findName() ? 'name' : 'menu';
		next = null;
		x = targetX = stopsOn(path)[0];
		y = heightOf(path);
		layer = layerOf(path);
		mood = 'sit';
		timeLeft = 8;
		ready = true;
	}

	// On a new page the name or field she was in may be out of sight, so she finds another spot.
	afterNavigate(({ from, to }) => {
		if (!ready || from?.url.pathname === to?.url.pathname) return;
		if (still) appear();
		else if (next) {
			if (next.path === 'name' && !findName()) next = { path: 'menu', x: pick(stopsOn('menu')) };
		} else if (!isFree(path)) runSomewhere();
	});

	onMount(() => {
		let frame = 0;
		let last = 0;
		let screenWidth = innerWidth;
		const calm = matchMedia('(prefers-reduced-motion: reduce)');
		still = calm.matches;

		function tick(now: number) {
			// After a pause, such as a hidden tab, carry on from where it was.
			const seconds = Math.min((now - last) / 1000, 0.05);
			last = now;
			if (ready && roomy.current && (!still || mood === 'eat')) update(seconds);
			frame = requestAnimationFrame(tick);
		}

		function resized() {
			// Phones fire this when the address bar hides, which doesn't move the text.
			if (innerWidth === screenWidth) return;
			screenWidth = innerWidth;
			appear();
		}

		const motionChanged = () => {
			still = calm.matches;
			if (still) {
				appear();
				drawing = 'sit-up';
			}
		};

		document.fonts.ready.then(() => {
			appear();
			frame = requestAnimationFrame(tick);
		});
		addEventListener('resize', resized);
		calm.addEventListener('change', motionChanged);
		return () => {
			cancelAnimationFrame(frame);
			clearTimeout(secondClick);
			removeEventListener('resize', resized);
			calm.removeEventListener('change', motionChanged);
		};
	});
</script>

{#if ready && roomy.current}
	<div class="edges">
		<div
			class="cat"
			aria-hidden="true"
			style:width="{size}px"
			style:z-index={layer}
			style:transform="translate({x - size / 2}px, {y - size * (197 / 350)}px)"
		>
			{#each drawings as item (item.name)}
				<img
					src={item.src}
					alt=""
					draggable="false"
					class={{ shown: item.name === drawing, flip: facingRight }}
				/>
			{/each}
		</div>
		<!-- What you click on. It's separate so it works even when she's behind a flower.
	     It's only a bit of fun, so keyboards and screen readers skip it. -->
		<button
			class="touch"
			onclick={clicked}
			tabindex="-1"
			aria-hidden="true"
			style:width="{size * 0.8}px"
			style:height="{size * 0.45}px"
			style:transform="translate({x - size * 0.4}px, {y - size * 0.45}px)"
		></button>
	</div>
{/if}

<style>
	/* Hides her past the sides of the screen, so the page doesn't scroll sideways. */
	.edges {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 0;
		overflow-x: clip;
	}

	.cat,
	.touch {
		position: absolute;
		top: 0;
		left: 0;
		will-change: transform;
	}

	.cat {
		aspect-ratio: 350 / 200;
		pointer-events: none;
	}

	:global([data-night]) .cat {
		filter: brightness(0.88);
	}

	.touch {
		z-index: 900;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}

	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		visibility: hidden;
		user-select: none;
	}

	.shown {
		visibility: visible;
	}

	.flip {
		transform: scaleX(-1);
	}
</style>
