import type { SearchApiContext } from './context';
import { getEngine, listEngines } from './endpoints';
import { EngineGetResponseSchema } from './endpoints/types';
import { allEngines, engineSpecUrl } from './engines';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

// unknown: neither operation reads the context beyond the event log, which is mocked.
const ctx = {} as unknown as SearchApiContext;

const top = async (search: string) =>
	(await listEngines(ctx, { search, limit: 5 })).engines.map((e) => e.id);

describe('the engine list', () => {
	it('has every engine once, in the shape engines.get returns', () => {
		const engines = allEngines();
		const ids = engines.map((e) => e.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(ids.length).toBeGreaterThan(400);
		// google and google_maps keep their parameters under components, which an earlier generator skipped.
		for (const id of ['google', 'google_maps', 'bing', 'youtube', 'chatgpt'])
			expect(ids).toContain(id);
		for (const engine of engines) {
			expect(engine.params.length).toBeGreaterThan(0);
			expect(
				EngineGetResponseSchema.safeParse({
					engine: { ...engine, spec: engineSpecUrl(engine.id) },
				}).success,
			).toBe(true);
		}
	});

	it('leaves out the key, and the engines that take a POST body', () => {
		const names = allEngines().flatMap((e) => e.params.map((p) => p.name));
		expect(names).not.toContain('api_key');
		expect(names).not.toContain('engine');
		expect(allEngines().map((e) => e.id)).not.toContain('google_resolve');
	});
});

describe('engines.list', () => {
	it.each([
		['tiktok comments', 'tiktok_comments'],
		['google flights', 'google_flights'],
		['amazon search', 'amazon_search'],
		['google', 'google'],
		['github trending', 'github_trending'],
		['instagram profile', 'instagram_profile'],
	])('finds %s', async (search, id) => {
		expect((await top(search))[0]).toBe(id);
	});

	it('pages through every engine and counts them all', async () => {
		const first = await listEngines(ctx, { limit: 2 });
		const second = await listEngines(ctx, { limit: 2, offset: 2 });
		expect(first.total).toBe(allEngines().length);
		expect(first.engines).toHaveLength(2);
		expect(second.engines[0]?.id).not.toBe(first.engines[0]?.id);
	});

	it('answers with nothing when no engine matches', async () => {
		expect(await listEngines(ctx, { search: 'zzzz' })).toEqual({
			total: 0,
			engines: [],
		});
	});
});

describe('engines.get', () => {
	it('gives the parameters with their allowed values', async () => {
		const { engine } = await getEngine(ctx, { engine: 'duckduckgo_news' });
		expect(engine.params.find((p) => p.name === 'q')?.required).toBe(true);
		expect(
			engine.params.find((p) => p.name === 'time_period')?.values,
		).toContain('past_week');
		expect(engine.spec).toBe(
			'https://www.searchapi.io/openapi/duckduckgo_news.yaml',
		);
	});

	it.each([
		['tiktok_comments', 'url', /Required unless video_id/],
		['tiktok_comments', 'video_id', /Required unless url/],
	])(
		'keeps when %s needs %s, however long the description',
		async (id, name, says) => {
			const { engine } = await getEngine(ctx, { engine: id });
			expect(engine.params.find((p) => p.name === name)?.about).toMatch(says);
		},
	);

	it('points at engines.list for an unknown engine', async () => {
		await expect(getEngine(ctx, { engine: 'nope' })).rejects.toThrow(
			/engines\.list/,
		);
	});
});
