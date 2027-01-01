import type { Component } from 'svelte';
import type { FlowerName } from './flowers.js';

/** What goes at the top of each Markdown file in src/lib/thoughts */
interface ThoughtDetails {
	flower: FlowerName;
	/** Left to right, 0 to 100 */
	x: number;
	/** 0 is right at the front, 100 is far away at the back */
	depth: number;
	/** Mirror the drawing */
	flip?: boolean;
}

export interface Thought extends ThoughtDetails {
	slug: string;
	Content: Component;
}

const files = import.meta.glob<{ default: Component; metadata: ThoughtDetails }>(
	'./thoughts/*.md',
	{ eager: true }
);

// Sorted left to right, so the Tab key moves across the field in order.
export const thoughts: Thought[] = Object.entries(files)
	.map(([path, file]) => ({
		...file.metadata,
		slug: path.split('/').pop()!.replace('.md', ''),
		Content: file.default
	}))
	.sort((a, b) => a.x - b.x);
