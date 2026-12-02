import { z } from 'zod';

/**
 * RAWG records kept locally when a database is configured. Each catalog type
 * has its own table, because RAWG ids repeat across types (game 4 and
 * genre 4 are different records). Descriptions, screenshots and media links
 * are not stored; fetch them with the API.
 */

const Text = z.string().nullable().optional();
const Num = z.number().nullable().optional();

export const RawgGameEntity = z.object({
	id: z.string().min(1),
	name: Text,
	slug: Text,
	released: Text,
	tba: z.boolean().nullable().optional(),
	rating: Num,
	ratings_count: Num,
	metacritic: Num,
	playtime: Num,
	background_image: Text,
	updated: Text,
});

/** Genres, tags, platforms, stores, developers, publishers and creators. */
export const RawgCatalogEntity = z.object({
	id: z.string().min(1),
	name: Text,
	slug: Text,
	games_count: Num,
	image_background: Text,
});

export type RawgGameEntity = z.infer<typeof RawgGameEntity>;
export type RawgCatalogEntity = z.infer<typeof RawgCatalogEntity>;
