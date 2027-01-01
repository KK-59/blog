<script lang="ts">
	import { tick } from 'svelte';

	// ---- Things to change ----
	// Get a key at https://web3forms.com, using the email messages should go to.
	// It's meant to be public, so it's fine for it to be here.
	const accessKey = '4ff22223-c1c8-4b90-8937-54f70176ca4f';
	const greeting = "hey! what's up?";
	const reply = "got it, thanks! i'll email you back soon :)";

	type Message = {
		text: string;
		mine?: boolean; // from Kaavya, so it goes on the left
		name?: string;
		email?: string;
		status?: 'sending' | 'delivered' | 'failed';
	};

	let messages = $state<Message[]>([{ text: greeting, mine: true }]);
	let name = $state('');
	let email = $state('');
	let text = $state('');
	let isBot = $state(false); // a hidden checkbox that only spam bots tick

	let form: HTMLFormElement;
	let log: HTMLElement;

	async function scrollDown() {
		await tick();
		log.scrollTop = log.scrollHeight;
	}

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!text.trim()) return;
		messages.push({ text: text.trim(), name: name.trim(), email: email.trim() });
		text = '';
		send(messages[messages.length - 1]);
	}

	async function send(message: Message) {
		message.status = 'sending';
		scrollDown();
		try {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({
					access_key: accessKey,
					subject: `New message from ${message.name}`,
					from_name: 'Your website',
					name: message.name,
					email: message.email,
					message: message.text,
					botcheck: isBot
				})
			});
			const result = await response.json();
			if (!response.ok || !result.success) throw new Error(result.message);
			message.status = 'delivered';
			if (!messages.some((other) => other.text === reply && other.mine)) {
				messages.push({ text: reply, mine: true });
			}
		} catch (error) {
			console.error('Message not sent:', error);
			message.status = 'failed';
		}
		scrollDown();
	}

	function keydown(event: KeyboardEvent) {
		// Enter sends and shift + enter starts a new line. Phones don't have shift + enter,
		// so there enter is always a new line.
		if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
		if (matchMedia('(pointer: coarse)').matches) return;
		event.preventDefault();
		form.requestSubmit();
	}
</script>

<form class="chat" bind:this={form} onsubmit={submit} method="POST">
	<header>
		<span class="avatar" aria-hidden="true">K</span>
		<h2>Kaavya</h2>
	</header>

	<!-- It can be scrolled, so it needs to be reachable from the keyboard. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="log" role="log" aria-label="Messages" tabindex="0" bind:this={log}>
		{#each messages as message, i (i)}
			<div class={['message', message.mine ? 'theirs' : 'yours']}>
				<p class="bubble">{message.text}</p>
				{#if message.status === 'failed'}
					<p class="status failed">
						not delivered ·
						<button type="button" onclick={() => send(message)}>try again</button>
					</p>
				{:else if message.status}
					<p class="status">{message.status === 'sending' ? 'sending…' : 'delivered'}</p>
				{/if}
			</div>
		{/each}
	</div>

	<div class="details">
		<label>
			<span>name</span>
			<input name="name" autocomplete="name" required bind:value={name} />
		</label>
		<label>
			<span>email</span>
			<input name="email" type="email" autocomplete="email" required bind:value={email} />
		</label>
	</div>

	<input
		class="trap"
		type="checkbox"
		name="botcheck"
		tabindex="-1"
		autocomplete="off"
		aria-hidden="true"
		bind:checked={isBot}
	/>

	<div class="compose">
		<textarea
			name="message"
			aria-label="Message"
			placeholder="message e.g. 'i want to give you a job...'"
			rows="1"
			required
			bind:value={text}
			onkeydown={keydown}></textarea>
		<button class="send" aria-label="Send">
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" /></svg>
		</button>
	</div>
</form>

<style>
	.chat {
		position: relative;
		z-index: 950; /* above the cat, like links */
		display: flex;
		flex-direction: column;
		max-width: 27rem;
		margin: 1.25rem 0 2rem;
		overflow: hidden;
		border: 2px solid var(--ink);
		border-radius: 1.75rem;
		background: var(--paper);
	}

	header {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.2rem;
		padding: 0.75rem;
		border-bottom: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
	}

	.avatar {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		background: var(--accent);
		color: var(--on-accent);
		font-family: 'Sour Gummy', 'Fredoka', sans-serif;
		font-size: 1.5rem;
		line-height: 1;
	}

	h2 {
		margin: 0;
		font-size: 0.95rem;
		font-weight: 500;
		line-height: 1.2;
	}

	.log {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		height: 15rem;
		padding: 1rem;
		overflow-y: auto;
	}

	.message {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		animation: pop 0.25s cubic-bezier(0.2, 0.9, 0.3, 1.2);
		transform-origin: bottom left;
	}

	.yours {
		align-items: flex-end;
		transform-origin: bottom right;
	}

	.bubble {
		max-width: 80%;
		margin: 0;
		padding: 0.5rem 0.9rem;
		border-radius: 1.25rem;
		border-bottom-left-radius: 0.3rem;
		background: var(--soft-paper);
		line-height: 1.35;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}

	.yours .bubble {
		border-radius: 1.25rem;
		border-bottom-right-radius: 0.3rem;
		background: var(--accent);
		color: var(--on-accent);
	}

	.status {
		margin: 0.2rem 0.3rem 0;
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--ink) 75%, transparent);
	}

	.failed {
		color: var(--error);
	}

	.failed button {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}

	.details {
		border-top: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
	}

	label {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0 1rem;
		border-bottom: 1px solid color-mix(in srgb, var(--ink) 15%, transparent);
	}

	label span {
		width: 3rem;
		color: color-mix(in srgb, var(--ink) 75%, transparent);
	}

	/* Anything smaller than 1rem makes iPhones zoom in when you start typing. */
	input,
	textarea {
		min-width: 0;
		flex: 1;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		font-size: 1rem;
	}

	label input {
		padding: 0.55rem 0;
		outline: none;
	}

	label:focus-within {
		box-shadow: inset 3px 0 var(--accent);
	}

	.trap {
		display: none;
	}

	.compose {
		display: flex;
		align-items: flex-end;
		gap: 0.5rem;
		padding: 0.75rem;
	}

	textarea {
		field-sizing: content; /* grows as you type */
		min-height: 2.75rem;
		max-height: 8rem;
		padding: 0.55rem 1rem;
		border: 2px solid color-mix(in srgb, var(--ink) 50%, transparent);
		border-radius: 1.375rem;
		line-height: 1.4;
		resize: none;
	}

	textarea::placeholder {
		color: color-mix(in srgb, var(--ink) 65%, transparent);
	}

	textarea:focus {
		border-color: var(--accent);
		outline: 1px solid var(--accent);
	}

	.send {
		display: grid;
		flex: none;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: var(--accent);
		cursor: pointer;
	}

	.send:hover {
		background: var(--ink);
	}

	.send svg {
		width: 1.5rem;
		fill: none;
		stroke: var(--on-accent);
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	button:focus-visible,
	.log:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 2px;
	}

	.log:focus-visible {
		outline-offset: -3px;
	}

	@keyframes pop {
		from {
			opacity: 0;
			transform: scale(0.8);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.message {
			animation: none;
		}
	}
</style>
