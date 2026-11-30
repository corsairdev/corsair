import { z } from 'zod';
import { RawgRecordEntity } from '../schema/database';

export const RawgResultSchema = z.object({
	count: z.number().optional(),
	results: z.array(RawgRecordEntity).optional(),
	item: RawgRecordEntity.optional(),
});
export type RawgResult = z.infer<typeof RawgResultSchema>;

export const GamesListInputSchema = z.object({
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	search: z.string().min(1).optional(),
	search_precise: z.boolean().optional(),
	search_exact: z.boolean().optional(),
	parent_platforms: z.string().min(1).optional(),
	platforms: z.string().min(1).optional(),
	stores: z.string().min(1).optional(),
	developers: z.string().min(1).optional(),
	publishers: z.string().min(1).optional(),
	genres: z.string().min(1).optional(),
	tags: z.string().min(1).optional(),
	creators: z.string().min(1).optional(),
	dates: z.string().min(1).optional(),
	updated: z.string().min(1).optional(),
	platforms_count: z.number().int().optional(),
	metacritic: z.string().min(1).optional(),
	exclude_collection: z.number().int().optional(),
	exclude_additions: z.boolean().optional(),
	exclude_parents: z.boolean().optional(),
	exclude_game_series: z.boolean().optional(),
	exclude_stores: z.string().min(1).optional(),
	ordering: z.string().min(1).optional(),
});

export const GamesGetInputSchema = z.object({
	id: z.string().min(1),
});

export const GamesAchievementsInputSchema = z.object({
	id: z.string().min(1),
});

export const GamesAdditionsInputSchema = z.object({
	game_pk: z.string().min(1),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const GamesDevelopmentTeamInputSchema = z.object({
	game_pk: z.string().min(1),
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const GamesRedditInputSchema = z.object({
	id: z.string().min(1),
});

export const GamesScreenshotsInputSchema = z.object({
	game_pk: z.string().min(1),
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const GamesSeriesInputSchema = z.object({
	game_pk: z.string().min(1),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const GamesStoresInputSchema = z.object({
	game_pk: z.string().min(1),
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const GamesMoviesInputSchema = z.object({
	id: z.string().min(1),
});

export const GamesParentGamesInputSchema = z.object({
	game_pk: z.string().min(1),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const CreatorsListInputSchema = z.object({
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const CreatorsGetInputSchema = z.object({
	id: z.string().min(1),
});

export const CreatorRolesListInputSchema = z.object({
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const DevelopersListInputSchema = z.object({
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const DevelopersGetInputSchema = z.object({
	id: z.string().min(1),
});

export const GenresListInputSchema = z.object({
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const GenresGetInputSchema = z.object({
	id: z.string().min(1),
});

export const PlatformsListInputSchema = z.object({
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const PlatformsGetInputSchema = z.object({
	id: z.string().min(1),
});

export const PlatformsParentsInputSchema = z.object({
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const PublishersListInputSchema = z.object({
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const PublishersGetInputSchema = z.object({
	id: z.string().min(1),
});

export const StoresListInputSchema = z.object({
	ordering: z.string().min(1).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const StoresGetInputSchema = z.object({
	id: z.string().min(1),
});

export const TagsListInputSchema = z.object({
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});

export const TagsGetInputSchema = z.object({
	id: z.string().min(1),
});

export const EndpointInputSchemas = {
	'games.list': GamesListInputSchema,
	'games.get': GamesGetInputSchema,
	'games.achievements': GamesAchievementsInputSchema,
	'games.additions': GamesAdditionsInputSchema,
	'games.developmentTeam': GamesDevelopmentTeamInputSchema,
	'games.reddit': GamesRedditInputSchema,
	'games.screenshots': GamesScreenshotsInputSchema,
	'games.series': GamesSeriesInputSchema,
	'games.stores': GamesStoresInputSchema,
	'games.movies': GamesMoviesInputSchema,
	'games.parentGames': GamesParentGamesInputSchema,
	'creators.list': CreatorsListInputSchema,
	'creators.get': CreatorsGetInputSchema,
	'creatorRoles.list': CreatorRolesListInputSchema,
	'developers.list': DevelopersListInputSchema,
	'developers.get': DevelopersGetInputSchema,
	'genres.list': GenresListInputSchema,
	'genres.get': GenresGetInputSchema,
	'platforms.list': PlatformsListInputSchema,
	'platforms.get': PlatformsGetInputSchema,
	'platforms.parents': PlatformsParentsInputSchema,
	'publishers.list': PublishersListInputSchema,
	'publishers.get': PublishersGetInputSchema,
	'stores.list': StoresListInputSchema,
	'stores.get': StoresGetInputSchema,
	'tags.list': TagsListInputSchema,
	'tags.get': TagsGetInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'games.list': RawgResultSchema,
	'games.get': RawgResultSchema,
	'games.achievements': RawgResultSchema,
	'games.additions': RawgResultSchema,
	'games.developmentTeam': RawgResultSchema,
	'games.reddit': RawgResultSchema,
	'games.screenshots': RawgResultSchema,
	'games.series': RawgResultSchema,
	'games.stores': RawgResultSchema,
	'games.movies': RawgResultSchema,
	'games.parentGames': RawgResultSchema,
	'creators.list': RawgResultSchema,
	'creators.get': RawgResultSchema,
	'creatorRoles.list': RawgResultSchema,
	'developers.list': RawgResultSchema,
	'developers.get': RawgResultSchema,
	'genres.list': RawgResultSchema,
	'genres.get': RawgResultSchema,
	'platforms.list': RawgResultSchema,
	'platforms.get': RawgResultSchema,
	'platforms.parents': RawgResultSchema,
	'publishers.list': RawgResultSchema,
	'publishers.get': RawgResultSchema,
	'stores.list': RawgResultSchema,
	'stores.get': RawgResultSchema,
	'tags.list': RawgResultSchema,
	'tags.get': RawgResultSchema,
} as const;
