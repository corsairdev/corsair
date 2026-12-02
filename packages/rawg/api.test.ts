import { ApiError } from 'corsair/http';
import type { RawgContext } from './context';
import { RAWG_ROUTES } from './endpoints/operations';
import type { RawgOperationId } from './endpoints/types';
import { EndpointOutputSchemas } from './endpoints/types';
import { rawg } from './index';

// The bare context has no event log; only the API calls are under test.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

/**
 * Live suite: every RAWG operation once against the real API, reads only.
 * Needs RAWG_API_KEY (a free key from https://rawg.io/apidocs); skips without it.
 * Run: RAWG_API_KEY=... npx jest api.test.ts
 */
const key = process.env.RAWG_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('RAWG_API_KEY is not set; skipping the RAWG live suite');
}

/** Business and enterprise plans only, per RAWG's reference. */
const BUSINESS_ONLY = new Set<RawgOperationId>([
	'games.suggested',
	'games.twitch',
	'games.youtube',
]);

const INPUTS: Record<RawgOperationId, Record<string, unknown>> = {
	'games.list': { search: 'portal 2', page_size: 3 },
	'games.get': { id: 'portal-2' },
	'games.achievements': { id: 4200, page_size: 3 },
	'games.additions': { id: 3498, page_size: 3 },
	'games.developmentTeam': { id: 4200, page_size: 3 },
	'games.reddit': { id: 3498, page_size: 3 },
	'games.screenshots': { id: 'portal-2', page_size: 3 },
	'games.series': { id: 4200, page_size: 3 },
	'games.stores': { id: 'portal-2' },
	'games.movies': { id: 3498 },
	// An edition of Grand Theft Auto V (from games.additions).
	'games.parentGames': { id: 347853 },
	'games.suggested': { id: 3498, page_size: 3 },
	'games.twitch': { id: 3498 },
	'games.youtube': { id: 3498 },
	'creators.list': { page_size: 3 },
	'creators.get': { id: 'erik-wolpaw' },
	'creatorRoles.list': {},
	'developers.list': { page_size: 3 },
	'developers.get': { id: 'valve-software' },
	'genres.list': { ordering: '-games_count', page_size: 3 },
	'genres.get': { id: 'action' },
	'platforms.list': { page_size: 3 },
	'platforms.get': { id: 4 },
	'platforms.parents': {},
	'publishers.list': { page_size: 3 },
	'publishers.get': { id: 'electronic-arts' },
	'stores.list': {},
	'stores.get': { id: 'steam' },
	'tags.list': { page_size: 3 },
	'tags.get': { id: 'singleplayer' },
};

live('RAWG live', () => {
	const plugin = rawg();
	const nested = plugin.endpoints as unknown as Record<
		string,
		Record<string, (ctx: RawgContext, input: unknown) => Promise<unknown>>
	>;
	const ctx = { key } as RawgContext;

	it.each(Object.keys(RAWG_ROUTES) as RawgOperationId[])(
		'%s',
		async (id) => {
			const [group, action] = id.split('.') as [string, string];
			const call = nested[group]![action]!(ctx, INPUTS[id]);
			if (BUSINESS_ONLY.has(id)) {
				// Free keys are refused; the route still has to exist.
				const error = await call.then(
					() => undefined,
					(e: unknown) => e,
				);
				if (error === undefined) {
					// A business key: check the answer like any other route.
					const result = await nested[group]![action]!(ctx, INPUTS[id]);
					expect(EndpointOutputSchemas[id].safeParse(result).success).toBe(
						true,
					);
					return;
				}
				// A plan refusal (RAWG answers 401 with an empty body), not a
				// missing route: a 404 fails here.
				expect(error).toBeInstanceOf(ApiError);
				expect([401, 403]).toContain((error as ApiError).status);
				expect(JSON.stringify(error)).not.toContain(key);
				return;
			}
			const result = await call;
			expect(EndpointOutputSchemas[id].safeParse(result).success).toBe(true);
			expect(JSON.stringify(result)).not.toContain(key);
		},
		30_000,
	);

	it('pages through games with next_page', async () => {
		const first = (await nested.games!.list!(ctx, { page_size: 2 })) as {
			next_page: number | null;
			results: { id: number }[];
		};
		expect(first.next_page).toBe(2);
		const second = (await nested.games!.list!(ctx, {
			page_size: 2,
			page: first.next_page,
		})) as { results: { id: number }[] };
		expect(second.results[0]?.id).not.toBe(first.results[0]?.id);
	});

	it('answers a bad key with a 401 that does not carry the key', async () => {
		const error = await nested.genres!.list!(
			{ key: 'not-a-real-key-123' } as RawgContext,
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).toMatch(/^RAWG 401: /);
		expect(JSON.stringify(error)).not.toContain('not-a-real-key-123');
		expect((error as ApiError).message).not.toContain('not-a-real-key-123');
	});
});
