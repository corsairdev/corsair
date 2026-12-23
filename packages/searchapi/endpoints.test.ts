import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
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
const mockLog = jest.mocked(logEventFromContext);

function context(key?: string, db?: SearchApiContext['db']): SearchApiContext {
	// unknown: a partial context with only the fields these endpoints read.
	return { key, db } as unknown as SearchApiContext;
}

describe('searchapi', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('stores account usage and sends the key as a header, not in the URL', async () => {
		const upsert = jest.fn().mockResolvedValue(undefined);
		mockRequest.mockResolvedValue({
			account: {
				current_month_usage: 10,
				monthly_allowance: 100,
				remaining_credits: 0,
				remaining_searches: 90,
			},
			api_usage: { searches_this_hour: 1, hourly_rate_limit: 100 },
			subscription: {
				period_start: '2024-12-04T00:34:59Z',
				period_end: '2025-01-04T00:34:59Z',
			},
		});
		const result = await getAccount(
			context('sekrit', {
				accounts: { upsertByEntityId: upsert },
				// unknown: a stub table with only the upsert the endpoint calls.
			} as unknown as SearchApiContext['db']),
			{},
		);
		expect(result.account).toMatchObject({
			id: 'account',
			currentMonthUsage: 10,
			remainingSearches: 90,
		});
		expect(upsert).toHaveBeenCalledWith('account', result.account);
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/v1/me',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toMatchObject({
			Authorization: 'Bearer sekrit',
		});
		expect(JSON.stringify(mockRequest.mock.calls[0]?.[1])).not.toContain(
			'sekrit',
		);
	});

	it('stores locations and omits the query from the event', async () => {
		mockRequest.mockResolvedValue([
			{
				google_id: 1006886,
				name: 'London',
				canonical_name: 'London,England,United Kingdom',
				country_code: 'GB',
				target_type: 'City',
				lat: 51.5,
				lon: -0.1,
			},
		]);
		const result = await listLocations(context(), { q: 'secret-place' });
		expect(result.locations[0]?.id).toBe('1006886');
		expect(JSON.stringify(result.locations)).not.toContain('51.5');
		expect(mockLog.mock.calls[0]?.[2]).toEqual({ count: 1 });
		expect(JSON.stringify(mockLog.mock.calls[0]?.[2])).not.toContain(
			'secret-place',
		);
	});

	it('stores search metadata and returns organic links', async () => {
		const upsert = jest.fn().mockResolvedValue(undefined);
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_abc', status: 'Success' },
			search_parameters: { engine: 'google', q: 'secret-query' },
			organic_results: [
				{
					position: 1,
					title: 'Example',
					link: 'https://example.com',
					snippet: 'secret-query',
				},
			],
		});
		const result = await runSearch(
			context(undefined, {
				searches: { upsertByEntityId: upsert },
				// unknown: a stub table with only the upsert the endpoint calls.
			} as unknown as SearchApiContext['db']),
			{ engine: 'google', q: 'secret-query' },
		);
		expect(result.search).toEqual({
			id: 'search_abc',
			status: 'Success',
			engine: 'google',
		});
		expect(result.results[0]).toEqual({
			position: 1,
			title: 'Example',
			link: 'https://example.com',
			snippet: 'secret-query',
		});
		// The caller gets the snippet; the stored row and the event never hold the query or results.
		expect(JSON.stringify(upsert.mock.calls)).not.toContain('secret-query');
		expect(upsert.mock.calls[0]?.[1]).toEqual(result.search);
		expect(mockLog.mock.calls[0]?.[2]).toEqual({ count: 1 });
	});

	it('sends the common filters and engine params, and returns every other section', async () => {
		// Shape from searchapi.io/docs/google (trimmed).
		mockRequest.mockResolvedValue({
			search_metadata: {
				id: 'search_xyz',
				status: 'Success',
				json_url: 'https://www.searchapi.io/api/v1/searches/search_xyz',
			},
			search_parameters: { engine: 'google', q: 'coffee' },
			search_information: { total_results: 1230000 },
			answer_box: { type: 'organic_result', answer: 'Brewed drink' },
			knowledge_graph: { title: 'Coffee' },
			related_questions: [{ question: 'Is coffee healthy?' }],
			organic_results: [
				{
					position: 1,
					title: 'Coffee',
					link: 'https://en.wikipedia.org/wiki/Coffee',
					displayed_link: 'en.wikipedia.org › wiki › Coffee',
					snippet: 'Coffee is a beverage.',
					link_token: 'tok_1',
					source: 'Wikipedia',
					domain: 'en.wikipedia.org',
					sitelinks: { inline: [] },
				},
			],
			pagination: {
				current: 2,
				next: 'https://www.google.com/search?start=20',
			},
		});
		const result = await runSearch(context('k'), {
			engine: 'google',
			q: 'coffee',
			location: 'Austin,Texas,United States',
			gl: 'us',
			hl: 'en',
			device: 'mobile',
			page: 2,
			time_period: 'last_week',
			params: { nfpr: 1, verbatim: true },
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/v1/search',
			query: {
				engine: 'google',
				q: 'coffee',
				location: 'Austin,Texas,United States',
				gl: 'us',
				hl: 'en',
				device: 'mobile',
				page: 2,
				time_period: 'last_week',
				nfpr: 1,
				verbatim: true,
			},
		});
		expect(result.results[0]?.snippet).toBe('Coffee is a beverage.');
		expect(result.results[0]?.domain).toBe('en.wikipedia.org');
		expect(result.results[0]?.link_token).toBe('tok_1');
		expect(Object.keys(result.sections).sort()).toEqual([
			'answer_box',
			'knowledge_graph',
			'pagination',
			'related_questions',
			'search_information',
		]);
	});

	it('runs an engine that takes no q through params', async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_t', status: 'Success' },
			search_parameters: { engine: 'youtube_transcripts' },
			transcripts: [{ text: 'hello', start: 0 }],
		});
		const result = await runSearch(context('k'), {
			engine: 'youtube_transcripts',
			params: { video_id: 'dQw4w9WgXcQ' },
		});
		expect(mockRequest.mock.calls[0]?.[1]?.query).toMatchObject({
			engine: 'youtube_transcripts',
			video_id: 'dQw4w9WgXcQ',
		});
		expect(result.results).toEqual([]);
		expect(result.sections.transcripts).toEqual([{ text: 'hello', start: 0 }]);
	});

	it('keeps params from overriding the key or the engine', async () => {
		await expect(
			runSearch(context('k'), {
				engine: 'google',
				q: 'x',
				params: { api_key: 'other' },
			}),
		).rejects.toThrow();
		await expect(
			runSearch(context('k'), { engine: 'google', params: { engine: 'bing' } }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('reads a cached search by id', async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_abc', status: 'Success' },
			search_parameters: { engine: 'google_news', q: 'x' },
			organic_results: [
				{
					position: 1,
					title: 'T',
					link: 'https://n.example/a',
					date: '2 hours ago',
				},
			],
		});
		const result = await getSearch(context('k'), { id: 'search_abc' });
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/v1/searches/search_abc',
		});
		expect(result.search).toEqual({
			id: 'search_abc',
			status: 'Success',
			engine: 'google_news',
		});
		expect(result.results[0]?.date).toBe('2 hours ago');
	});

	it('rejects a cached search response with no id instead of reusing the requested one', async () => {
		mockRequest.mockResolvedValue({ organic_results: [] });
		await expect(getSearch(context('k'), { id: 'search_abc' })).rejects.toThrow(
			'missing an id',
		);
	});

	it('returns cached HTML and does not store it', async () => {
		const upsert = jest.fn();
		mockRequest.mockResolvedValue('<html>secret-page</html>');
		const result = await getSearchHtml(
			context('sekrit', {
				searches: { upsertByEntityId: upsert },
				// unknown: a stub table with only the upsert the endpoint calls.
			} as unknown as SearchApiContext['db']),
			{ id: 'search_abc' },
		);
		expect(result.html).toContain('secret-page');
		expect(upsert).not.toHaveBeenCalled();
		expect(mockLog.mock.calls[0]?.[2]).toEqual({ count: 1 });
		expect(JSON.stringify(mockLog.mock.calls[0]?.[2])).not.toContain(
			'secret-page',
		);
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'text/html',
			Authorization: 'Bearer sekrit',
		});
		expect(mockRequest.mock.calls[0]?.[1]?.url).toBe(
			'/api/v1/searches/search_abc.html',
		);
	});

	it('rejects an unsafe id before calling the API', async () => {
		await expect(getSearchHtml(context(), { id: '../me' })).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects unexpected input on account.get', async () => {
		await expect(getAccount(context('k'), { x: 1 } as never)).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('runs an engine that needs no parameters', async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_g', status: 'Success' },
			search_parameters: { engine: 'github_trending' },
			trending_repositories: [{ full_name: 'a/b' }],
		});
		const result = await runSearch(context('k'), { engine: 'github_trending' });
		expect(result.sections.trending_repositories).toEqual([
			{ full_name: 'a/b' },
		]);
	});

	it("accepts another engine's own time_period and safe values", async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_d', status: 'Success' },
			search_parameters: { engine: 'duckduckgo_news' },
		});
		await runSearch(context('k'), {
			engine: 'duckduckgo_news',
			q: 'coffee',
			time_period: 'past_week',
			safe: 'moderate',
		});
		expect(mockRequest.mock.calls[0]?.[1]?.query).toMatchObject({
			time_period: 'past_week',
			safe: 'moderate',
		});
	});

	it('waits as long as SearchAPI does for a slow engine', async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_s', status: 'Success' },
			search_parameters: { engine: 'gemini' },
		});
		await runSearch(context('k'), { engine: 'gemini', q: 'x' });
		expect(mockRequest.mock.calls[0]?.[0]?.TIMEOUT).toBeGreaterThan(90_000);
	});

	it('accepts a date range as time_period', async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_r', status: 'Success' },
			search_parameters: { engine: 'duckduckgo_light' },
		});
		await runSearch(context('k'), {
			engine: 'duckduckgo_light',
			q: 'coffee',
			time_period: '2026-12-01..2026-12-20',
		});
		expect(mockRequest.mock.calls[0]?.[1]?.query).toMatchObject({
			time_period: '2026-12-01..2026-12-20',
		});
	});

	it('shortens a very long reason quickly', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/api/v1/me' },
				{
					url: 'https://www.searchapi.io/api/v1/me',
					ok: false,
					status: 500,
					statusText: 'Error',
					body: { error: 'a'.repeat(200_000) },
				},
				'Error',
			),
		);
		const started = Date.now();
		const error = await getAccount(context('k'), {}).catch((e: Error) => e);
		expect(Date.now() - started).toBeLessThan(1000);
		expect((error as Error).message.length).toBeLessThan(350);
	});

	it('refuses a malformed key without repeating it', async () => {
		const error = await getAccount(context('sek\nrit'), {}).catch(
			(e: unknown) => e,
		);
		expect(String(error)).toMatch(/line break/);
		expect(String(error)).not.toMatch(/sek|rit/);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('says why a search came back empty', async () => {
		mockRequest.mockResolvedValue({
			search_metadata: { id: 'search_e', status: 'Success' },
			search_parameters: { engine: 'google', q: 'zzz' },
			error: "Google didn't return any results.",
		});
		const result = await runSearch(context('k'), {
			engine: 'google',
			q: 'zzz',
		});
		expect(result.error).toBe("Google didn't return any results.");
		expect(result.sections).toEqual({});
	});

	it('reads analytics', async () => {
		mockRequest.mockResolvedValue({
			search_parameters: { engine: 'all' },
			summary: {
				total_searches: 2,
				total_success: 2,
				success_rate: 100,
				avg_speed_time_s: null,
			},
			performance_by_engine: [{ engine: 'google', total_searches: 2 }],
			buckets: [],
		});
		const result = await getAnalytics(context('k'), {
			time_period: 'last_day',
		});
		expect(result.summary.total_searches).toBe(2);
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			url: '/api/v1/search_analytics',
			query: { time_period: 'last_day' },
		});
	});

	it('resolves link tokens with a POST body', async () => {
		mockRequest.mockResolvedValue({
			results: [
				{ link: 'https://example.com/a' },
				{ link_token: 't2', error: 'Link not found' },
			],
			retry_after: 0,
		});
		const result = await resolveLinks(context('k'), { tokens: ['t1', 't2'] });
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/api/v1/search',
			body: {
				engine: 'google_resolve',
				results: [{ link_token: 't1' }, { link_token: 't2' }],
			},
		});
		expect(result.links).toEqual([
			{ link: 'https://example.com/a' },
			{ link_token: 't2', error: 'Link not found' },
		]);
		await expect(
			resolveLinks(context('k'), { tokens: Array(26).fill('t') }),
		).rejects.toThrow();
	});

	it("passes on SearchAPI's reason, without the search, the key or an email address", async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/api/v1/search?q=secret-query' },
				{
					url: 'https://www.searchapi.io/api/v1/search?q=secret-query',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						error: 'Missing required parameter: q. sekrit a@example.com',
						search_parameters: { q: 'secret-query' },
					},
				},
				'Bad Request',
				{ retryAfter: 2000 },
			),
		);
		const error = await runSearch(context('sekrit'), {
			engine: 'google',
			q: 'secret-query',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 400,
			retryAfter: 2000,
			message:
				'SearchAPI HTTP 400: Missing required parameter: q. [redacted] [email]',
		});
		expect(JSON.stringify(error)).not.toMatch(/sekrit|secret-query|a@example/);
	});
});
