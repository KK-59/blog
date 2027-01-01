<script lang="ts">
	// x: % across the field, y: % up it, depth: same as the flowers, 0 is the front
	const fireflies = [
		{ x: 4, y: 58, depth: 30 },
		{ x: 11, y: 30, depth: 5 },
		{ x: 20, y: 76, depth: 50 },
		{ x: 27, y: 42, depth: 12 },
		{ x: 35, y: 84, depth: 60 },
		{ x: 41, y: 27, depth: 0 },
		{ x: 50, y: 62, depth: 30 },
		{ x: 57, y: 80, depth: 55 },
		{ x: 64, y: 36, depth: 8 },
		{ x: 71, y: 70, depth: 40 },
		{ x: 78, y: 25, depth: 0 },
		{ x: 84, y: 88, depth: 60 },
		{ x: 92, y: 48, depth: 15 },
		{ x: 97, y: 74, depth: 45 }
	];
</script>

<!-- Only come out at night. -->
{#each fireflies as fly, i (i)}
	<span
		class="firefly"
		aria-hidden="true"
		style:left="{fly.x}%"
		style:bottom="{fly.y}%"
		style:z-index={402 - fly.depth * 2}
		style:--size="{6 - fly.depth * 0.04}px"
		style:--tempo="{7 + (i % 5) * 1.3}s"
		style:--way={i % 2 ? -1 : 1}
	></span>
{/each}

<style>
	.firefly {
		display: none;
		position: absolute;
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		background: #fff6b0;
		box-shadow:
			0 0 6px 2px rgb(255 226 110 / 0.8),
			0 0 18px 7px rgb(255 214 90 / 0.3);
		pointer-events: none;
		animation: wander var(--tempo) ease-in-out calc(var(--tempo) * var(--way) * -0.45 - 5s) infinite;
	}

	:global([data-night]) .firefly {
		display: block;
	}

	@keyframes wander {
		0%,
		100% {
			opacity: 0.15;
			transform: none;
		}
		25% {
			opacity: 1;
			transform: translate(calc(var(--way) * 1.6rem), -1.2rem);
		}
		50% {
			opacity: 0.3;
			transform: translate(calc(var(--way) * 2.6rem), 0.3rem);
		}
		75% {
			opacity: 1;
			transform: translate(calc(var(--way) * 0.8rem), 1rem);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.firefly {
			animation: none;
		}
	}
</style>
