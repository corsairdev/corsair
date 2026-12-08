import { OAuthRefreshError } from 'corsair/core';
import { sendRequest } from './client';
import { errorHandlers } from './error-handlers';
import { googleFailure, mockHttp } from './test-http';

const base = 'https://example.googleapis.com';
const options = { method: 'GET', url: '/v1/resource' } as const;

afterEach(() => jest.restoreAllMocks());

it('retries a temporary 429 and uses Retry-After', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			Response.json(
				{ error: { status: 'RESOURCE_EXHAUSTED' } },
				{
					status: 429,
					headers: { 'Retry-After': '0' },
				},
			),
		)
		.mockResolvedValueOnce(Response.json({ resource: 'found' }));
	await expect(
		sendRequest(base, { key: 'test-access' }, options),
	).resolves.toEqual({ resource: 'found' });
	expect(http).toHaveBeenCalledTimes(2);
});

it('keeps the renewed token in the per-call context and strips provider data', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(googleFailure(503, 'UNAVAILABLE', 'backendError'))
		.mockResolvedValueOnce(Response.json({}));
	const refresh = jest.fn().mockResolvedValue('renewed-access');
	const ctx = { key: 'test-access', _refreshAuth: refresh };
	await expect(sendRequest(base, ctx, options)).rejects.toMatchObject({
		name: 'ApiError',
		status: 503,
		body: undefined,
		request: { method: 'GET', url: '/' },
		message:
			'Google API request failed with HTTP 503: UNAVAILABLE: backendError: The service is temporarily unavailable.',
	});
	await sendRequest(base, ctx, options);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(
		new Headers(http.mock.calls[2]?.[1]?.headers).get('authorization'),
	).toBe('Bearer renewed-access');
});

it('rejects malformed credentials and suppresses unexpected refresh errors', async () => {
	const http = mockHttp();
	await expect(
		sendRequest(base, { key: 'test\naccess' }, options),
	).rejects.toMatchObject({ name: 'AuthMissingError' });
	expect(http).not.toHaveBeenCalled();
	http.mockResolvedValueOnce(
		googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
	);
	await expect(
		sendRequest(
			base,
			{
				key: 'test-access',
				_refreshAuth: async () => {
					throw new SyntaxError('private provider value');
				},
			},
			options,
		),
	).rejects.toThrow(/^Google OAuth token refresh failed$/);
});

it('classifies a 403 with a daily quota reason as rate-limited after redaction', async () => {
	const http = mockHttp().mockResolvedValueOnce(
		googleFailure(403, 'PERMISSION_DENIED', 'dailyLimitExceeded'),
	);
	let error: unknown;
	try {
		await sendRequest(base, { key: 'test-access' }, options);
	} catch (failure) {
		error = failure;
	}
	expect(error).toBeInstanceOf(Error);
	if (!(error instanceof Error)) throw new Error('Expected a quota error');
	expect(error.message).toBe(
		'Google API request failed with HTTP 403: PERMISSION_DENIED: dailyLimitExceeded: The service is temporarily unavailable. (daily or monthly quota exhausted)',
	);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(false);
	expect(http).toHaveBeenCalledTimes(1);
});

it('keeps the typed OAuth client failure and discards unknown provider codes', async () => {
	const http = mockHttp()
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		)
		.mockResolvedValueOnce(
			googleFailure(401, 'UNAUTHENTICATED', 'ACCESS_TOKEN_EXPIRED'),
		);
	const rejectRefresh = (code: string) => ({
		key: 'test-access',
		_refreshAuth: async () => {
			throw new OAuthRefreshError(401, code);
		},
	});
	await expect(
		sendRequest(base, rejectRefresh('invalid_client'), options),
	).rejects.toMatchObject({
		name: 'OAuthRefreshError',
		status: 401,
		kind: 'client',
		errorCode: 'invalid_client',
	});
	await expect(
		sendRequest(base, rejectRefresh('private echoed data'), options),
	).rejects.toMatchObject({
		name: 'OAuthRefreshError',
		status: 401,
		kind: 'revoked',
		errorCode: undefined,
		message: 'OAuth token refresh failed (401)',
	});
	expect(http).toHaveBeenCalledTimes(2);
});

it('keeps the Google error message while removing echoed request values', async () => {
	mockHttp().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 400,
					status: 'INVALID_ARGUMENT',
					message:
						'Invalid response for Launch feedback, owner team@contoso.com, access redaction-test-token.',
					errors: [{ reason: 'invalid' }],
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		sendRequest(
			base,
			{ key: 'redaction-test-token' },
			{
				method: 'POST',
				url: '/v1/forms',
				body: { title: 'Launch feedback' },
			},
		),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Google API request failed with HTTP 400: INVALID_ARGUMENT: invalid: Invalid response for [redacted], owner [redacted], access [redacted].',
		body: undefined,
	});
});

it.each([
	[
		'team@contoso.com confidential launch',
		'team@contoso.com confidential launch',
	],
	['team', 'team@contoso.com'],
	['contoso.com confidential launch', 'team@contoso.com confidential launch'],
])(
	'redacts overlaps between a request value and an email',
	async (title, echo) => {
		mockHttp().mockResolvedValueOnce(
			Response.json(
				{
					error: {
						code: 400,
						status: 'INVALID_ARGUMENT',
						message: `Invalid title: ${echo}.`,
					},
				},
				{ status: 400 },
			),
		);
		await expect(
			sendRequest(
				base,
				{ key: 'redaction-test-token' },
				{
					method: 'POST',
					url: '/v1/forms',
					body: { title },
				},
			),
		).rejects.toMatchObject({
			message:
				'Google API request failed with HTTP 400: INVALID_ARGUMENT: Invalid title: [redacted].',
		});
	},
);

it('redacts coordinates echoed in a Google error message', async () => {
	mockHttp().mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 400,
					status: 'INVALID_ARGUMENT',
					message:
						'Coordinates 47.62345, -122.34567 are outside the configured region.',
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		sendRequest(
			base,
			{ key: 'redaction-test-token' },
			{
				method: 'POST',
				url: '/v1/regions',
				body: { latitude: 47.62345, longitude: -122.34567 },
			},
		),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Google API request failed with HTTP 400: INVALID_ARGUMENT: Coordinates [redacted], [redacted] are outside the configured region.',
	});
});
