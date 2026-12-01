import { ApiError, request } from 'corsair/http';
import type { ScreenshotfyiContext } from './context';
import { screenshotsTake } from './endpoints';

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

function context(): ScreenshotfyiContext {
	return {
		key: 'sk_test',
		database: {},
		db: {
			screenshots: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	} as unknown as ScreenshotfyiContext;
}

describe('screenshotfyi endpoints', () => {
	beforeEach(() => jest.clearAllMocks());

	it('covers the catalog operation', () => {
		expect(screenshotsTake).toEqual(expect.any(Function));
	});

	it('takes a screenshot and drops the page address', async () => {
		mockRequest.mockResolvedValue({
			id: 's1',
			url: 'https://cdn.screenshot.fyi/a.png',
			page: 'https://secret.example',
		});
		const ctx = context();
		const result = await screenshotsTake(ctx, {
			url: 'https://example.com',
			width: 1440,
			fullPage: true,
		});
		expect(JSON.stringify(result)).not.toContain('secret.example');
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.screenshots[0]).toEqual({
			id: 's1',
			url: 'https://cdn.screenshot.fyi/a.png',
		});
		expect(ctx.db.screenshots.upsertByEntityId).toHaveBeenCalledWith('s1', {
			id: 's1',
		});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
		expect(mockRequest.mock.calls[0]?.[0]?.BASE).toBe('https://screenshot.fyi');
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).toEqual({
			Accept: 'application/json',
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/api/take?accessKey=sk_test&url=https%3A%2F%2Fexample.com&width=1440&fullPage=true',
		});
		expect(mockRequest.mock.calls[0]?.[2]?.rateLimitConfig?.maxRetries).toBe(0);
	});

	it('drops a screenshot url that contains the access key', async () => {
		mockRequest.mockResolvedValue({
			url: 'https://cdn.screenshot.fyi/a.png?accessKey=sk_test',
		});
		const result = await screenshotsTake(context(), {
			url: 'https://example.com',
		});
		expect(JSON.stringify(result)).not.toContain('sk_test');
		expect(result.screenshots).toEqual([]);
	});

	it('strips the provider body from an HTTP 400', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{ method: 'GET', url: '/api/take?accessKey=sk_test' },
				{
					url: 'https://screenshot.fyi/api/take?accessKey=sk_test',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: { message: 'secret' },
				},
				'bad request',
			),
		);
		await expect(
			screenshotsTake(context(), { url: 'https://example.com' }),
		).rejects.toMatchObject({
			status: 400,
			body: undefined,
			url: '',
		});
	});
});
