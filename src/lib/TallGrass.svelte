<script lang="ts">
	import upright from './assets/grass/upright.webp';
	import windy from './assets/grass/windy.webp';
	import { tallTufts } from './scenery.js';
</script>

<div class="tufts" aria-hidden="true">
	{#each tallTufts as tuft, i (i)}
		<img
			src={tuft.windy ? windy : upright}
			alt=""
			draggable="false"
			style:left="{tuft.x}%"
			style:height="calc(var(--u) * {tuft.height})"
			style:transform="translateX(-50%) scaleX({i % 2 ? -1 : 1})"
			style:--light={i % 3 ? 1.78 : 1.95}
		/>
	{/each}
</div>

<style>
	.tufts {
		position: absolute;
		inset: auto 0;
		bottom: calc(var(--u) * 44);
		height: 0;
		/* Just in front of the furthest row of grass, and behind every flower. */
		z-index: 90;
		pointer-events: none;
	}

	img {
		position: absolute;
		bottom: 0;
		max-width: none;
		filter: brightness(calc(var(--light) * var(--grass-light))) var(--grass-tint);
		/* Rounds off the corners of each clump so it melts into its neighbours. */
		mask-image: radial-gradient(ellipse 52% 105% at 50% 100%, black 72%, transparent);
	}
</style>
