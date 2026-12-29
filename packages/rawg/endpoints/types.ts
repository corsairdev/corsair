import { z } from 'zod';

/**
 * Inputs and outputs of every RAWG operation.
 *
 * Outputs follow RAWG's OpenAPI (https://api.rawg.io/docs/?format=openapi)
 * and the responses seen live: every documented field is typed, optional and
 * nullable where RAWG sends null, and objects keep any field RAWG adds later.
 * Where the spec and the live API disagree (achievements, movies, Reddit,
 * Twitch, YouTube and suggested games are documented as one object but come
 * back as a page of results), the live shape wins.
 */

const Id = z.union([z.number(), z.string()]);
const Text = z.string().nullable().optional();
const Num = z.number().nullable().optional();
const Int = z.number().int().nullable().optional();

/** `{ id, name, slug }` references inside a game (genres, tags, platforms...). */
const RefSchema = z
	.object({ id: Id.optional(), name: Text, slug: Text })
	.loose();

export const RatingSchema = z
	.object({ id: Id.optional(), title: Text, count: Int, percent: Num })
	.loose();

export const GamePlatformSchema = z
	.object({
		platform: z
			.object({
				id: Id.optional(),
				name: Text,
				slug: Text,
				image: Text,
				year_end: Int,
				year_start: Int,
				games_count: Int,
				image_background: Text,
			})
			.loose()
			.nullable()
			.optional(),
		released_at: Text,
		requirements: z
			.union([
				z.object({ minimum: Text, recommended: Text }).loose(),
				z.array(z.unknown()),
			])
			.nullable()
			.optional(),
	})
	.loose();

/** A game as it appears in lists (`GET /games` and the game sub-lists). */
export const GameSchema = z
	.object({
		id: Id,
		slug: Text,
		name: Text,
		released: Text,
		tba: z.boolean().nullable().optional(),
		background_image: Text,
		rating: Num,
		rating_top: Int,
		ratings: z
			.union([z.array(RatingSchema), z.record(z.string(), z.unknown())])
			.nullable()
			.optional(),
		ratings_count: Int,
		reviews_text_count: z.union([z.number(), z.string()]).nullable().optional(),
		added: Int,
		added_by_status: z.record(z.string(), z.unknown()).nullable().optional(),
		metacritic: Int,
		playtime: Int,
		suggestions_count: Int,
		updated: Text,
		esrb_rating: RefSchema.nullable().optional(),
		platforms: z.array(GamePlatformSchema).nullable().optional(),
		parent_platforms: z.array(z.unknown()).nullable().optional(),
		genres: z.array(RefSchema).nullable().optional(),
		stores: z.array(z.unknown()).nullable().optional(),
		tags: z.array(RefSchema).nullable().optional(),
		short_screenshots: z.array(z.unknown()).nullable().optional(),
	})
	.loose();

/** One game in full (`GET /games/{id}`). */
export const GameDetailSchema = GameSchema.extend({
	name_original: Text,
	description: Text,
	description_raw: Text,
	metacritic_platforms: z.array(z.unknown()).nullable().optional(),
	background_image_additional: Text,
	website: Text,
	reactions: z.record(z.string(), z.unknown()).nullable().optional(),
	screenshots_count: Int,
	movies_count: Int,
	creators_count: Int,
	achievements_count: Int,
	parent_achievements_count: z
		.union([z.number(), z.string()])
		.nullable()
		.optional(),
	reddit_url: Text,
	reddit_name: Text,
	reddit_description: Text,
	reddit_logo: Text,
	reddit_count: Int,
	twitch_count: z.union([z.number(), z.string()]).nullable().optional(),
	youtube_count: z.union([z.number(), z.string()]).nullable().optional(),
	alternative_names: z.array(z.string()).nullable().optional(),
	metacritic_url: Text,
	parents_count: Int,
	additions_count: Int,
	game_series_count: Int,
	developers: z.array(RefSchema).nullable().optional(),
	publishers: z.array(RefSchema).nullable().optional(),
}).loose();

/** Genres, developers, publishers, tags and the other catalog lists. */
export const CatalogItemSchema = z
	.object({
		id: Id,
		name: Text,
		slug: Text,
		games_count: Int,
		image_background: Text,
		image: Text,
		domain: Text,
		language: Text,
		year_start: Int,
		year_end: Int,
		games: z.array(z.unknown()).nullable().optional(),
	})
	.loose();

/** One genre, developer, publisher, store, tag or platform in full. */
export const CatalogItemDetailSchema = CatalogItemSchema.extend({
	description: Text,
}).loose();

/** A creator in lists (`GET /creators`, `GET /games/{id}/development-team`). */
export const CreatorSchema = z
	.object({
		id: Id,
		name: Text,
		slug: Text,
		image: Text,
		image_background: Text,
		games_count: Int,
		positions: z.array(RefSchema).nullable().optional(),
		games: z.array(z.unknown()).nullable().optional(),
	})
	.loose();

export const CreatorDetailSchema = CreatorSchema.extend({
	description: Text,
	reviews_count: Int,
	rating: z.union([z.number(), z.string()]).nullable().optional(),
	rating_top: Int,
	updated: Text,
}).loose();

export const PositionSchema = RefSchema.extend({ id: Id }).loose();

export const ParentPlatformSchema = z
	.object({
		id: Id,
		name: Text,
		slug: Text,
		platforms: z.array(CatalogItemSchema).nullable().optional(),
	})
	.loose();

export const ScreenshotSchema = z
	.object({
		// RAWG's documented sample rows have no id.
		id: Id.nullable().optional(),
		image: Text,
		hidden: z.boolean().nullable().optional(),
		width: Int,
		height: Int,
	})
	.loose();

export const GameStoreLinkSchema = z
	.object({
		id: Id,
		game_id: Id.nullable().optional(),
		store_id: Id.nullable().optional(),
		url: Text,
	})
	.loose();

export const AchievementSchema = z
	.object({
		id: Id,
		name: Text,
		description: Text,
		image: Text,
		percent: z.union([z.number(), z.string()]).nullable().optional(),
	})
	.loose();

export const MovieSchema = z
	.object({
		id: Id,
		name: Text,
		preview: Text,
		data: z.record(z.string(), z.unknown()).nullable().optional(),
	})
	.loose();

export const RedditPostSchema = z
	.object({
		id: Id,
		name: Text,
		text: Text,
		image: Text,
		url: Text,
		username: Text,
		username_url: Text,
		created: Text,
	})
	.loose();

export const TwitchVideoSchema = z
	.object({
		id: Id,
		external_id: Id.nullable().optional(),
		name: Text,
		description: Text,
		created: Text,
		published: Text,
		thumbnail: Text,
		view_count: Int,
		language: Text,
	})
	.loose();

export const YoutubeVideoSchema = z
	.object({
		id: Id,
		external_id: Text,
		channel_id: Text,
		channel_title: Text,
		name: Text,
		description: Text,
		created: Text,
		view_count: Int,
		comments_count: Int,
		like_count: Int,
		dislike_count: Int,
		favorite_count: Int,
		thumbnails: z.record(z.string(), z.unknown()).nullable().optional(),
	})
	.loose();

/**
 * RAWG's page envelope. `next` and `previous` are RAWG's own links with the
 * `key` query value removed; `next_page` is the page number to pass as
 * `page` for the next page, or null on the last page.
 */
function page<T extends z.ZodType>(item: T) {
	return z
		.object({
			count: Int,
			next: Text,
			previous: Text,
			next_page: Int,
			results: z.array(item),
		})
		.loose();
}

export const GamesPageSchema = page(GameSchema);
export const CatalogPageSchema = page(CatalogItemSchema);
export const CreatorsPageSchema = page(CreatorSchema);
export const PositionsPageSchema = page(PositionSchema);
export const ParentPlatformsPageSchema = page(ParentPlatformSchema);
export const ScreenshotsPageSchema = page(ScreenshotSchema);
export const GameStoreLinksPageSchema = page(GameStoreLinkSchema);
export const AchievementsPageSchema = page(AchievementSchema);
export const MoviesPageSchema = page(MovieSchema);
export const RedditPostsPageSchema = page(RedditPostSchema);
export const TwitchVideosPageSchema = page(TwitchVideoSchema);
export const YoutubeVideosPageSchema = page(YoutubeVideoSchema);

// ── Inputs ──────────────────────────────────────────────────────────────────

/** A RAWG id (`3498`) or slug (`grand-theft-auto-v`). */
const IdOrSlug = z.union([z.string().min(1), z.number().int().positive()]);
const PageInput = {
	/** Page number, from 1. */
	page: z.number().int().positive().optional(),
	/** Results per page. RAWG returns at most 40. */
	page_size: z.number().int().positive().max(40).optional(),
};
const Ordering = z.string().min(1).optional();

export const PagedInputSchema = z.object(PageInput);
export const PagedOrderedInputSchema = z.object({
	...PageInput,
	/** Field to sort by, a leading `-` reverses it (`-games_count`). */
	ordering: Ordering,
});
export const IdInputSchema = z.object({ id: IdOrSlug });
export const GameIdPagedInputSchema = z.object({ id: IdOrSlug, ...PageInput });
export const GameIdPagedOrderedInputSchema = z.object({
	id: IdOrSlug,
	...PageInput,
	ordering: Ordering,
});

export const GamesListInputSchema = z.object({
	...PageInput,
	/** Search query. */
	search: z.string().min(1).optional(),
	/** Disable fuzziness for the search query. */
	search_precise: z.boolean().optional(),
	/** Mark the search query as exact. */
	search_exact: z.boolean().optional(),
	/** Parent platform ids, comma separated (`1,2,3`). */
	parent_platforms: z.string().min(1).optional(),
	/** Platform ids, comma separated (`4,5`). */
	platforms: z.string().min(1).optional(),
	/** Store ids, comma separated (`5,6`). */
	stores: z.string().min(1).optional(),
	/** Developer ids or slugs, comma separated (`valve-software`). */
	developers: z.string().min(1).optional(),
	/** Publisher ids or slugs, comma separated (`electronic-arts`). */
	publishers: z.string().min(1).optional(),
	/** Genre ids or slugs, comma separated (`action,indie`). */
	genres: z.string().min(1).optional(),
	/** Tag ids or slugs, comma separated (`singleplayer,multiplayer`). */
	tags: z.string().min(1).optional(),
	/** Creator ids or slugs, comma separated (`cris-velasco`). */
	creators: z.string().min(1).optional(),
	/** Release date ranges (`2010-01-01,2018-12-31.1960-01-01,1969-12-31`). */
	dates: z.string().min(1).optional(),
	/** Update date range (`2020-12-01,2020-12-31`). */
	updated: z.string().min(1).optional(),
	/** Number of platforms (`1`). */
	platforms_count: z.number().int().positive().optional(),
	/** Metacritic range (`80,100`). */
	metacritic: z.string().min(1).optional(),
	/** Exclude games in this collection id. */
	exclude_collection: z.number().int().positive().optional(),
	/** Exclude additions (DLC, editions). */
	exclude_additions: z.boolean().optional(),
	/** Exclude games that have additions. */
	exclude_parents: z.boolean().optional(),
	/** Exclude games that belong to a series. */
	exclude_game_series: z.boolean().optional(),
	/** Store ids to exclude, comma separated (`5,6`). */
	exclude_stores: z.string().min(1).optional(),
	/** `name`, `released`, `added`, `created`, `updated`, `rating` or `metacritic`; `-` reverses. */
	ordering: Ordering,
});

export const EndpointInputSchemas = {
	'games.list': GamesListInputSchema,
	'games.get': IdInputSchema,
	'games.achievements': GameIdPagedInputSchema,
	'games.additions': GameIdPagedInputSchema,
	'games.developmentTeam': GameIdPagedOrderedInputSchema,
	'games.reddit': GameIdPagedInputSchema,
	'games.screenshots': GameIdPagedOrderedInputSchema,
	'games.series': GameIdPagedInputSchema,
	'games.stores': GameIdPagedOrderedInputSchema,
	'games.movies': GameIdPagedInputSchema,
	'games.parentGames': GameIdPagedInputSchema,
	'games.suggested': GameIdPagedInputSchema,
	'games.twitch': GameIdPagedInputSchema,
	'games.youtube': GameIdPagedInputSchema,
	'creators.list': PagedInputSchema,
	'creators.get': IdInputSchema,
	'creatorRoles.list': PagedInputSchema,
	'developers.list': PagedInputSchema,
	'developers.get': IdInputSchema,
	'genres.list': PagedOrderedInputSchema,
	'genres.get': IdInputSchema,
	'platforms.list': PagedOrderedInputSchema,
	'platforms.get': IdInputSchema,
	'platforms.parents': PagedOrderedInputSchema,
	'publishers.list': PagedInputSchema,
	'publishers.get': IdInputSchema,
	'stores.list': PagedOrderedInputSchema,
	'stores.get': IdInputSchema,
	'tags.list': PagedInputSchema,
	'tags.get': IdInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'games.list': GamesPageSchema,
	'games.get': GameDetailSchema,
	'games.achievements': AchievementsPageSchema,
	'games.additions': GamesPageSchema,
	'games.developmentTeam': CreatorsPageSchema,
	'games.reddit': RedditPostsPageSchema,
	'games.screenshots': ScreenshotsPageSchema,
	'games.series': GamesPageSchema,
	'games.stores': GameStoreLinksPageSchema,
	'games.movies': MoviesPageSchema,
	'games.parentGames': GamesPageSchema,
	'games.suggested': GamesPageSchema,
	// Documented as one object, served as a page elsewhere on RAWG; only
	// business plans can call these, so both shapes are accepted.
	'games.twitch': z.union([TwitchVideosPageSchema, TwitchVideoSchema]),
	'games.youtube': z.union([YoutubeVideosPageSchema, YoutubeVideoSchema]),
	'creators.list': CreatorsPageSchema,
	'creators.get': CreatorDetailSchema,
	'creatorRoles.list': PositionsPageSchema,
	'developers.list': CatalogPageSchema,
	'developers.get': CatalogItemDetailSchema,
	'genres.list': CatalogPageSchema,
	'genres.get': CatalogItemDetailSchema,
	'platforms.list': CatalogPageSchema,
	'platforms.get': CatalogItemDetailSchema,
	'platforms.parents': ParentPlatformsPageSchema,
	'publishers.list': CatalogPageSchema,
	'publishers.get': CatalogItemDetailSchema,
	'stores.list': CatalogPageSchema,
	'stores.get': CatalogItemDetailSchema,
	'tags.list': CatalogPageSchema,
	'tags.get': CatalogItemDetailSchema,
} as const;

export type RawgOperationId = keyof typeof EndpointInputSchemas;

export type RawgEndpointInputs = {
	[K in RawgOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};

export type RawgEndpointOutputs = {
	[K in RawgOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
