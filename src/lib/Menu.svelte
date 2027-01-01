<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import NightButton from './NightButton.svelte';

	const links = [
		{ label: 'home', href: resolve('/(garden)') },
		{ label: 'resume', href: resolve('/(pages)/resume') },
		{ label: 'projects', href: resolve('/(pages)/projects') },
		{ label: 'contact me', href: resolve('/(pages)/contact') }
	];
</script>

<nav aria-label="Main menu">
	{#each links as link (link.label)}
		<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
			{link.label}
		</a>
	{/each}
	<NightButton />
</nav>

<style>
	nav {
		position: relative;
		z-index: 950; /* above the cat, so she never blocks a link */
		display: flex;
		justify-content: space-between; /* spreads across the phone */
		max-width: 26rem;
		padding: 1rem 1.5rem 0;
		font-size: clamp(1rem, 4.8vw, 1.15rem);
		pointer-events: none; /* the gaps between links still let you click the cat */
	}

	a {
		pointer-events: auto;
		padding: 0.4rem 0;
		color: var(--ink);
		font-weight: 500;
		text-decoration: none;
	}

	a:hover,
	[aria-current='page'] {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 5px;
	}

	a:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 4px;
		border-radius: 0.25rem;
	}

	/* On wider screens it's in the top right, a little higher than the name. */
	@media (min-width: 700px) {
		nav {
			position: absolute;
			top: calc(var(--top) - 1rem);
			right: clamp(2rem, 5vw, 6rem);
			align-items: center;
			gap: clamp(1.25rem, 2.2vw, 2rem);
			max-width: none;
			padding: 0;
		}
	}
</style>
