import {
	ListCollectionMediaOutputSchema,
	SearchPhotosInputSchema,
	SearchVideosInputSchema,
	SearchVideosOutputSchema,
	VideoFileSchema,
} from './endpoints/types';

// Pexels answers an unknown colour or locale with 200 and unfiltered results,
// so the plugin refuses one before it is sent (checked live 2026-12-21).
describe('filters Pexels would silently ignore', () => {
	const color = (value: string) =>
		SearchPhotosInputSchema.safeParse({ query: 'x', color: value }).success;

	it('takes the documented colours and hex values', () => {
		for (const value of [
			'red',
			'Turquoise',
			'gray',
			'grey',
			'#ff8800',
			'FF8800',
		])
			expect([value, color(value)]).toEqual([value, true]);
	});

	it('refuses a colour Pexels does not know, and lists the ones it does', () => {
		for (const value of ['notacolor', 'teal', '#ff88', ''])
			expect([value, color(value)]).toEqual([value, false]);
		expect(() =>
			SearchPhotosInputSchema.parse({ query: 'x', color: 'teal' }),
		).toThrow(/turquoise/);
	});

	it('takes a documented locale and refuses a bare language', () => {
		for (const schema of [SearchPhotosInputSchema, SearchVideosInputSchema]) {
			expect(schema.safeParse({ query: 'x', locale: 'de-DE' }).success).toBe(
				true,
			);
			expect(schema.safeParse({ query: 'x', locale: 'de' }).success).toBe(
				false,
			);
		}
	});
});

describe('fields the live API returns', () => {
	it('types the size and frame rate of a video file', () => {
		const file = { id: 1, fps: 29.97, size: 434060 };
		expect(VideoFileSchema.parse(file)).toEqual(file);
		expect(VideoFileSchema.safeParse({ size: 'big' }).success).toBe(false);
	});

	it('types the page of a video search and the id of a collection', () => {
		expect(
			SearchVideosOutputSchema.safeParse({ videos: [], url: 1 }).success,
		).toBe(false);
		expect(
			ListCollectionMediaOutputSchema.safeParse({ media: [], id: 1 }).success,
		).toBe(false);
	});
});
