import { AuthMissingError } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	HYPERBROWSER_API_BASE,
	makeHyperbrowserRequest,
	RATE_LIMIT_CONFIG,
	redactApiErrorInPlace,
	redactCredentials,
} from './client';
import { errorHandlers } from './error-handlers';

jest.mock('corsair/http', () => {
	// `unknown` because requireActual returns an untyped module record before type-casting.
	const actual = jest.requireActual('corsair/http') as Record<string, unknown>;
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

function apiError(
	status: number,
	message: string,
	retryAfter?: number,
	body: Record<string, unknown> = {},
	requestBody?: Record<string, unknown>,
) {
	return new ApiError(
		{ method: 'POST', url: '/api/session', body: requestBody },
		{
			url: 'https://api.hyperbrowser.ai/api/session',
			ok: false,
			status,
			statusText: message,
			body,
		},
		message,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('makeHyperbrowserRequest', () => {
	it('sends x-api-key header and correct request options', async () => {
		mockRequest.mockResolvedValue({ id: 'sess_123' });

		await makeHyperbrowserRequest('/api/session', 'hb_test_key_123', {
			method: 'POST',
			body: { useStealth: true },
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: HYPERBROWSER_API_BASE,
			HEADERS: {
				'x-api-key': 'hb_test_key_123',
				'Content-Type': 'application/json',
			},
		});
		expect(mockRequest.mock.calls[0]?.[1]).toEqual(
			expect.objectContaining({
				method: 'POST',
				url: '/api/session',
				body: { useStealth: true },
			}),
		);
	});

	it('makes unauthenticated requests without x-api-key header', async () => {
		mockRequest.mockResolvedValue({ status: 'ok' });

		await makeHyperbrowserRequest('/api/status', undefined, {
			method: 'GET',
		});

		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(mockRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: HYPERBROWSER_API_BASE,
		});
		expect(mockRequest.mock.calls[0]?.[0]?.HEADERS).not.toHaveProperty(
			'x-api-key',
		);
	});

	it('throws AuthMissingError for an empty key without sending a request', async () => {
		await expect(
			makeHyperbrowserRequest('/api/session', '', { method: 'POST' }),
		).rejects.toThrow(AuthMissingError);

		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rethrows ApiError with status and retryAfter preserved and credentials redacted', async () => {
		const rawError = apiError(
			429,
			'Rate limit exceeded for key hb_secret_123',
			5000,
			{
				error: 'Quota exceeded for key hb_secret_123',
				apiKey: 'hb_secret_123',
			},
			{ proxyServerPassword: 'super_secret_password' },
		);
		mockRequest.mockRejectedValue(rawError);

		// `unknown` because rejection values have no static type; assertions below verify it.
		const thrown = await makeHyperbrowserRequest(
			'/api/session',
			'hb_secret_123',
			{
				method: 'POST',
			},
		).catch((err: unknown) => err);

		expect(thrown).toBe(rawError);
		expect(thrown).toBeInstanceOf(ApiError);
		expect(rawError.status).toBe(429);
		expect(rawError.retryAfter).toBe(5000);
		expect(rawError.message).not.toContain('hb_secret_123');
		expect(rawError.message).toContain('[redacted]');
		expect(rawError.body).toEqual({
			error: 'Quota exceeded for key [redacted]',
			apiKey: '[redacted]',
		});
		expect(rawError.request.body).toBeUndefined();
		expect(rawError.request.url).toBe('/api/session');
	});

	it('drops the request body (extract prompts, URLs) from a rethrown ApiError', async () => {
		const rawError = apiError(
			400,
			'Bad Request',
			undefined,
			{
				error: 'invalid schema',
			},
			{
				urls: ['https://example.com'],
				prompt: 'Find the contact for jane@example.com',
			},
		);
		mockRequest.mockRejectedValue(rawError);

		await makeHyperbrowserRequest('/api/extract', 'hb_secret_123', {
			method: 'POST',
		}).catch(() => undefined);

		expect(rawError.status).toBe(400);
		expect(JSON.stringify(rawError.request)).not.toContain('jane@example.com');
		expect(rawError.request.body).toBeUndefined();
	});
});

describe('redaction helpers', () => {
	it('redacts sensitive fields and matching api key string', () => {
		const payload = {
			name: 'Session',
			apiKey: 'secret_key_val',
			nested: {
				proxyServerPassword: 'pass',
				token: 'tok',
				notes: 'Contains secret_key_val in text',
			},
			array: ['secret_key_val', 'safe_item'],
		};

		// `unknown` because payload can be any arbitrary data structure.
		const result: unknown = redactCredentials(payload, 'secret_key_val');
		expect(result).toEqual({
			name: 'Session',
			apiKey: '[redacted]',
			nested: {
				proxyServerPassword: '[redacted]',
				token: '[redacted]',
				notes: 'Contains [redacted] in text',
			},
			array: ['[redacted]', 'safe_item'],
		});
	});

	it.each(['Bearer', 'Basic'])(
		'redacts the credential after an Authorization %s scheme',
		(scheme) => {
			expect(
				redactCredentials({
					message: `Authorization: ${scheme} session_secret`,
				}),
			).toEqual({ message: `Authorization: ${scheme} [redacted]` });
		},
	);

	it.each([
		['password: Bearer (authentication failed)', 'Bearer'],
		['token: Basic session_secret', 'session_secret'],
		['apiKey=Bearer session_secret', 'session_secret'],
	])(
		'redacts a %s value even when it starts like an auth scheme',
		(message, hidden) => {
			const result = redactCredentials({ message }) as { message: string };
			expect(result.message).not.toContain(hidden);
			expect(result.message).toContain('[redacted]');
		},
	);

	it('keeps redacting a plain Authorization value with no scheme', () => {
		expect(redactCredentials({ message: 'authorization: raw_secret' })).toEqual(
			{
				message: 'authorization: [redacted]',
			},
		);
	});

	it.each([
		[
			String.raw`{\"authorization\":\"Bearer hunter2\"}`,
			String.raw`{\"authorization\":\"Bearer [redacted]\"}`,
		],
		[
			String.raw`{\"authorization\":\"hunter2\"}`,
			String.raw`{\"authorization\":\"[redacted]\"}`,
		],
		[
			String.raw`{\"authorization\":\"Bearer [redacted]\"}`,
			String.raw`{\"authorization\":\"Bearer [redacted]\"}`,
		],
		['authorization: Bearer [redacted]', 'authorization: Bearer [redacted]'],
		['authorization: [redacted]', 'authorization: [redacted]'],
		['token=[redacted]', 'token=[redacted]'],
	])('shows %s as %s', (message, shown) => {
		expect(redactCredentials({ message })).toEqual({ message: shown });
	});

	it('redacts a known value whole, also when another one begins it', () => {
		expect(
			redactCredentials(String.raw`{\"password\":\"hunter2\"}`, 'hunter2'),
		).toBe(String.raw`{\"password\":\"[redacted]\"}`);
		expect(redactCredentials('not open sesame', ['open', 'open sesame'])).toBe(
			'not [redacted]',
		);
	});

	it('redacts in-place on ApiError without replacing the instance', () => {
		const error = apiError(
			401,
			'Invalid key secret_abc',
			undefined,
			{ message: 'Key secret_abc is unauthorized' },
			{ token: 'secret_abc' },
		);

		const returned = redactApiErrorInPlace(error, 'secret_abc');
		expect(returned).toBe(error);
		expect(error.message).toBe('Invalid key [redacted]');
		expect(error.body).toEqual({ message: 'Key [redacted] is unauthorized' });
		expect(error.request.body).toBeUndefined();
	});

	it('redacts proxyServerPassword and sensitive fields from error.message when echoed in transport errors', () => {
		const error = apiError(
			422,
			'Validation failed for {"proxyServerPassword":"super_secret_proxy_pass","url":"https://example.com"}',
			undefined,
			{ error: 'Unprocessable Entity' },
			{ proxyServerPassword: 'super_secret_proxy_pass' },
		);

		redactApiErrorInPlace(error, 'some_api_key');
		expect(error.message).not.toContain('super_secret_proxy_pass');
		expect(error.message).toContain('[redacted]');
		expect(error.request.body).toBeUndefined();
	});
});

describe('real-transport rate-limiting with Retry-After', () => {
	const originalFetch = global.fetch;

	afterEach(() => {
		global.fetch = originalFetch;
	});

	it('parses Retry-After from 429 response using real transport', async () => {
		// Use real request function from corsair/http
		// `unknown` because requireActual returns untyped module exports.
		const actualHttp = jest.requireActual('corsair/http') as {
			request: typeof request;
		};

		global.fetch = jest.fn().mockResolvedValue({
			ok: false,
			status: 429,
			statusText: 'Too Many Requests',
			headers: new Headers({
				'Content-Type': 'application/json',
				'Retry-After': '4',
			}),
			json: async () => ({ error: 'rate limited' }),
			text: async () => JSON.stringify({ error: 'rate limited' }),
		});

		// `unknown` because a rejected promise value has no static type in TypeScript.
		const caughtError = await actualHttp
			.request(
				{
					BASE: 'https://api.hyperbrowser.ai',
					VERSION: '1.0.0',
					WITH_CREDENTIALS: false,
					CREDENTIALS: 'omit',
					HEADERS: {},
				},
				{
					method: 'GET',
					url: '/api/sessions',
				},
				{
					rateLimitConfig: RATE_LIMIT_CONFIG,
				},
			)
			.catch((err: unknown) => err);

		expect(caughtError).toBeInstanceOf(ApiError);
		const err = caughtError as ApiError;
		expect(err.status).toBe(429);
		expect(err.retryAfter).toBe(4000);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(err)).toBe(true);
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler(err)).resolves.toEqual({
			maxRetries: 2,
			headersRetryAfterMs: 4000,
			retryStrategy: 'exponential_backoff',
		});
	});
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
const outside = (text: string, times: number): string =>
	times ? outside(JSON.parse(`"${text}"`), times - 1) : text;
const hide = (text: string, known: string[] = []) =>
	String(redactCredentials(text, known));
const PASSWORDS = [
	'open sesame',
	'prefix,SecretTail9',
	'a"SECRETTAIL',
	"a'SECRETTAIL",
	'ends\\',
	'',
	'[redacted]',
];

describe.each([0, 1, 2])('JSON escaped %i times', (times) => {
	it.each(PASSWORDS)(
		'hides all of the password %j and nothing else',
		(password) => {
			const record = { user: 'bob', password, id: 1 };
			const shown = hide(inside(JSON.stringify(record), times));
			expect(JSON.parse(outside(shown, times))).toEqual({
				...record,
				password: '[redacted]',
			});
			expect(hide(shown)).toBe(shown);
		},
	);

	it.each(PASSWORDS)(
		'hides the known password %j beside a known part of its name',
		(password) => {
			const text = inside(
				JSON.stringify({ user: 'bob', password, id: 1 }),
				times,
			);
			const shown = hide(text, ['word', password]);
			expect(JSON.parse(outside(shown, times))).toEqual({
				user: 'bob',
				'pass[redacted]': '[redacted]',
				id: 1,
			});
			expect(hide(shown, ['word', password])).toBe(shown);
		},
	);
});

describe.each([0, 1])(
	'a known part of a name in JSON escaped %i times',
	(times) => {
		it.each(['word', 'password', 'Bear'])(
			'leaves no other secret: %s',
			(known) => {
				const text = `{"log":"password=hunter2 authorization: Bearer hunter3", "token":"hunter4"}`;
				const shown = hide(inside(text, times), [known]);
				expect(shown).not.toContain('hunter');
				expect(hide(shown, [known])).toBe(shown);
			},
		);
	},
);

it.each([
	['one, 12 times', Array<string>(12).fill('e')],
	['one, 200 times', Array<string>(200).fill('e')],
	['all its letters', [...'[redacted]']],
])(
	'keeps the marker whole when known secrets are in it: %s',
	(_name, known) => {
		const line = 'password=foo red token: foo ';
		for (const text of ['password=foo', line, line.repeat(5000)]) {
			const before = process.cpuUsage();
			const shown = hide(text, known);
			expect(process.cpuUsage(before).user).toBeLessThan(2_000_000);
			expect(shown.length).toBeLessThanOrEqual(
				text.length * '[redacted]'.length,
			);
			expect(shown.replaceAll('[redacted]', '')).not.toMatch(/foo|[[\]]/);
			expect(hide(shown, known)).toBe(shown);
		}
	},
);

it('hides known secrets that overlap, and very long ones', () => {
	expect(hide('no 12345678 here', ['123456', '345678'])).toBe(
		'no [redacted] here',
	);
	const long = 'a "long" one\n'.repeat(5000);
	expect(hide(`no ${long} here`, [long])).toBe('no [redacted] here');
	expect(hide(JSON.stringify({ note: long }), [long])).toBe(
		'{"note":"[redacted]"}',
	);
});
