import type { FlowerName } from './flowers.js';

/** Rows of grass, by depth: 100 is the back of the field, below 0 is the front edge. */
export const grassRows = [
	156, 145, 134, 123, 112, 101, 90, 80, 70, 59, 48, 37, 26, 14, 1, -12, -24, -38
];

export const leaves = [
	{ name: 'leafy-light', x: 1, depth: 34 },
	{ name: 'leafy-dark', x: 11, depth: 44 },
	{ name: 'leafy-light', x: 14, depth: 78 },
	{ name: 'leafy-dark', x: 23.5, depth: 40 },
	{ name: 'leafy-light', x: 33, depth: 70, flip: true },
	{ name: 'leafy-dark', x: 41, depth: 60 },
	{ name: 'leafy-light', x: 53, depth: 50, flip: true },
	{ name: 'leafy-dark', x: 57, depth: 74, flip: true },
	{ name: 'leafy-light', x: 66, depth: 30 },
	{ name: 'leafy-dark', x: 78, depth: 36, flip: true },
	{ name: 'leafy-light', x: 84, depth: 72 },
	{ name: 'leafy-dark', x: 93, depth: 40 },
	{ name: 'leafy-light', x: 99, depth: 24, flip: true }
];

interface ExtraFlower {
	flower: FlowerName;
	x: number;
	depth: number;
	flip?: boolean;
}

/**
 * Flowers that are just scenery, and can't be clicked. The clickable ones come
 * from the Markdown files in src/lib/thoughts, one flower per file.
 */
export const extraFlowers: ExtraFlower[] = [
	// Tiny ones dotted up the meadow, smaller the further back they are
	{ flower: 'coral', x: 1.5, depth: 128 },
	{ flower: 'bluebell', x: 5, depth: 112, flip: true },
	{ flower: 'red', x: 10.5, depth: 136 },
	{ flower: 'mauve', x: 13, depth: 118, flip: true },
	{ flower: 'peach', x: 17, depth: 142 },
	{ flower: 'coral', x: 20.5, depth: 124, flip: true },
	{ flower: 'lupin', x: 24.5, depth: 138 },
	{ flower: 'red', x: 30.5, depth: 120, flip: true },
	{ flower: 'bluebell', x: 32, depth: 140 },
	{ flower: 'mauve', x: 34.5, depth: 128, flip: true },
	{ flower: 'coral', x: 36.5, depth: 144 },
	{ flower: 'red', x: 43, depth: 116, flip: true },
	{ flower: 'peach', x: 44.5, depth: 136 },
	{ flower: 'lupin', x: 47.5, depth: 126, flip: true },
	{ flower: 'coral', x: 49.5, depth: 142 },
	{ flower: 'mauve', x: 54.5, depth: 122, flip: true },
	{ flower: 'red', x: 56.5, depth: 138 },
	{ flower: 'bluebell', x: 59, depth: 114, flip: true },
	{ flower: 'peach', x: 64, depth: 130 },
	{ flower: 'coral', x: 65.5, depth: 144, flip: true },
	{ flower: 'lupin', x: 70.5, depth: 134 },
	{ flower: 'red', x: 73.5, depth: 122, flip: true },
	{ flower: 'mauve', x: 77.5, depth: 140 },
	{ flower: 'coral', x: 79, depth: 116, flip: true },
	{ flower: 'red', x: 83, depth: 143 },
	{ flower: 'bluebell', x: 91.5, depth: 136, flip: true },
	{ flower: 'red', x: 93.5, depth: 118 },
	{ flower: 'lupin', x: 96, depth: 130, flip: true },
	{ flower: 'peach', x: 99, depth: 142 },
	// Far away
	{ flower: 'red', x: 3, depth: 84 },
	{ flower: 'lupin', x: 9, depth: 78 },
	{ flower: 'pale-pink', x: 15, depth: 82 },
	{ flower: 'bluebell', x: 19, depth: 76 },
	{ flower: 'peach', x: 26, depth: 83 },
	{ flower: 'coral', x: 33, depth: 79 },
	{ flower: 'mauve', x: 39, depth: 85 },
	{ flower: 'red', x: 46, depth: 78 },
	{ flower: 'lupin', x: 52, depth: 84, flip: true },
	{ flower: 'pale-pink', x: 57, depth: 80 },
	{ flower: 'coral', x: 62, depth: 85, flip: true },
	{ flower: 'bluebell', x: 67, depth: 79 },
	{ flower: 'red', x: 75, depth: 83, flip: true },
	{ flower: 'lupin', x: 81, depth: 78 },
	{ flower: 'mauve', x: 88, depth: 84, flip: true },
	{ flower: 'coral', x: 94, depth: 78 },
	{ flower: 'peach', x: 98.5, depth: 85 },
	// Middle
	{ flower: 'mauve', x: 18, depth: 66, flip: true },
	{ flower: 'pale-pink', x: 24, depth: 72 },
	{ flower: 'peach', x: 38, depth: 72 },
	{ flower: 'red', x: 52, depth: 68 },
	{ flower: 'lupin', x: 61, depth: 62, flip: true },
	{ flower: 'pale-pink', x: 67, depth: 70, flip: true },
	{ flower: 'coral', x: 80, depth: 66 },
	{ flower: 'bluebell', x: 89, depth: 62 },
	// Small ones near the front
	{ flower: 'pale-pink', x: 5, depth: 12, flip: true },
	{ flower: 'coral', x: 23, depth: 30, flip: true },
	{ flower: 'pale-pink', x: 51, depth: 2 },
	{ flower: 'coral', x: 96, depth: 56 },
	// Around the clickable ones
	{ flower: 'coral', x: 7, depth: 62, flip: true },
	{ flower: 'pale-pink', x: 37, depth: 8 },
	{ flower: 'mauve', x: 72, depth: 46 }
];

/**
 * Taller tufts along the back edge, so the top of the meadow isn't a straight line.
 * x: left to right, 0 to 100. height: the grass around them is about 7.
 */
export const tallTufts = [
	{ x: 1, height: 9.5 },
	{ x: 4.5, height: 11.5 },
	{ x: 8, height: 9 },
	{ x: 15, height: 8.5 },
	{ x: 18.5, height: 10.5, windy: true },
	{ x: 22, height: 12 },
	{ x: 25, height: 9.5 },
	{ x: 32, height: 9 },
	{ x: 35.5, height: 11 },
	{ x: 43, height: 8.5, windy: true },
	{ x: 46, height: 10 },
	{ x: 48.5, height: 12.5 },
	{ x: 51.5, height: 10 },
	{ x: 58, height: 9 },
	{ x: 60.5, height: 11 },
	{ x: 67, height: 10.5, windy: true },
	{ x: 70, height: 12 },
	{ x: 73, height: 9 },
	{ x: 79, height: 9.5 },
	{ x: 84, height: 11.5 },
	{ x: 87, height: 9.5 },
	{ x: 92.5, height: 10.5, windy: true },
	{ x: 96, height: 12 },
	{ x: 99, height: 10 }
];
