import { ApiError } from 'corsair/http';
import { makeFirecrawlRequest } from './client';
import { errorHandlers } from './error-handlers';

const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
const originalFetch = global.fetch;

beforeEach(() => {
	global.fetch = fetchMock;
});

afterEach(() => {
	global.fetch = originalFetch;
	fetchMock.mockReset();
});

const failedScrape = async (status: number, body: object) => {
	fetchMock.mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'Content-Type': 'application/json', 'Retry-After': '0' },
			}),
	);
	const error = await makeFirecrawlRequest('v2/scrape', 'test-key', {
		method: 'POST',
		body: {
			url: 'https://example.com',
			headers: { Authorization: 'Bearer page-login' },
		},
	}).catch((thrown: unknown) => thrown);
	if (!(error instanceof ApiError)) throw error;
	return error;
};

describe('Firecrawl errors', () => {
	it('keep the status and body Firecrawl answered with', async () => {
		const body = { success: false, error: 'Insufficient credits' };

		const error = await failedScrape(402, body);

		expect(error.status).toBe(402);
		expect(error.body).toEqual(body);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
	});

	it('keep nothing the caller sent, which can hold a login for the page', async () => {
		const error = await failedScrape(500, { error: 'Internal error' });

		expect(JSON.stringify(error)).not.toContain('page-login');
		expect(fetchMock.mock.calls[0]?.[1]?.body).toContain('page-login');
	});

	it('leave the retries of a 429 to core', async () => {
		const error = await failedScrape(429, { error: 'Too many requests' });

		expect(fetchMock).toHaveBeenCalledTimes(4);

		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
	});
});
