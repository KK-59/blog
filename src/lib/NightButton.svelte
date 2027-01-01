<script lang="ts">
	import { onMount } from 'svelte';

	// src/app.html sets this before the page shows, so there's no flash of daytime.
	const root = () => document.documentElement;
	let night = $state(false);

	onMount(() => {
		night = root().hasAttribute('data-night');
	});

	function change() {
		night = !night;
		root().toggleAttribute('data-night', night);
		try {
			localStorage.setItem('night', String(night));
		} catch {
			// Some private windows can't save it, so it just lasts until they leave.
		}
	}

	function clicked() {
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		// Fades between day and night in browsers that can.
		if (document.startViewTransition && !calm) document.startViewTransition(change);
		else change();
	}
</script>

<button onclick={clicked} aria-label="Night mode" aria-pressed={night}>
	<svg viewBox="0 0 24 24" aria-hidden="true">
		{#if night}
			<circle cx="12" cy="12" r="4.3" />
			<path
				d="M12 2.2v2.6M12 19.2v2.6M2.2 12h2.6M19.2 12h2.6M5.1 5.1l1.8 1.8M17.1 17.1l1.8 1.8M5.1 18.9l1.8-1.8M17.1 6.9l1.8-1.8"
			/>
		{:else}
			<path d="M20 14.6A8.6 8.6 0 0 1 9.4 4 8.6 8.6 0 1 0 20 14.6z" />
		{/if}
	</svg>
</button>

<style>
	button {
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: none;
		cursor: pointer;
		pointer-events: auto;
	}

	svg {
		width: 1.5rem;
		fill: none;
		stroke: var(--ink);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	button:hover svg {
		fill: var(--ink);
	}

	button:focus-visible {
		outline: 3px solid var(--accent);
	}

	/* Phones don't have room for it beside the links, so it goes just below them. */
	@media (max-width: 699px) {
		button {
			position: absolute;
			top: 3.4rem;
			right: 0.9rem;
		}
	}

	@media (min-width: 700px) {
		button {
			margin: 0 -0.5rem; /* so the gap beside it looks the same as the others */
		}
	}
</style>
