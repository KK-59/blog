<script lang="ts">
	// Made-up but fixed "random" numbers, so the sky is the same every time.
	let seed = 7;
	const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

	// Little dots, drawn once and repeated across the sky.
	const width = 1100;
	const height = 800;
	const dots = Array.from({ length: 90 }, () => {
		const size = 0.5 + random() ** 3 * 1.3;
		const [x, y, light] = [random() * width, random() * height, 0.35 + random() * 0.6];
		return `<circle cx="${x.toFixed()}" cy="${y.toFixed()}" r="${size.toFixed(1)}" opacity="${light.toFixed(2)}"/>`;
	});
	const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" fill="#fff8e1">${dots.join('')}</svg>`;

	// A few bigger ones that twinkle. x is % across, y is % down the first screen.
	// Small screens are full of writing, so they only get the ones at the edge.
	const twinkles = [
		{ x: 5, y: 9, size: 14 },
		{ x: 31, y: 5, size: 11 },
		{ x: 47, y: 4, size: 15 },
		{ x: 62, y: 5, size: 12 },
		{ x: 70, y: 27, size: 15 },
		{ x: 97, y: 2, size: 12, edge: true },
		{ x: 80, y: 46, size: 12 },
		{ x: 97.4, y: 36, size: 14, edge: true },
		{ x: 4, y: 41, size: 12 },
		{ x: 72, y: 55, size: 10 }
	];
</script>

<!-- Only shows at night. Just scenery, behind everything else. -->
<div class="night" aria-hidden="true">
	<div
		class="stars"
		style:background-image="url('data:image/svg+xml,{encodeURIComponent(tile)}')"
	></div>

	{#each twinkles as star, i (i)}
		<svg
			class={['star', { edge: star.edge }]}
			viewBox="-10 -10 20 20"
			style:left="{star.x}%"
			style:top="{star.y}svh"
			style:width="{star.size}px"
			style:--tempo="{2.5 + (i % 4) * 0.8}s"
		>
			<path d="M0-10Q1.3-1.6 9-.3 1.6 1.4.4 10-1.5 1.5-9.5.4-1.4-1.5 0-10z" />
		</svg>
	{/each}
</div>

<style>
	.night {
		display: none;
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}

	:global([data-night]) .night {
		display: block;
	}

	.stars {
		position: absolute;
		inset: 0;
		/* Fewer and fainter towards the ground */
		mask-image: linear-gradient(black, black calc(100% - 60rem), transparent calc(100% - 24rem));
	}

	.star {
		position: absolute;
		fill: #fff3c4;
		animation: twinkle var(--tempo) ease-in-out calc(var(--tempo) * -0.6) infinite alternate;
	}

	@media (max-width: 999px) {
		.stars {
			opacity: 0.45; /* so they don't look like full stops */
		}

		.star:not(.edge) {
			display: none;
		}
	}

	@keyframes twinkle {
		from {
			opacity: 0.25;
			transform: scale(0.75);
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.star {
			animation: none;
		}
	}
</style>
