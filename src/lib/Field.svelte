<script lang="ts">
	import Fireflies from './Fireflies.svelte';
	import Plant from './Plant.svelte';
	import GrassRow from './GrassRow.svelte';
	import TallGrass from './TallGrass.svelte';
	import { fillerImage, flowerImage, flowers, type FlowerName } from './flowers.js';
	import { extraFlowers, grassRows, leaves } from './scenery.js';
	import { thoughts, type Thought } from './thoughts.js';

	let { showThoughts }: { showThoughts: boolean } = $props();
</script>

{#snippet flower(
	plant: { flower: FlowerName; x: number; depth: number; flip?: boolean },
	thought?: Thought
)}
	<Plant
		image={flowerImage(plant.flower)}
		x={plant.x}
		depth={plant.depth}
		height={flowers[plant.flower].height}
		stem={flowers[plant.flower].stem}
		flip={plant.flip}
		Thought={thought?.Content}
	/>
{/snippet}

<section
	class="viewport"
	aria-label={showThoughts ? 'Flowers, some with a little thought' : 'Flowers'}
>
	<div class="field">
		<!-- Stand-in scenery until the real background is drawn. -->
		<svg class="hills" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
			<path d="M0 22 C25 21 45 23 68 22 S92 21 100 22 V100 H0Z" />
		</svg>

		{#each leaves as leaf, i (i)}
			<Plant
				image={fillerImage(leaf.name)}
				x={leaf.x}
				depth={leaf.depth}
				height={36}
				flip={leaf.flip}
			/>
		{/each}

		{#each grassRows as depth, index (depth)}
			<GrassRow {depth} {index} />
		{/each}

		<TallGrass />

		{#each extraFlowers as extra, i (i)}
			{@render flower(extra)}
		{/each}

		{#each thoughts as thought (thought.slug)}
			{@render flower(thought, showThoughts ? thought : undefined)}
		{/each}

		<Fireflies />
	</div>
</section>

<style>
	/* --u is the field's unit of size: everything in it scales with this. */
	.viewport {
		--u: 0.85svh;
		flex: none;
		height: calc(var(--u) * 59);
		overflow: auto hidden;
		overscroll-behavior-x: contain;
	}

	/* On narrow screens the field is wider than the phone, and you swipe through it. */
	.field {
		position: relative;
		width: max(100vw, calc(var(--u) * 150));
		height: 100%;
		overflow: hidden;
	}

	.hills {
		fill: var(--hill);
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
</style>
