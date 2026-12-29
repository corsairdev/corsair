import type { SearchApiContext } from './context';
import {
	getAccount,
	getAnalytics,
	getSearch,
	getSearchHtml,
	listLocations,
	resolveLinks,
	runSearch,
} from './endpoints';

// There is no database here, so the event log has nowhere to write.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

// Live calls. The searches use 3 of the account's searches; the rest are free.
const key = process.env.SEARCHAPI_API_KEY;
if (!key) {
	console.warn('SEARCHAPI_API_KEY is not set. Skipping live SearchAPI calls.');
}
const live = key ? describe : describe.skip;
// unknown: a context with only the key; there is no database to write to.
const ctx = { key } as unknown as SearchApiContext;

live('SearchAPI', () => {
	jest.setTimeout(90_000);

	it('reads the account and its analytics', async () => {
		const [me, analytics] = await Promise.all([
			getAccount(ctx, {}),
			getAnalytics(ctx, { time_period: 'last_day' }),
		]);
		expect(me.account.remainingSearches).toBeGreaterThanOrEqual(0);
		expect(analytics.summary.total_searches).toBeGreaterThanOrEqual(0);
	});

	it('finds a location', async () => {
		const { locations } = await listLocations(ctx, { q: 'austin', limit: 3 });
		expect(locations[0]?.canonicalName).toMatch(/Austin/);
	});

	it('runs a Google search and reads it back', async () => {
		const run = await runSearch(ctx, {
			engine: 'google',
			q: 'coffee roasters',
		});
		expect(run.results.length).toBeGreaterThan(0);
		const [again, page] = await Promise.all([
			getSearch(ctx, { id: run.search.id }),
			getSearchHtml(ctx, { id: run.search.id }),
		]);
		expect(again.search.id).toBe(run.search.id);
		expect(page.html).toContain('<');
	});

	it('runs an engine with no parameters, and one with its own time_period', async () => {
		const [trending, news] = await Promise.all([
			runSearch(ctx, { engine: 'github_trending' }),
			runSearch(ctx, {
				engine: 'duckduckgo_news',
				q: 'coffee',
				time_period: 'past_week',
			}),
		]);
		expect(trending.sections.trending_repositories).toBeDefined();
		expect(news.results.length).toBeGreaterThan(0);
	});

	it('refuses a made-up link token with a reason', async () => {
		await expect(
			resolveLinks(ctx, { tokens: ['not-a-token'] }),
		).rejects.toThrow(/SearchAPI HTTP 400: .+/);
	});

	it("passes on SearchAPI's reason for a refused search", async () => {
		await expect(runSearch(ctx, { engine: 'google' })).rejects.toThrow(
			/Missing required parameter/,
		);
	});
});
