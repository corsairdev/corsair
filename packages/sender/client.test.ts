import { ApiError, request } from 'corsair/http';
import {
	checkResult,
	safeUrl,
	segment,
	senderRequest,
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
		{
			method: 'POST',
			url: '/v2/subscribers',
			body: { email: 'person@example.com' },
		},
		{
			url: 'https://api.sender.net/v2/subscribers',
			ok: false,
			status,
			statusText: 'Unprocessable Entity',
			body,
		},
		'Unprocessable Entity',
		{ retryAfter },
	);
}

describe('sender client', () => {
	beforeEach(() => mockRequest.mockReset());

	it('sends the key as a Bearer token and JSON bodies only when given', async () => {
		mockRequest.mockResolvedValueOnce({ data: [] });
		await senderRequest('key_1', {
			method: 'GET',
			path: '/v2/groups',
			query: { page: 2 },
		});
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.sender.net');
		expect(config?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer key_1',
		});
		expect(options).toEqual({
			method: 'GET',
			url: '/v2/groups',
			query: { page: 2 },
		});

		mockRequest.mockResolvedValueOnce({ success: true });
		await senderRequest('key_1', {
			method: 'POST',
			path: '/v2/groups',
			body: { title: 'x' },
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			body: { title: 'x' },
			mediaType: 'application/json',
		});
	});

	it("rebuilds errors with Sender's reason, without values, keeping status and Retry-After", async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(
				422,
				{
					message: 'The email person@example.com is invalid.',
					errors: { email: ['person@example.com is not valid'] },
				},
				7,
			),
		);
		const error = await senderRequest('key_1', {
			method: 'POST',
			path: '/v2/subscribers',
			body: { email: 'person@example.com' },
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const apiErr = error as ApiError;
		expect(apiErr.status).toBe(422);
		expect(apiErr.retryAfter).toBe(7);
		expect(apiErr.message).toBe(
			'Sender 422: The email <email> is invalid.; invalid: email',
		);
		expect(JSON.stringify(apiErr.body ?? null)).not.toContain(
			'person@example.com',
		);
		expect(JSON.stringify(apiErr.request)).not.toContain('person@example.com');
	});

	it('falls back to the status text when the body says nothing', () => {
		expect(withReason(apiError(401, 'Unauthenticated')).message).toBe(
			'Sender 401: Unprocessable Entity',
		);
	});

	it('treats success:false as an error and anything else as a result', () => {
		expect(() =>
			checkResult({
				success: false,
				message: 'You must activate workflow first',
			}),
		).toThrow('Sender: You must activate workflow first');
		expect(() => checkResult({ success: true })).not.toThrow();
		expect(() => checkResult([])).not.toThrow();
		expect(() => checkResult({ data: [] })).not.toThrow();
	});

	it('refuses path values that would leave the route', () => {
		expect(segment('person@example.com')).toBe('person%40example.com');
		expect(() => segment('../x')).toThrow();
		expect(() => segment('')).toThrow();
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
