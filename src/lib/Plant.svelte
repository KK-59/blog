<script lang="ts">
	import type { Component } from 'svelte';
	import type { Picture } from '@sveltejs/enhanced-img';

	interface Props {
		image: Picture;
		/** Left to right, 0 to 100 */
		x: number;
		/** 0 is the front of the field, 100 is the back */
		depth: number;
		/** % of the screen height when at the front */
		height: number;
		stem?: number;
		flip?: boolean;
		/** Shown in a bubble when you hover or tap; without one, it's just scenery */
		Thought?: Component;
	}

	let { image, x, depth, height, stem = 0.5, flip = false, Thought }: Props = $props();

	const origin = $derived(flip ? 1 - stem : stem);
	// Different for each plant, so they don't all sway in step.
	const tempo = $derived(4 + ((x * 7 + depth * 3) % 30) / 10);

	const id = $props.id();
	let plant: HTMLElement;
	let button = $state<HTMLElement>();
	let bubble = $state<HTMLElement>();
	let open = $state(false);
	let closing: ReturnType<typeof setTimeout>;

	function show() {
		clearTimeout(closing);
		if (open || !button || !bubble) return;
		open = true;
		bubble.showPopover();
		// Just above the flower, but never off the edge of the screen.
		const flower = button.getBoundingClientRect();
		const { offsetWidth: width, offsetHeight: height } = bubble;
		const left = flower.left + flower.width / 2 - width / 2;
		bubble.style.left = `${Math.max(8, Math.min(left, innerWidth - width - 8))}px`;
		bubble.style.top = `${Math.max(8, flower.top + 8 - height)}px`;
	}

	function hide() {
		clearTimeout(closing);
		if (!open) return;
		open = false;
		bubble?.hidePopover();
	}

	const inside = (target: EventTarget | null) => target instanceof Node && plant.contains(target);
</script>

<svelte:window
	onkeydown={(event) => event.key === 'Escape' && hide()}
	onpointerdown={(event) => !inside(event.target) && hide()}
	onscrollcapture={(event) => !inside(event.target) && hide()}
/>

{#snippet drawing()}
	<span class="sway">
		<enhanced:img src={image} alt="" draggable="false" class={{ flip }} />
	</span>
{/snippet}

<!-- The mouse and focus handlers are for the button and bubble inside. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="plant"
	bind:this={plant}
	onpointerenter={(event) => event.pointerType === 'mouse' && show()}
	onpointerleave={(event) => {
		// A moment's grace, so you can move onto the bubble.
		if (event.pointerType === 'mouse') closing = setTimeout(hide, 150);
	}}
	onfocusin={show}
	onfocusout={(event) => event.relatedTarget && !inside(event.relatedTarget) && hide()}
	style:--x="{x}%"
	style:--ground="calc(var(--u) * {6 + depth * 0.26})"
	style:--height="calc(var(--u) * {height * Math.max(1 - depth * 0.006, 0.2)})"
	style:--origin="{origin * 100}%"
	style:--shift="{origin * -100}%"
	style:--tempo="{tempo}s"
	style:z-index={Math.round(400 - depth * 2)}
>
	{#if Thought}
		<button bind:this={button} onclick={show} aria-label="A little thought" aria-describedby={id}>
			{@render drawing()}
		</button>
		<div class="bubble" {id} popover="manual" bind:this={bubble}><Thought /></div>
	{:else}
		{@render drawing()}
	{/if}
</div>

<style>
	.plant {
		position: absolute;
		left: var(--x);
		bottom: var(--ground);
		height: var(--height);
		transform: translateX(var(--shift));
		pointer-events: none;
	}

	button {
		display: block;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
		height: 100%;
		color: inherit;
		pointer-events: auto;
		transform-origin: var(--origin) 100%;
		transition: transform 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.6);
		-webkit-tap-highlight-color: transparent;
	}

	button:hover,
	button:focus-visible {
		transform: scale(1.07);
	}

	button:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 4px;
		border-radius: 0.75rem;
	}

	.sway {
		display: block;
		height: 100%;
		transform-origin: var(--origin) 100%;
		animation: sway var(--tempo) ease-in-out calc(var(--tempo) * -0.37) infinite alternate;
	}

	.sway :global(picture) {
		display: block;
		height: 100%;
	}

	.sway :global(img) {
		display: block;
		width: auto;
		max-width: none;
		height: 100%;
		user-select: none;
		filter: var(--flower-light);
	}

	.sway :global(img.flip) {
		transform: scaleX(-1);
	}

	.bubble {
		position: fixed;
		inset: auto;
		width: max-content;
		max-width: min(17rem, calc(100vw - 1rem));
		max-height: 60svh;
		margin: 0;
		padding: 0.6rem 0.9rem;
		overflow-y: auto;
		border: 1.5px solid var(--ink);
		border-radius: 1rem;
		background: var(--paper);
		color: var(--soft-ink);
		font-size: 0.9rem;
		line-height: 1.4;
		pointer-events: auto;
	}

	.bubble :global(p) {
		margin: 0;
	}

	.bubble :global(p + p) {
		margin-top: 0.5rem;
	}

	.bubble :global(a) {
		color: inherit;
	}

	@keyframes sway {
		from {
			transform: rotate(-1.6deg);
		}
		to {
			transform: rotate(1.6deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sway {
			animation: none;
		}

		button {
			transition: none;
		}
	}
</style>
