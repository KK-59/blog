import type { Picture } from '@sveltejs/enhanced-img';

/**
 * To add a flower: put flowers/<name>.png in src/lib/assets and add a line here.
 * height: how tall it is at the front of the field, as a % of the screen height
 * stem: where the stem meets the ground, from 0 (left edge) to 1 (right edge)
 */
export const flowers = {
	bluebell: { height: 44, stem: 0.1 },
	coral: { height: 38, stem: 0.57 },
	lupin: { height: 52, stem: 0.6 },
	mauve: { height: 46, stem: 0.5 },
	'pale-pink': { height: 28, stem: 0.6 },
	peach: { height: 47, stem: 0.5 },
	red: { height: 38, stem: 0.53 }
};

export type FlowerName = keyof typeof flowers;

const images = import.meta.glob<Picture>('./assets/{flowers,filler}/*.png', {
	eager: true,
	query: { enhanced: true },
	import: 'default'
});

export const flowerImage = (name: FlowerName) => images[`./assets/flowers/${name}.png`];
export const fillerImage = (name: string) => images[`./assets/filler/${name}.png`];
