<script lang="ts">
	import Scene from '#lib/Scene.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<Scene>
	<article>
		{@render children()}
	</article>
</Scene>

<style>
	/* Lines up with the text on the front page, in src/lib/About.svelte */
	article {
		box-sizing: content-box;
		max-width: 50rem;
		padding: 1.75rem 1.5rem 0 clamp(1.5rem, 15vw - 3.5rem, 13rem);
		font-size: 1.0625rem;
		line-height: 1.5;
	}

	article :global(h1) {
		margin: 0 0 0.75rem;
		font-family: 'Sour Gummy', 'Fredoka', sans-serif;
		font-size: 2rem;
		font-weight: 500;
		line-height: 1.1;
	}

	/* Leaves room above for the cat */
	@media (min-width: 700px) {
		article {
			padding-top: var(--top);
		}
	}

	/* Some open sky for clouds on the right */
	@media (min-width: 1000px) {
		article {
			padding-right: 11rem;
		}
	}
</style>
