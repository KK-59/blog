<script lang="ts">
	// To update the resume, add the new PDF to src/lib/assets and change the name here.
	import resume from '#lib/assets/Kaavya_CV_Dec_2026.pdf';
</script>

<svelte:head>
	<title>Resume · Kaavya Kumar</title>
</svelte:head>

<h1>Resume</h1>
<p class="buttons">
	<a href={resume} target="_blank">open PDF</a>
	<a href={resume} download="Kaavya_Kumar_CV.pdf">download</a>
</p>

<!-- Phones can't show a PDF inside a page, so there it's just the buttons. -->
<iframe src="{resume}#toolbar=0&navpanes=0&view=FitH" title="Kaavya Kumar's resume"></iframe>

<style>
	.buttons {
		display: flex;
		gap: 0.75rem;
		margin: 1rem 0 1.5rem;
	}

	.buttons a {
		padding: 0.5rem 1.1rem;
		border: 2px solid var(--ink);
		border-radius: 2rem;
		background: var(--paper);
		color: var(--ink);
		font-weight: 500;
		text-decoration: none;
	}

	.buttons a:hover {
		background: var(--ink);
		color: var(--paper);
	}

	.buttons a:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}

	iframe {
		display: none;
	}

	@media (min-width: 1000px) {
		iframe {
			display: block;
			width: 100%;
			aspect-ratio: 612 / 800;
			border: 2px solid var(--ink);
			border-radius: 0.75rem;
			background: white;
		}
	}
</style>
