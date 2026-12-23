import type { z } from 'zod';
import {
	PixabayEndpointInputSchemas as Inputs,
	SearchPhotosInputSchema as Photos,
	SearchVideosInputSchema as Videos,
} from './endpoints/types';

const takes = (schema: z.ZodType, input: object) =>
	schema.safeParse(input).success;

// Pixabay answers an unknown filter value with 200 and unfiltered results, so
// the plugin refuses one before it is sent (checked live 2026-12-23).
describe('filters Pixabay would silently ignore', () => {
	// The accepted values, copied from https://pixabay.com/api/docs/.
	const documented = {
		lang: 'cs, da, de, en, es, fr, id, it, hu, nl, no, pl, pt, ro, sk, fi, sv, tr, vi, th, bg, ru, el, ja, ko, zh',
		category:
			'backgrounds, fashion, nature, science, education, feelings, health, people, religion, places, animals, industry, computer, food, sports, transportation, travel, buildings, business, music',
		order: 'popular, latest',
	};
	const photosOnly = {
		image_type: 'all, photo, illustration, vector',
		orientation: 'all, horizontal, vertical',
		color:
			'grayscale, transparent, red, orange, yellow, green, turquoise, blue, lilac, pink, white, gray, black, brown',
	};

	it.each([
		['photos.search', Photos, { ...documented, ...photosOnly }],
		[
			'videos.search',
			Videos,
			{ ...documented, video_type: 'all, film, animation' },
		],
	])('%s takes every documented value and no other', (_, schema, params) => {
		for (const [name, values] of Object.entries(params)) {
			for (const value of values.split(', '))
				expect([name, value, takes(schema, { [name]: value })]).toEqual([
					name,
					value,
					true,
				]);
			for (const value of ['nope', '', 'ALL'])
				expect([name, value, takes(schema, { [name]: value })]).toEqual([
					name,
					value,
					false,
				]);
		}
	});

	it('names the filters it does not have, such as the ones Pexels takes', () => {
		expect(() => Photos.parse({ query: 'x', locale: 'de-DE' })).toThrow(
			/locale/,
		);
		expect(() => Videos.parse({ query: 'x', orientation: 'portrait' })).toThrow(
			/orientation/,
		);
	});

	it('lists the colours it takes when one is wrong', () => {
		expect(() => Photos.parse({ color: 'violet' })).toThrow(/lilac/);
		expect(takes(Photos, { color: [] })).toBe(false);
		expect(takes(Photos, { color: ['red', 'violet'] })).toBe(false);
	});
});

describe('limits Pixabay answers with an error', () => {
	it('a search of at most 100 characters', () => {
		expect(takes(Photos, { query: 'a'.repeat(100) })).toBe(true);
		expect(() => Photos.parse({ query: 'a'.repeat(101) })).toThrow(
			/at most 100 characters/,
		);
	});

	it('3 to 200 results per page', () => {
		for (const [per_page, ok] of [
			[2, false],
			[3, true],
			[200, true],
			[201, false],
			[3.5, false],
		])
			expect([per_page, takes(Videos, { per_page })]).toEqual([per_page, ok]);
	});

	it('a whole id above zero', () => {
		for (const photoId of [0, -1, 1.5, '1'])
			expect(takes(Inputs.photosGet, { photoId })).toBe(false);
		expect(takes(Inputs.videosGet, { videoId: 125 })).toBe(true);
	});
});

describe('safesearch', () => {
	it("is left to Pixabay's default unless it is set", () => {
		expect(Photos.parse({ query: 'x' })).toEqual({ query: 'x' });
	});
});
