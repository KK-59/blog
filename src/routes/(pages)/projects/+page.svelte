<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import { flowerImage, type FlowerName } from '#lib/flowers.js';
	import greenRoom from '#lib/assets/projects/green-room.png?enhanced';
	import grass from '#lib/assets/grass/upright.webp';
	import windyGrass from '#lib/assets/grass/windy.webp';
	import paper from '#lib/assets/projects/paper.png?enhanced';

	interface Project {
		name: string;
		date: string;
		award: string;
		about: string;
		/** Buttons. Clicking the picture goes to the first one */
		links?: { text: string; href: string }[];
		/** The top of the card: a picture, or if there isn't one, some flowers */
		picture?: Picture;
		flowers?: FlowerName[];
		/** Plays in the card. It's the part of the YouTube link after "v=" */
		video?: string;
	}

	// To add a project, copy one of these. They show up in this order.
	const projects: Project[] = [
		{
			name: 'AI Atlas for Rare Diseases',
			date: 'Oct 2026',
			award: '1st in London and 3rd globally, HackNation',
			about:
				'A map of how rare diseases are connected, to help researchers find existing drugs that could be used for them.',
			flowers: ['bluebell', 'mauve', 'pale-pink']
		},
		{
			name: 'Guideline Autoformalization',
			date: 'Aug 2026',
			award: 'NeurIPS GenAI4Health workshop paper',
			about: "Turns clinical guidelines into code that can check a patient's care against them.",
			links: [
				{
					text: 'read the paper',
					href: 'https://drive.google.com/file/d/1IizoyQzYCGFCxtO7uYhFfd2wtTe-Gx1O/view?usp=sharing'
				},
				{ text: 'try guidelineforge', href: 'https://guidelineforge.fly.dev/' }
			],
			picture: paper
		},
		{
			name: 'The Green Room',
			date: 'Jul 2026',
			award: "Overall Grand prize, IBM's AI Builders Challenge",
			about:
				'Upload a manuscript and talk to its characters, or put them on stage together and watch.',
			links: [{ text: 'visit the green room', href: 'https://thegreenroom.up.railway.app/' }],
			picture: greenRoom,
			video: 'IlBrbn56Vq0'
		},
		{
			name: 'TCS Sustainathon',
			date: 'Aug 2023',
			award: '3rd overall and best speaker',
			about: 'An app to reduce pay secrecy at work, to help close the gender pay gap.',
			flowers: ['coral', 'lupin', 'red']
		}
	];

	let playing = $state<string>(); // the video that's been clicked on
</script>

<svelte:head>
	<title>Projects · Kaavya Kumar</title>
</svelte:head>

{#snippet preview(picture: Picture)}
	<enhanced:img src={picture} alt="" draggable="false" />
{/snippet}

<h1>Featured Projects</h1>

<ul>
	{#each projects as project (project.name)}
		<li>
			<div class="top">
				{#if project.video && playing === project.video}
					<!-- svelte-ignore a11y_autofocus -->
					<iframe
						src="https://www.youtube-nocookie.com/embed/{project.video}?autoplay=1&rel=0"
						title="{project.name} video"
						allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
						autofocus
					></iframe>
				{:else if project.video && project.picture}
					<button onclick={() => (playing = project.video)} aria-label="Play {project.name} video">
						{@render preview(project.picture)}
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
					</button>
				{:else if project.picture && project.links}
					<!-- The button below goes to the same place, so keyboards can skip this one. -->
					<a
						href={project.links[0].href}
						target="_blank"
						rel="noopener"
						tabindex="-1"
						aria-hidden="true"
					>
						{@render preview(project.picture)}
					</a>
				{:else if project.picture}
					{@render preview(project.picture)}
				{:else}
					<div class="flowers">
						{#each project.flowers as flower (flower)}
							<enhanced:img src={flowerImage(flower)} alt="" draggable="false" />
						{/each}
						<!-- Rows of grass from back to front, each lower and darker, like in the field -->
						{#each [3, -4, -11, -18, -25] as bottom, row (bottom)}
							<div
								class="grass"
								style:bottom="{bottom}%"
								style:--shift="{row * 2.3}rem"
								style:--light={1.6 - row * 0.12}
								style:background-image="url({windyGrass}), url({grass}), url({grass})"
							></div>
						{/each}
					</div>
				{/if}
			</div>

			<div class="words">
				<h2>{project.name}</h2>
				<p class="award">{project.award} <span>· {project.date}</span></p>
				<p>{project.about}</p>
				{#if project.links}
					<div class="buttons">
						{#each project.links as link (link.href)}
							<a class="button" href={link.href} target="_blank" rel="noopener">{link.text}</a>
						{/each}
					</div>
				{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		gap: 1.5rem;
		margin: 1.25rem 0 3rem;
		padding: 0;
		list-style: none;
	}

	/* Two by two when there's room, and one under the other on phones */
	@media (min-width: 700px) {
		:global(article) > h1,
		ul {
			/* In the middle of the screen, and wider than the text on other pages */
			--page-left: clamp(1.5rem, 15vw - 3.5rem, 13rem);
			width: min(60rem, 100vw - 6rem);
			margin-left: calc((100vw - min(60rem, 100vw - 6rem)) / 2 - var(--page-left));
		}

		h1 {
			text-align: center;
		}
	}

	/* Until there's room for the heading beside the menu, it goes below */
	@media (min-width: 700px) and (max-width: 1339px) {
		:global(article) > h1 {
			margin-top: 2.5rem;
		}
	}

	@media (min-width: 700px) {
		ul {
			grid-template-columns: 1fr 1fr;
			grid-auto-rows: 1fr;
		}
	}

	li {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border: 2px solid var(--ink);
		border-radius: 1.25rem;
		background: var(--paper);
	}

	.top {
		position: relative;
		flex: none;
		aspect-ratio: 16 / 9;
		border-bottom: 2px solid var(--ink);
		background: #f4efe4; /* the cream in the green room video */
	}

	/* A little dimmer at night, but not the video once it's playing */
	.top:has(> a, > button) {
		filter: var(--picture-light);
	}

	.top > * {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: none;
	}

	.top :global(picture) {
		display: block;
		height: 100%;
	}

	.top :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
		user-select: none;
	}

	.top button {
		cursor: pointer;
	}

	svg {
		position: absolute;
		bottom: 0.75rem;
		left: 1rem; /* in the corner, so it doesn't cover the title in the picture */
		width: 3.5rem;
		height: 3.5rem;
		padding: 0.4rem;
		border: 2px solid var(--ink);
		border-radius: 50%;
		background: var(--paper);
		fill: var(--ink);
	}

	button:hover svg {
		background: var(--ink);
		fill: var(--paper);
	}

	/* The same sky and grass as the rest of the site */
	.top .flowers {
		display: flex;
		justify-content: space-evenly;
		padding: 1rem 1rem 0;
		background: linear-gradient(var(--sky), var(--horizon) 80%, var(--hill) 88%);
		overflow: hidden;
	}

	.flowers :global(picture) {
		flex: 0 1 30%;
		min-width: 0;
		height: calc(100% - 0.75rem);
	}

	.flowers :global(img) {
		object-position: bottom;
		filter: var(--flower-light);
	}

	.grass {
		filter: brightness(calc(var(--light) * var(--grass-light))) var(--grass-tint);
		position: absolute;
		inset: auto 0;
		height: 32%;
		background-repeat: repeat-x;
		background-position:
			var(--shift) 100%,
			calc(var(--shift) * -1.6) 100%,
			calc(var(--shift) * 2.7 + 2rem) 100%;
		background-size:
			auto 82%,
			auto 100%,
			auto 78%;
	}

	.words {
		display: flex;
		flex: 1;
		flex-direction: column;
		align-items: flex-start;
		padding: 0.9rem 1.25rem 1.1rem;
		line-height: 1.4;
	}

	h2 {
		margin: 0;
		font-family: 'Sour Gummy', 'Fredoka', sans-serif;
		font-size: 1.5rem;
		font-weight: 500;
		line-height: 1.2;
	}

	p {
		margin: 0.4rem 0 0;
	}

	.award {
		margin-top: 0.15rem;
		font-size: 0.95rem;
		font-weight: 500;
	}

	.award span {
		color: var(--soft-ink);
		font-weight: 400;
		white-space: nowrap;
	}

	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 0.8rem;
	}

	/* Matches the buttons on the resume page */
	.button {
		padding: 0.3rem 1.1rem;
		border: 2px solid var(--ink);
		border-radius: 2rem;
		color: var(--ink);
		font-weight: 500;
		text-decoration: none;
	}

	.button:hover {
		background: var(--ink);
		color: var(--paper);
	}

	.button:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}

	.top button:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: -5px;
	}
</style>
