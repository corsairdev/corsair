import { ApiError, request } from 'corsair/http';
import {
	checkResult,
	safeUrl,
	segment,
	sendfoxRequest,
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
		{ method: 'POST', url: '/contacts', body: { email: 'jane@example.com' } },
		{
			url: 'https://api.sendfox.com/contacts',
			ok: false,
			status,
			statusText: 'Payment Required',
			body,
		},
		'Payment Required',
		{ retryAfter },
	);
}

describe('sendfox client', () => {
	beforeEach(() => mockRequest.mockReset());

	it('sends the token as Bearer and JSON bodies only when given', async () => {
		mockRequest.mockResolvedValueOnce({ data: [] });
		await sendfoxRequest('tok', {
			method: 'GET',
			path: '/lists',
			query: { page: 2 },
		});
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.sendfox.com');
		expect(config?.HEADERS).toEqual({
			Accept: 'application/json',
			Authorization: 'Bearer tok',
		});
		expect(options).toEqual({
			method: 'GET',
			url: '/lists',
			query: { page: 2 },
		});

		mockRequest.mockResolvedValueOnce({ id: 1 });
		await sendfoxRequest('tok', {
			method: 'POST',
			path: '/lists',
			body: { name: 'x' },
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			body: { name: 'x' },
			mediaType: 'application/json',
		});
	});

	it('rebuilds a 422 with the message and field names, without values', async () => {
		mockRequest.mockRejectedValueOnce(
			apiError(
				422,
				{
					message: 'The email jane@example.com is invalid.',
					errors: { email: ['jane@example.com is invalid'] },
				},
				9,
			),
		);
		const error = (await sendfoxRequest('tok', {
			method: 'POST',
			path: '/contacts',
			body: { email: 'jane@example.com' },
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(422);
		expect(error.retryAfter).toBe(9);
		expect(error.message).toBe(
			'SendFox 422: The email <email> is invalid.; invalid: email',
		);
		expect(JSON.stringify(error.request)).not.toContain('jane@example.com');
	});

	it('reads the restricted-account and paid-plan answers', () => {
		expect(
			withReason(
				apiError(403, {
					error: 'API access is unavailable while the account is restricted.',
					code: 'account_restricted',
				}),
			).message,
		).toBe(
			'SendFox 403: API access is unavailable while the account is restricted. (account_restricted)',
		);
		expect(
			withReason(
				apiError(402, {
					message:
						'This endpoint requires a paid plan. The Free plan includes a limited set of API endpoints.',
				}),
			).message,
		).toContain('SendFox 402: This endpoint requires a paid plan.');
		expect(withReason(apiError(500, '')).message).toBe(
			'SendFox 500: Payment Required',
		);
	});

	it('forwards extra headers and does not retry a test send', async () => {
		mockRequest.mockResolvedValueOnce({ id: 'tm_1', status: 'queued' });
		await sendfoxRequest('tok', {
			method: 'POST',
			path: '/transactional/emails',
			body: { subject: 'x' },
			headers: { 'Idempotency-Key': 'order-1042' },
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			headers: { 'Idempotency-Key': 'order-1042' },
		});
		expect(mockRequest.mock.calls[0]?.[2]).toBeUndefined();
		mockRequest.mockResolvedValueOnce({ sent: true });
		await sendfoxRequest('tok', {
			method: 'POST',
			path: '/campaigns/7/send-test',
			body: { emails: ['a@b.co'] },
		});
		expect(mockRequest.mock.calls[1]?.[2]).toMatchObject({
			rateLimitConfig: { maxRetries: 0 },
		});
	});

	it('keeps the token out of a rebuilt message', () => {
		const token = 'tok_secret_value_123';
		expect(
			withReason(
				apiError(401, { message: `Bad token ${token}`, code: token }),
				token,
			).message,
		).toBe('SendFox 401: Bad token <redacted> (<redacted>)');
	});

	it('treats a test send that sent nothing as an error', () => {
		expect(() =>
			checkResult({ sent: false, notice: 'Daily test limit reached' }),
		).toThrow('SendFox: Daily test limit reached');
		expect(() => checkResult({ sent: true })).not.toThrow();
		expect(() => checkResult([{ id: 1 }])).not.toThrow();
	});

	it('refuses path values that would leave the route', () => {
		expect(segment(12)).toBe('12');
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
