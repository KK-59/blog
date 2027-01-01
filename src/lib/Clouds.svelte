<script lang="ts">
	import a from './assets/clouds/a.png?enhanced';
	import b from './assets/clouds/b.png?enhanced';
	import c from './assets/clouds/c.png?enhanced';

	/**
	 * x: from the left, y: from the top, size: how wide, tempo: seconds per drift (higher is slower).
	 * Each list is for one range of screen widths. Clouds always pass behind the text.
	 */
	const skies = {
		phone: [
			{ image: b, x: '28%', y: '3.9rem', size: 7.5, tempo: 24, flip: true },
			{ image: a, x: '68%', y: '3.4rem', size: 7, tempo: 16 },
			{ image: b, x: '8%', y: '19rem', size: 9, tempo: 21 },
			{ image: c, x: '55%', y: '38rem', size: 8, tempo: 18, flip: true }
		],
		laptop: [
			{ image: b, x: '18%', y: '2.6rem', size: 10, tempo: 19 },
			{ image: c, x: '40%', y: '0.9rem', size: 7, tempo: 25 },
			{ image: a, x: '50%', y: '11rem', size: 11, tempo: 21 },
			{ image: b, x: '5%', y: '19rem', size: 10, tempo: 23, flip: true },
			{ image: a, x: '84%', y: '9rem', size: 8.5, tempo: 16 },
			{ image: b, x: '80%', y: '23rem', size: 9, tempo: 21 }
		],
		wide: [
			{ image: b, x: '18%', y: '2.6rem', size: 11, tempo: 19 },
			{ image: c, x: '40%', y: '0.9rem', size: 8, tempo: 25 },
			{ image: a, x: '47%', y: '11rem', size: 12, tempo: 21 },
			{ image: b, x: '6%', y: '19rem', size: 11.5, tempo: 23, flip: true },
			{ image: a, x: '76%', y: '9rem', size: 13, tempo: 16 },
			{ image: b, x: '85%', y: '23rem', size: 10, tempo: 21 },
			{ image: c, x: '60%', y: '25rem', size: 9, tempo: 24, flip: true }
		]
	};
</script>

<!-- Just scenery: they sit behind the text and drift slowly back and forth. -->
<div class="sky" aria-hidden="true">
	{#each Object.entries(skies) as [screen, clouds] (screen)}
		<div class={screen}>
			{#each clouds as cloud, i (i)}
				<div
					class="cloud"
					style:left={cloud.x}
					style:top={cloud.y}
					style:width="{cloud.size}rem"
					style:--tempo="{cloud.tempo}s"
				>
					<enhanced:img
						src={cloud.image}
						alt=""
						loading="lazy"
						class={{ flip: 'flip' in cloud && cloud.flip }}
					/>
				</div>
			{/each}
		</div>
	{/each}
</div>

<style>
	.sky {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		/* How see-through the clouds are: 0 is invisible, 1 is solid. */
		opacity: 0.075;
	}

	/* Pale clouds on a dark sky */
	:global([data-night]) .sky {
		opacity: 0.1;
	}

	.cloud {
		position: absolute;
		animation: drift var(--tempo) ease-in-out calc(var(--tempo) * -0.5) infinite alternate;
	}

	.cloud :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}

	.cloud :global(img.flip) {
		transform: scaleX(-1);
	}

	.laptop,
	.wide {
		display: none;
	}

	@media (min-width: 1000px) {
		.phone {
			display: none;
		}

		.laptop {
			display: block;
		}
	}

	@media (min-width: 1360px) {
		.laptop {
			display: none;
		}

		.wide {
			display: block;
		}
	}

	@keyframes drift {
		from {
			transform: translateX(-1rem);
		}
		to {
			transform: translateX(1rem);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cloud {
			animation: none;
		}
	}
</style>
