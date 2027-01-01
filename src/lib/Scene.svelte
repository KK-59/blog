<script lang="ts">
	import type { Snippet } from 'svelte';
	import Clouds from './Clouds.svelte';
	import Field from './Field.svelte';
	import Menu from './Menu.svelte';
	import NightSky from './NightSky.svelte';

	interface Props {
		children: Snippet;
		/** Whether some of the flowers have a little thought */
		thoughts?: boolean;
	}

	let { children, thoughts = false }: Props = $props();
</script>

<!-- Every page: clouds behind, the menu, the page's own content, flowers at the bottom. -->
<div class="scene">
	<NightSky />
	<Clouds />
	<header><Menu /></header>
	<main>{@render children()}</main>
	<Field showThoughts={thoughts} />
</div>

<style>
	.scene {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: 100svh;
		background: linear-gradient(var(--sky), var(--horizon) 70%);
	}

	main {
		position: relative;
		flex: 1;
	}

	/* Links stay above the cat, so she never blocks them. */
	main :global(:is(a, button)) {
		position: relative;
		z-index: 950;
	}
</style>
