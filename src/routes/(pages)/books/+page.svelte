<script lang="ts">
	// To add a book, put it on a new line at the top of src/lib/books.txt
	import list from '#lib/books.txt?raw';

	const books = list.trim().split('\n');
</script>

<svelte:head>
	<title>Books I've read · Kaavya Kumar</title>
</svelte:head>

<h1>Books I've read</h1>
<p>
	Started a list of all the books I have ever read in middle school, and thought it would be
	interesting to have it here! Reach out about any you found interesting, I'd love to talk about it!
</p>
<p>Tally: {books.length} books, most recent first</p>

<!-- Counts down, so each number is the order they were read in. -->
<ol reversed>
	{#each books as book, i (i)}
		<li>{book}</li>
	{/each}
</ol>

<style>
	ol {
		margin: 1.25rem 0 2rem;
		padding-left: 2.75rem;
	}

	li {
		padding-left: 0.25rem;
	}
</style>
