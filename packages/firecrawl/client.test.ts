import { ApiError } from 'corsair/http';
import { makeFirecrawlRequest } from './client';
import { errorHandlers } from './error-handlers';

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>();
const originalFetch = global.fetch;

beforeEach(() => {
	global.fetch = fetchMock as unknown as typeof fetch;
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
		body: { url: 'https://example.com' },
	}).catch((thrown: unknown) => thrown);
	expect(error).toBeInstanceOf(ApiError);
	return error as ApiError;
};

describe('Firecrawl errors', () => {
	it('keep the status and body Firecrawl answered with', async () => {
		const body = { success: false, error: 'Insufficient credits' };

		const error = await failedScrape(402, body);

		expect(error.status).toBe(402);
		expect(error.body).toEqual(body);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
	});

	it('leave the retries of a 429 to core', async () => {
		const error = await failedScrape(429, { error: 'Too many requests' });

		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
	});
});
