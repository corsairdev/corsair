import { ApiError, request } from 'corsair/http';
import { granolaRequest, safeUrl, segment, withReason } from './client';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);

function apiError(
	status: number,
	// `unknown`: tests pass well-formed and malformed error bodies alike.
	body: unknown,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{
			method: 'POST',
			url: '/v1/notes/search?participant=jane%40example.com',
			body: { keywords: ['secret project'] },
		},
		{
			url: 'https://public-api.granola.ai/v1/notes/search?participant=jane%40example.com',
			ok: false,
			status,
			statusText: 'Bad Request',
			body,
		},
		'Bad Request',
		{ retryAfter },
	);
}

describe('granola client', () => {
	beforeEach(() => mockRequest.mockReset());

	it('sends the key as a Bearer token and JSON bodies only when given', async () => {
		mockRequest.mockResolvedValueOnce({ notes: [] });
		await granolaRequest('grn_key', {
			method: 'GET',
			path: '/v1/notes',
			query: { cursor: 'c' },
		});
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://public-api.granola.ai');
		expect(config?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer grn_key',
		});
		expect(options).toEqual({
			method: 'GET',
			url: '/v1/notes',
			query: { cursor: 'c' },
		});

		mockRequest.mockResolvedValueOnce({ notes: [] });
		await granolaRequest('grn_key', {
			method: 'POST',
			path: '/v1/notes/search',
			body: { keywords: ['x'] },
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			body: { keywords: ['x'] },
			mediaType: 'application/json',
		});
	});

	it("rebuilds errors with Granola's code, message, field names and request id", async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(400, {
				code: 'VALIDATION_ERROR',
				message: 'Invalid body for jane@example.com',
				details: [{ field: 'keywords', issue: 'secret project is too long' }],
				requestId: 'req_1',
			}),
		);
		const error = await granolaRequest('grn_key', {
			method: 'POST',
			path: '/v1/notes/search',
			body: { keywords: ['secret project'] },
		}).catch((e: unknown) => e); // a rejection can be anything
		expect(error).toBeInstanceOf(ApiError);
		const apiErr = error as ApiError;
		expect(apiErr.status).toBe(400);
		expect(apiErr.message).toBe(
			'Granola 400: VALIDATION_ERROR: Invalid body for <email>; invalid: keywords (request req_1)',
		);
		expect(apiErr.body).toBeUndefined();
		expect(apiErr.url).toBe('https://public-api.granola.ai/v1/notes/search');
		expect(JSON.stringify(apiErr)).not.toContain('secret project');
		expect(JSON.stringify(apiErr)).not.toContain('jane');
	});

	it('keeps the status and Retry-After of a 429', () => {
		const rebuilt = withReason(
			apiError(429, { code: 'RATE_LIMITED', message: 'Too many requests' }, 5),
		);
		expect(rebuilt.status).toBe(429);
		expect(rebuilt.retryAfter).toBe(5);
		expect(rebuilt.message).toBe(
			'Granola 429: RATE_LIMITED: Too many requests',
		);
	});

	it('falls back to the status text when the body has no message', () => {
		expect(withReason(apiError(500, 'oops')).message).toBe(
			'Granola 500: Bad Request',
		);
	});

	it('passes other errors through', async () => {
		const network = new Error('socket hang up');
		mockRequest.mockRejectedValueOnce(network);
		await expect(
			granolaRequest('grn_key', { method: 'GET', path: '/v1/notes' }),
		).rejects.toBe(network);
	});

	it('refuses path values that would change the path', () => {
		expect(segment('not_1d3tmYTlCICgjy')).toBe('not_1d3tmYTlCICgjy');
		expect(segment('a b')).toBe('a%20b');
		for (const bad of ['', '.', '..', 'a/b']) {
			expect(() => segment(bad)).toThrow('Invalid Granola id');
		}
		expect(safeUrl('https://x/v1/notes?created_after=2026-01-01')).toBe(
			'https://x/v1/notes',
		);
	});
});
