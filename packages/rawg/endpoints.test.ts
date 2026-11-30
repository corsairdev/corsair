import { ApiError, request } from 'corsair/http';
import type { RawgContext } from './context';
import {
	creatorRolesList,
	creatorsGet,
	creatorsList,
	developersGet,
	developersList,
	gamesAchievements,
	gamesAdditions,
	gamesDevelopmentTeam,
	gamesGet,
	gamesList,
	gamesMovies,
	gamesParentGames,
	gamesReddit,
	gamesScreenshots,
	gamesSeries,
	gamesStores,
	genresGet,
	genresList,
	platformsGet,
	platformsList,
	platformsParents,
	publishersGet,
	publishersList,
	storesGet,
	storesList,
	tagsGet,
	tagsList,
} from './endpoints';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

function context(): RawgContext {
	const upsert = jest.fn().mockResolvedValue(undefined);
	return {
		key: 'sk_test',
		database: {},
		db: { records: { upsertByEntityId: upsert } },
	} as unknown as RawgContext;
}

const calls = [
	{
		id: 'games.list',
		path: '/games?key=sk_test',
		sample: {},
		fn: gamesList,
	},
	{
		id: 'games.get',
		path: '/games/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: gamesGet,
	},
	{
		id: 'games.achievements',
		path: '/games/123/achievements?key=sk_test',
		sample: {
			id: '123',
		},
		fn: gamesAchievements,
	},
	{
		id: 'games.additions',
		path: '/games/123/additions?key=sk_test',
		sample: {
			game_pk: '123',
		},
		fn: gamesAdditions,
	},
	{
		id: 'games.developmentTeam',
		path: '/games/123/development-team?key=sk_test',
		sample: {
			game_pk: '123',
		},
		fn: gamesDevelopmentTeam,
	},
	{
		id: 'games.reddit',
		path: '/games/123/reddit?key=sk_test',
		sample: {
			id: '123',
		},
		fn: gamesReddit,
	},
	{
		id: 'games.screenshots',
		path: '/games/123/screenshots?key=sk_test',
		sample: {
			game_pk: '123',
		},
		fn: gamesScreenshots,
	},
	{
		id: 'games.series',
		path: '/games/123/game-series?key=sk_test',
		sample: {
			game_pk: '123',
		},
		fn: gamesSeries,
	},
	{
		id: 'games.stores',
		path: '/games/123/stores?key=sk_test',
		sample: {
			game_pk: '123',
		},
		fn: gamesStores,
	},
	{
		id: 'games.movies',
		path: '/games/123/movies?key=sk_test',
		sample: {
			id: '123',
		},
		fn: gamesMovies,
	},
	{
		id: 'games.parentGames',
		path: '/games/123/parent-games?key=sk_test',
		sample: {
			game_pk: '123',
		},
		fn: gamesParentGames,
	},
	{
		id: 'creators.list',
		path: '/creators?key=sk_test',
		sample: {},
		fn: creatorsList,
	},
	{
		id: 'creators.get',
		path: '/creators/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: creatorsGet,
	},
	{
		id: 'creatorRoles.list',
		path: '/creator-roles?key=sk_test',
		sample: {},
		fn: creatorRolesList,
	},
	{
		id: 'developers.list',
		path: '/developers?key=sk_test',
		sample: {},
		fn: developersList,
	},
	{
		id: 'developers.get',
		path: '/developers/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: developersGet,
	},
	{
		id: 'genres.list',
		path: '/genres?key=sk_test',
		sample: {},
		fn: genresList,
	},
	{
		id: 'genres.get',
		path: '/genres/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: genresGet,
	},
	{
		id: 'platforms.list',
		path: '/platforms?key=sk_test',
		sample: {},
		fn: platformsList,
	},
	{
		id: 'platforms.get',
		path: '/platforms/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: platformsGet,
	},
	{
		id: 'platforms.parents',
		path: '/platforms/lists/parents?key=sk_test',
		sample: {},
		fn: platformsParents,
	},
	{
		id: 'publishers.list',
		path: '/publishers?key=sk_test',
		sample: {},
		fn: publishersList,
	},
	{
		id: 'publishers.get',
		path: '/publishers/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: publishersGet,
	},
	{
		id: 'stores.list',
		path: '/stores?key=sk_test',
		sample: {},
		fn: storesList,
	},
	{
		id: 'stores.get',
		path: '/stores/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: storesGet,
	},
	{
		id: 'tags.list',
		path: '/tags?key=sk_test',
		sample: {},
		fn: tagsList,
	},
	{
		id: 'tags.get',
		path: '/tags/123?key=sk_test',
		sample: {
			id: '123',
		},
		fn: tagsGet,
	},
];

describe('rawg endpoints', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('covers all 27 catalog operations', () => {
		expect(calls).toHaveLength(27);
	});

	it.each(calls)(
		'$id calls $path and keeps only id, name, and slug',
		async (call) => {
			mockRequest.mockResolvedValue({
				count: 1,
				results: [
					{
						id: 9,
						name: 'Portal',
						slug: 'portal',
						description: 'secret text',
						email: 'hidden@example.com',
					},
				],
			});
			const run = call.fn as unknown as (
				ctx: RawgContext,
				input: unknown,
			) => Promise<{ results?: { name?: string }[] }>;
			const result = await run(context(), call.sample);
			expect(JSON.stringify(result)).not.toContain('hidden@example.com');
			expect(JSON.stringify(result)).not.toContain('secret text');
			expect(result.results?.[0]?.name).toBe('Portal');
			expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
				method: 'GET',
				url: call.path,
			});
		},
	);

	it('strips the provider body from an HTTP 401', async () => {
		const error = new ApiError(
			{ method: 'GET', url: '/genres' },
			{
				url: 'https://api.rawg.io/api/genres',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: { error: 'secret body' },
			},
			'unauthorized',
		);
		mockRequest.mockRejectedValue(error);
		await expect(genresList(context(), {})).rejects.toMatchObject({
			status: 401,
			body: undefined,
		});
	});
});
