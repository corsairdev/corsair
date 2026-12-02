import { request } from 'corsair/http';
import { cleanPage, withoutKey } from './client';
import type { RawgContext } from './context';
import * as endpoints from './endpoints';
import { RAWG_ROUTES } from './endpoints/operations';
import type { RawgOperationId } from './endpoints/types';
import { EndpointInputSchemas } from './endpoints/types';
import { rawg } from './index';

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

type Store = { upsertByEntityId: jest.Mock };

function context(): RawgContext & { db: Record<string, Store> } {
	const table = () => ({
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
	});
	return {
		key: 'rawg_test_key',
		database: {},
		db: {
			games: table(),
			genres: table(),
			platforms: table(),
			stores: table(),
			tags: table(),
			developers: table(),
			publishers: table(),
			creators: table(),
		},
	} as unknown as RawgContext & { db: Record<string, Store> };
}

const page = (results: unknown[]) => ({
	count: results.length,
	next: 'https://api.rawg.io/api/games?key=rawg_test_key&page=2',
	previous: null,
	results,
});

const GAME = {
	id: 3498,
	slug: 'grand-theft-auto-v',
	name: 'Grand Theft Auto V',
	released: '2013-09-17',
	tba: false,
	rating: 4.47,
	rating_top: 5,
	ratings: [{ id: 5, title: 'exceptional', count: 4000, percent: 59.1 }],
	metacritic: 92,
	playtime: 74,
	esrb_rating: { id: 4, name: 'Mature', slug: 'mature' },
	platforms: [
		{
			platform: { id: 4, name: 'PC', slug: 'pc' },
			released_at: '2013-09-17',
			requirements: { minimum: 'Windows 10', recommended: 'Windows 11' },
		},
	],
	genres: [{ id: 4, name: 'Action', slug: 'action' }],
};
const ITEM = {
	id: 4,
	name: 'Action',
	slug: 'action',
	games_count: 180000,
	image_background: 'https://media.rawg.io/a.jpg',
};

/** A response that fits each operation, and the path RAWG is called on. */
const CASES: Record<
	RawgOperationId,
	{ input: Record<string, unknown>; path: string; body: unknown }
> = {
	'games.list': {
		input: { search: 'portal', page_size: 2, search_precise: true },
		path: '/games',
		body: page([GAME]),
	},
	'games.get': {
		input: { id: 'grand-theft-auto-v' },
		path: '/games/grand-theft-auto-v',
		body: { ...GAME, description: '<p>Rockstar</p>', website: 'x' },
	},
	'games.achievements': {
		input: { id: 3498, page: 2 },
		path: '/games/3498/achievements',
		body: page([{ id: 1, name: 'A', description: 'd', percent: '1.50' }]),
	},
	'games.additions': {
		input: { id: 3498 },
		path: '/games/3498/additions',
		body: page([GAME]),
	},
	'games.developmentTeam': {
		input: { id: 3498, ordering: 'name' },
		path: '/games/3498/development-team',
		body: page([
			{ id: 7, name: 'Leslie Benzies', positions: [{ id: 1, name: 'x' }] },
		]),
	},
	'games.reddit': {
		input: { id: 3498 },
		path: '/games/3498/reddit',
		body: page([{ id: 9, name: 'post', url: 'https://reddit.com/x' }]),
	},
	'games.screenshots': {
		input: { id: 3498 },
		path: '/games/3498/screenshots',
		body: page([{ id: 1, image: 'x.jpg', width: 1920, height: 1080 }]),
	},
	'games.series': {
		input: { id: 3498 },
		path: '/games/3498/game-series',
		body: page([GAME]),
	},
	'games.stores': {
		input: { id: 3498 },
		path: '/games/3498/stores',
		body: page([{ id: 1, game_id: 3498, store_id: 1, url: 'https://s' }]),
	},
	'games.movies': {
		input: { id: 3498 },
		path: '/games/3498/movies',
		body: page([{ id: 1, name: 'Trailer', data: { max: 'x.mp4' } }]),
	},
	'games.parentGames': {
		input: { id: 3498 },
		path: '/games/3498/parent-games',
		body: page([GAME]),
	},
	'games.suggested': {
		input: { id: 3498 },
		path: '/games/3498/suggested',
		body: page([GAME]),
	},
	'games.twitch': {
		input: { id: 3498 },
		path: '/games/3498/twitch',
		body: page([{ id: 1, external_id: 5, name: 'stream', view_count: 3 }]),
	},
	'games.youtube': {
		input: { id: 3498 },
		path: '/games/3498/youtube',
		body: page([{ id: 1, external_id: 'abc', name: 'video', like_count: 3 }]),
	},
	'creators.list': {
		input: {},
		path: '/creators',
		body: page([{ id: 7, name: 'Leslie Benzies', games_count: 3 }]),
	},
	'creators.get': {
		input: { id: 'leslie-benzies' },
		path: '/creators/leslie-benzies',
		body: { id: 7, name: 'Leslie Benzies', rating: '4.2', description: '' },
	},
	'creatorRoles.list': {
		input: {},
		path: '/creator-roles',
		body: page([{ id: 1, name: 'writer', slug: 'writer' }]),
	},
	'developers.list': {
		input: {},
		path: '/developers',
		body: page([ITEM]),
	},
	'developers.get': {
		input: { id: 405 },
		path: '/developers/405',
		body: { ...ITEM, description: '' },
	},
	'genres.list': {
		input: { ordering: '-games_count' },
		path: '/genres',
		body: page([ITEM]),
	},
	'genres.get': {
		input: { id: 'action' },
		path: '/genres/action',
		body: { ...ITEM, description: '<p>Action</p>' },
	},
	'platforms.list': {
		input: {},
		path: '/platforms',
		body: page([{ ...ITEM, image: null, year_start: null, year_end: null }]),
	},
	'platforms.get': {
		input: { id: 4 },
		path: '/platforms/4',
		body: { ...ITEM, description: '' },
	},
	'platforms.parents': {
		input: {},
		path: '/platforms/lists/parents',
		body: page([{ id: 1, name: 'PC', slug: 'pc', platforms: [ITEM] }]),
	},
	'publishers.list': {
		input: {},
		path: '/publishers',
		body: page([ITEM]),
	},
	'publishers.get': {
		input: { id: 354 },
		path: '/publishers/354',
		body: { ...ITEM, description: '' },
	},
	'stores.list': {
		input: {},
		path: '/stores',
		body: page([{ ...ITEM, domain: 'store.steampowered.com' }]),
	},
	'stores.get': {
		input: { id: 1 },
		path: '/stores/1',
		body: { ...ITEM, domain: null, description: '' },
	},
	'tags.list': {
		input: {},
		path: '/tags',
		body: page([{ ...ITEM, language: 'eng' }]),
	},
	'tags.get': {
		input: { id: 31 },
		path: '/tags/31',
		body: { ...ITEM, description: '' },
	},
};

const plugin = rawg();
const nested = plugin.endpoints as unknown as Record<
	string,
	Record<
		string,
		(ctx: RawgContext, input: unknown) => Promise<Record<string, unknown>>
	>
>;
function endpointFor(id: string) {
	const [group, action] = id.split('.') as [string, string];
	const fn = nested[group]?.[action];
	if (!fn) throw new Error(`no endpoint ${id}`);
	return fn;
}

beforeEach(() => mockRequest.mockReset());

describe('rawg endpoints', () => {
	it('covers every route in the table, the endpoint tree and the metadata', () => {
		const ids = Object.keys(RAWG_ROUTES).sort();
		expect(ids).toHaveLength(30);
		expect(Object.keys(CASES).sort()).toEqual(ids);
		expect(Object.keys(EndpointInputSchemas).sort()).toEqual(ids);
		const metas = plugin.endpointMeta as Record<
			string,
			{ riskLevel: string; description: string }
		>;
		expect(Object.keys(metas).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas as object).sort()).toEqual(ids);
		for (const meta of Object.values(metas)) {
			expect(meta.riskLevel).toBe('read');
			expect(meta.description.length).toBeGreaterThan(20);
		}
		expect(Object.keys(endpoints)).toHaveLength(30);
	});

	it.each(Object.entries(CASES))(
		'%s calls its route and returns the whole response',
		async (id, { input, path, body }) => {
			mockRequest.mockResolvedValueOnce(body as never);
			const ctx = context();
			const result = await endpointFor(id)(ctx, input);

			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [config, options] = mockRequest.mock.calls[0]!;
			expect(config.BASE).toBe('https://api.rawg.io/api');
			expect(options.method).toBe('GET');
			expect(options.url).toBe(path);
			const { id: _id, ...queryFields } = input;
			expect(options.query).toEqual({ ...queryFields, key: 'rawg_test_key' });

			const results = (result as { results?: unknown[] }).results;
			if (Array.isArray((body as { results?: unknown }).results)) {
				expect(results).toHaveLength(1);
				// Fields beyond the id/name/slug come through.
				expect(results?.[0]).toEqual(
					(body as { results: unknown[] }).results[0],
				);
				expect(result.next).toBe('https://api.rawg.io/api/games?page=2');
				expect(result.next_page).toBe(2);
				expect(JSON.stringify(result)).not.toContain('rawg_test_key');
			} else {
				expect(result).toEqual(body);
			}
		},
	);

	it('saves games and catalog records to their own tables', async () => {
		const ctx = context();
		mockRequest.mockResolvedValueOnce(page([GAME]) as never);
		await endpointFor('games.list')(ctx, {});
		expect(ctx.db.games!.upsertByEntityId).toHaveBeenCalledWith(
			'3498',
			expect.objectContaining({
				id: '3498',
				name: 'Grand Theft Auto V',
				released: '2013-09-17',
				metacritic: 92,
			}),
		);
		mockRequest.mockResolvedValueOnce(page([ITEM]) as never);
		await endpointFor('genres.list')(ctx, {});
		expect(ctx.db.genres!.upsertByEntityId).toHaveBeenCalledWith(
			'4',
			expect.objectContaining({ id: '4', name: 'Action' }),
		);
		// Game 4 and genre 4 never land in the same table.
		expect(ctx.db.games!.upsertByEntityId).not.toHaveBeenCalledWith(
			'4',
			expect.anything(),
		);
		mockRequest.mockResolvedValueOnce(
			page([{ id: 1, image: 'x.jpg' }]) as never,
		);
		await endpointFor('games.screenshots')(ctx, { id: 3498 });
		for (const store of Object.values(ctx.db)) {
			expect(store.upsertByEntityId).not.toHaveBeenCalledWith(
				'1',
				expect.anything(),
			);
		}
	});

	it('returns the result when saving fails', async () => {
		const ctx = context();
		(ctx.db.games!.upsertByEntityId as jest.Mock).mockRejectedValue(
			new Error('db down'),
		);
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		mockRequest.mockResolvedValueOnce(page([GAME]) as never);
		const result = await endpointFor('games.list')(ctx, {});
		expect(result.count).toBe(1);
		expect(warn).toHaveBeenCalledWith('[rawg] could not save a games record');
		warn.mockRestore();
	});

	it('rejects ids that would change the path and oversize pages', async () => {
		await expect(
			endpointFor('games.get')(context(), { id: '../users' }),
		).rejects.toThrow('Invalid RAWG id or slug');
		await expect(
			endpointFor('games.list')(context(), { page_size: 41 }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('accepts Twitch and YouTube answers as one object or a page', async () => {
		const video = { id: 1, external_id: 'abc', name: 'video', like_count: 3 };
		mockRequest.mockResolvedValueOnce(video as never);
		expect(await endpointFor('games.youtube')(context(), { id: 3498 })).toEqual(
			video,
		);
		mockRequest.mockResolvedValueOnce({ id: 2, name: 'stream' } as never);
		expect(await endpointFor('games.twitch')(context(), { id: 3498 })).toEqual({
			id: 2,
			name: 'stream',
		});
	});

	it('parses screenshot rows without an id', async () => {
		const shots = {
			count: 1,
			next: null,
			previous: null,
			results: [{ image: 'https://media.rawg.io/a.jpg', hidden: false }],
		};
		mockRequest.mockResolvedValueOnce(shots as never);
		const result = await endpointFor('games.screenshots')(context(), {
			id: 3498,
		});
		expect(result.results).toEqual(shots.results);
	});

	it('rejects a response that is not RAWG data', async () => {
		mockRequest.mockResolvedValueOnce({ results: 'nope' } as never);
		await expect(endpointFor('genres.list')(context(), {})).rejects.toThrow();
	});
});

describe('page links', () => {
	it('drops the key and reads the page number', () => {
		expect(
			withoutKey('https://api.rawg.io/api/games?key=abc&page=3&search=x'),
		).toEqual({
			link: 'https://api.rawg.io/api/games?page=3&search=x',
			page: 3,
		});
		// RAWG's link to page 1 has no page value.
		expect(withoutKey('https://api.rawg.io/api/games?key=abc')).toEqual({
			link: 'https://api.rawg.io/api/games',
			page: 1,
		});
		expect(withoutKey(null)).toEqual({ link: null, page: null });
		expect(withoutKey('not a url')).toEqual({ link: null, page: null });
	});

	it('leaves non-page bodies alone', () => {
		const game = { id: 1, name: 'x' };
		expect(cleanPage(game)).toBe(game);
		expect(cleanPage(null)).toBeNull();
	});
});
