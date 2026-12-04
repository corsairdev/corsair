import { ApiError, request } from 'corsair/http';
import {
	checkResult,
	safeUrl,
	segment,
	sliteRequest,
	withReason,
} from './client';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);

function apiError(
	status: number,
	body: unknown,
	retryAfter?: number,
): ApiError {
	return new ApiError(
		{ method: 'POST', url: '/notes', body: { markdown: '# private' } },
		{
			url: 'https://api.slite.com/v1/notes',
			ok: false,
			status,
			statusText: 'Unprocessable Entity',
			body,
		},
		'Unprocessable Entity',
		{ retryAfter },
	);
}

describe('slite client', () => {
	beforeEach(() => mockRequest.mockReset());

	it('sends the key in x-slite-api-key and JSON bodies only when given', async () => {
		mockRequest.mockResolvedValueOnce({ notes: [] });
		await sliteRequest('key_1', {
			method: 'GET',
			path: '/notes',
			query: { cursor: 'c' },
		});
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.slite.com/v1');
		expect(config?.HEADERS).toEqual({
			Accept: 'application/json',
			'x-slite-api-key': 'key_1',
		});
		expect(options).toEqual({
			method: 'GET',
			url: '/notes',
			query: { cursor: 'c' },
		});

		mockRequest.mockResolvedValueOnce({ id: 'n1' });
		await sliteRequest('key_1', {
			method: 'POST',
			path: '/notes',
			body: { title: 'x' },
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			body: { title: 'x' },
			mediaType: 'application/json',
		});
	});

	it("rebuilds errors with Slite's reason and field names, keeping status and Retry-After", async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(
				422,
				{
					message: 'Validation Failed',
					id: 'field-validation',
					details: {
						title: {
							message: 'jane@example.com is not a title',
							value: '# private',
						},
					},
				},
				3,
			),
		);
		const error = (await sliteRequest('key_1', {
			method: 'POST',
			path: '/notes',
			body: { markdown: '# private' },
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(422);
		expect(error.retryAfter).toBe(3);
		expect(error.message).toBe(
			'Slite 422: Validation Failed (field-validation); invalid: title',
		);
		expect(JSON.stringify(error.body ?? null)).not.toContain('private');
		expect(JSON.stringify(error.request)).not.toContain('private');
	});

	it('masks emails in a message and falls back to the status text', () => {
		expect(
			withReason(
				apiError(404, { message: 'No user jane@example.com', id: 'not-found' }),
			).message,
		).toBe('Slite 404: No user <email> (not-found)');
		expect(withReason(apiError(401, 'Unauthorized')).message).toBe(
			'Slite 401: Unprocessable Entity',
		);
	});

	it('treats ok:false as an error', () => {
		expect(() => checkResult({ ok: false })).toThrow(
			'Slite: the request was not carried out',
		);
		expect(() => checkResult({ ok: true })).not.toThrow();
		expect(() => checkResult(undefined)).not.toThrow();
	});

	it('refuses path values that would leave the route', () => {
		expect(segment('abc-123')).toBe('abc-123');
		expect(() => segment('../me')).toThrow();
	});

	it('keeps no query or email/phone path segment on error URLs', () => {
		expect(
			safeUrl(
				'https://api.example.com/v2/subscribers/jane%40example.com/events?actions=%5B%22got%22%5D',
			),
		).toBe('https://api.example.com/v2/subscribers/<redacted>/events');
		expect(safeUrl('/v2/subscribers/+37060000000')).toBe(
			'/v2/subscribers/<redacted>',
		);
		expect(safeUrl('/users?query=jane%40example.com')).toBe('/users');
		expect(safeUrl('/notes/abc123')).toBe('/notes/abc123');
	});
});
