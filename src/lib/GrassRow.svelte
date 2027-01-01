<script lang="ts">
	import upright from './assets/grass/upright.webp';
	import windy from './assets/grass/windy.webp';

	let { depth, index }: { depth: number; index: number } = $props();

	// Each row is a strip of repeating tufts. Three layers of different widths,
	// shifted by row, keep the pattern from being obvious.
	const scale = $derived(1 - Math.min(depth, 90) * 0.006);
	// Paler in the distance, with every other row a touch lighter so the blades stand out.
	const light = $derived(1.15 + Math.min(Math.max(depth, 0), 90) * 0.007 + (index % 2) * 0.28);
</script>

<div
	class="row"
	style:--ground="calc(var(--u) * {4 + depth * 0.26})"
	style:--light={light}
	style:--h="calc(var(--u) * {15 * scale})"
	style:--shift="calc(var(--u) * {(depth * 37) % 100})"
	style:--tempo="{5 + (Math.abs(depth) % 7) / 3}s"
	style:z-index={Math.round(400 - depth * 2) + 1}
	style:background-image="url({windy}), url({upright}), url({upright})"
></div>

<style>
	.row {
		position: absolute;
		inset: auto -3%;
		bottom: var(--ground);
		height: var(--h);
		background-repeat: repeat-x;
		background-size:
			auto 82%,
			auto 100%,
			auto 78%;
		background-position:
			var(--shift) 100%,
			calc(var(--shift) * -0.6) 100%,
			calc(var(--shift) * 1.7 + var(--h) * 0.5) 100%;
		transform-origin: 50% 100%;
		pointer-events: none;
		filter: brightness(calc(var(--light) * var(--grass-light))) var(--grass-tint);
		animation: breeze var(--tempo) ease-in-out calc(var(--tempo) * -0.4) infinite alternate;
	}

	@keyframes breeze {
		from {
			transform: skewX(-2deg);
		}
		to {
			transform: skewX(2.5deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.row {
			animation: none;
		}
	}
</style>
