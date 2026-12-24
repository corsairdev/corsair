import type { ApiError } from '../async-core/ApiError';
import { cleanReason, providerReason } from '../async-core/error-reason';
import type { OpenAPIConfig } from '../async-core/OpenAPI';
import { DEFAULT_RATE_LIMIT_CONFIG } from '../async-core/rate-limit';
import { request } from '../async-core/request';
import { bindEndpointsRecursively } from '../core/endpoints/bind';

// A failed call's ApiError message carries the provider's own reason after
// the status word, so an agent reading "Bad Request" learns why. The body,
// status and rate-limit fields on the error stay exactly as before.

const config: OpenAPIConfig = {
	BASE: 'https://api.example.com',
	VERSION: '1',
	WITH_CREDENTIALS: false,
	CREDENTIALS: 'omit',
};

function respondWith(
	status: number,
	body: unknown,
	statusText: string,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response(
				body === undefined
					? null
					: typeof body === 'string'
						? body
						: JSON.stringify(body),
				{ status, statusText, headers: { 'content-type': contentType } },
			),
		);
}

async function failure(errors?: Record<number, string>): Promise<ApiError> {
	try {
		await request(
			config,
			{ method: 'POST', url: '/orders', ...(errors ? { errors } : {}) },
			{ rateLimitConfig: { ...DEFAULT_RATE_LIMIT_CONFIG, maxRetries: 0 } },
		);
	} catch (error) {
		return error as ApiError;
	}
	throw new Error('expected the request to fail');
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('ApiError message carries the provider reason', () => {
	it('Kalshi nested error: message and code', async () => {
		const body = {
			error: {
				code: 'insufficient_balance',
				message: 'insufficient balance',
				details: 'order cost exceeds available balance',
			},
		};
		respondWith(400, body, 'Bad Request');

		const error = await failure();

		expect(error.message).toBe(
			'Bad Request: insufficient balance (insufficient_balance)',
		);
		expect(error.status).toBe(400);
		expect(error.statusText).toBe('Bad Request');
		expect(error.body).toEqual(body);
	});

	it('Kalshi flat body: message and code', async () => {
		respondWith(
			400,
			{
				code: 'invalid_parameters',
				message: 'count must be positive',
				details: 'count=0',
			},
			'Bad Request',
		);

		expect((await failure()).message).toBe(
			'Bad Request: count must be positive (invalid_parameters)',
		);
	});

	it('GitHub 403: message without a code', async () => {
		respondWith(
			403,
			{
				message: 'Resource not accessible by integration',
				documentation_url:
					'https://docs.github.com/rest/issues/issues#create-an-issue',
				status: '403',
			},
			'Forbidden',
		);

		expect((await failure()).message).toBe(
			'Forbidden: Resource not accessible by integration',
		);
	});

	it('PagerDuty: the details listed next to a general message', async () => {
		const body = {
			error: {
				message: 'Arguments Caused Error',
				code: 2001,
				errors: ['Assignee cannot be empty', 'Service is disabled'],
			},
		};
		respondWith(400, body, 'Bad Request');

		const error = await failure();

		expect(error.message).toBe('Bad Request: Arguments Caused Error');
		expect(error.detailedMessage).toBe(
			'Bad Request: Arguments Caused Error; Assignee cannot be empty; Service is disabled',
		);
		expect(error.body).toEqual(body);
	});

	it('Google nested error.message; the numeric code is left out', async () => {
		respondWith(
			403,
			{
				error: {
					code: 403,
					message:
						'Gmail API has not been used in project 130238172610 before or it is disabled.',
					status: 'PERMISSION_DENIED',
				},
			},
			'Forbidden',
		);

		expect((await failure()).message).toBe(
			'Forbidden: Gmail API has not been used in project 130238172610 before or it is disabled.',
		);
	});

	it('OAuth: description with the error code after it', async () => {
		respondWith(
			401,
			{
				error: 'invalid_grant',
				error_description: 'Token has been expired or revoked.',
			},
			'Unauthorized',
		);

		expect((await failure()).message).toBe(
			'Unauthorized: Token has been expired or revoked. (invalid_grant)',
		);
	});

	it('redacts an email address and a key the provider echoed back', async () => {
		respondWith(
			404,
			{
				message:
					'No contact jane.doe@example.com for api_key=sk_live_51HxQabcdefghijklmnop',
			},
			'Not Found',
		);

		const error = await failure();

		expect(error.message).toBe(
			'Not Found: No contact [email] for api_key [redacted]',
		);
		expect(error.message).not.toContain('jane.doe');
		expect(error.message).not.toContain('sk_live');
	});

	it('keeps the bare status word when there is no body', async () => {
		respondWith(503, undefined, 'Service Unavailable');

		expect((await failure()).message).toBe('Service Unavailable');
	});

	it('keeps the bare status word for an empty JSON body', async () => {
		respondWith(403, {}, 'Forbidden');

		expect((await failure()).message).toBe('Forbidden');
	});

	it('does not repeat the status word as its own reason', async () => {
		respondWith(404, { message: 'Not Found' }, 'Not Found');

		expect((await failure()).message).toBe('Not Found');
	});

	it('ignores an HTML error page', async () => {
		respondWith(
			502,
			'<html><body><h1>502 Bad Gateway</h1></body></html>',
			'Bad Gateway',
			'text/html',
		);

		expect((await failure()).message).toBe('Bad Gateway');
	});

	it('uses a short plain-text body', async () => {
		respondWith(401, 'Invalid API key\n', 'Unauthorized', 'text/plain');

		expect((await failure()).message).toBe('Unauthorized: Invalid API key');
	});

	it('uses the message a plugin set for a status, as written', async () => {
		respondWith(404, { message: 'no such thing' }, 'Not Found');

		expect((await failure({ 404: 'Board not found' })).message).toBe(
			'Board not found',
		);
	});

	it('cuts a long reason to one line of at most 300 characters', async () => {
		respondWith(400, { message: `first line\n${'x '.repeat(400)}` }, '');

		const message = (await failure()).message;

		expect(message.startsWith('Bad Request: first line x x')).toBe(true);
		expect(message).not.toContain('\n');
		expect(message.length).toBeLessThanOrEqual('Bad Request: '.length + 300);
		expect(message.endsWith('…')).toBe(true);
	});

	it('an unmapped status keeps the reason alone, as before', async () => {
		respondWith(422, { message: 'title is required' }, 'Unprocessable Entity');

		expect((await failure()).message).toBe('title is required');
	});

	it('an unmapped status without a reason no longer copies the body', async () => {
		respondWith(
			409,
			{ conflict: { email: 'jane.doe@example.com' } },
			'Conflict',
		);

		const error = await failure();

		expect(error.message).toBe(
			'Generic Error: status: 409; status text: Conflict',
		);
		expect(error.body).toEqual({ conflict: { email: 'jane.doe@example.com' } });
	});

	it('keeps retryAfter on a 429 and adds the reason', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ error: { message: 'Slow down' } }), {
				status: 429,
				statusText: 'Too Many Requests',
				headers: { 'content-type': 'application/json', 'retry-after': '7' },
			}),
		);

		const error = await failure();

		expect(error.message).toBe('Too Many Requests: Slow down');
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(7000);
		expect(error.isRateLimitError()).toBe(true);
	});
});

describe("the call's own credentials are cut from the reason", () => {
	it.each([
		[
			'a bearer token',
			{ TOKEN: 'tok-live-short' },
			{},
			'Bearer tok-live-short was revoked',
		],
		[
			'an X-API-Key header',
			{ HEADERS: { 'X-API-Key': 'k3y-value' } },
			{},
			'key k3y-value is not active',
		],
		[
			'a key in the query string',
			{},
			{ query: { api_key: 'qs-secret' } },
			'qs-secret is not a valid key',
		],
		[
			'a Basic password',
			{ USERNAME: 'acct', PASSWORD: 'pw-secret' },
			{},
			'password pw-secret expired',
		],
		[
			'a short Basic password, cut where it stands alone',
			{ USERNAME: 'acct', PASSWORD: 'h7q' },
			{},
			'Credential h7q was rejected',
		],
		[
			'a cookie value',
			{ HEADERS: { Cookie: 'sid=opaque-sid-value; theme=dark' } },
			{},
			'Session opaque-sid-value expired',
		],
		[
			'a key written into the path',
			{},
			{ url: '/me?api_key=path-key-value' },
			'path-key-value is not a valid key',
		],
		[
			'every value of a repeated query key',
			{},
			{ query: { api_key: ['first-key-one', 'second-key-two'] } },
			'second-key-two is not a valid key',
		],
	])('%s', async (_name, configExtra, optionsExtra, said) => {
		respondWith(401, { message: said }, 'Unauthorized');
		let caught: ApiError | undefined;
		try {
			await request(
				{ ...config, ...configExtra },
				{ method: 'GET', url: '/me', ...optionsExtra },
				{ rateLimitConfig: { ...DEFAULT_RATE_LIMIT_CONFIG, maxRetries: 0 } },
			);
		} catch (error) {
			caught = error as ApiError;
		}

		expect(caught?.message.startsWith('Unauthorized: ')).toBe(true);
		expect(caught?.message).toContain('[redacted]');
		for (const secret of [
			'tok-live-short',
			'k3y-value',
			'qs-secret',
			'pw-secret',
			'h7q',
			'opaque-sid-value',
			'path-key-value',
			'second-key-two',
		]) {
			expect(caught?.message).not.toContain(secret);
		}
	});
});

describe('redaction cost', () => {
	it('stays linear on a long run of short words with no digit', () => {
		const started = Date.now();
		const reason = providerReason({ message: 'a-'.repeat(200_000) });
		expect(Date.now() - started).toBeLessThan(1000);
		expect(reason?.length).toBeLessThanOrEqual(300);
	});

	it('cuts a known credential that crosses the scan limit, whole', () => {
		const cookie = 'q'.repeat(80);
		const reason = cleanReason(`Rejected${' '.repeat(3940)}${cookie}`, 5000, [
			cookie,
		]);
		expect(reason).not.toContain('qqqq');
		expect(reason).toContain('[redacted]');
	});

	it('still redacts a long key-like run', () => {
		expect(providerReason({ message: `key ${'Ab1'.repeat(12)} is bad` })).toBe(
			'key [redacted] is bad',
		);
	});
});

describe('providerReason', () => {
	it.each([
		[{ error: { message: 'm', code: 'c_1' } }, 'm (c_1)'],
		[
			{ message: ['name is required', 'email is invalid'] },
			'name is required; email is invalid',
		],
		[
			{
				error: {
					status: 400,
					code: 'SUBSCRIPTION_TOKEN_INVALID',
					detail: 'The token is invalid',
				},
			},
			'The token is invalid (SUBSCRIPTION_TOKEN_INVALID)',
		],
		[{ title: 'Invalid request', type: 'about:blank' }, 'Invalid request'],
		[
			{
				error: { message: 'Bad input', code: 'bad_input', errors: ['a', 'b'] },
			},
			'Bad input; a; b (bad_input)',
		],
		[
			{ error: { message: 'No user', errors: ['jo@example.com not found'] } },
			'No user; [email] not found',
		],
		[{ error: { message: 'Not Found', errors: ['Not Found'] } }, 'Not Found'],
		[
			{
				error: { message: 'Invalid API key', errors: ['token: opaque-value'] },
			},
			'Invalid API key; token [redacted]',
		],
		[
			{ error: { message: 'Invalid API key', errors: ['Expired in May'] } },
			'Invalid API key; Expired in May',
		],
		[{ error: { message: 'Not Found', errors: [] } }, 'Not Found'],
		// GitHub: a field with a code, or the entry's own message.
		[
			{
				message: 'Validation Failed',
				errors: [{ resource: 'Issue', field: 'title', code: 'missing_field' }],
			},
			'Validation Failed; title missing_field',
		],
		[
			{
				message: 'Validation Failed',
				errors: [
					{
						resource: 'PullRequest',
						code: 'custom',
						message: 'A pull request already exists for acme:fix.',
					},
				],
			},
			'Validation Failed; A pull request already exists for acme:fix.',
		],
		[
			{ message: 'Validation error', errors: ['name is required'] },
			'Validation error; name is required',
		],
		[
			{
				message: 'Validation failed',
				errors: ['Name missing', { reason: 'x' }, ' Name missing '],
			},
			'Validation failed; Name missing',
		],
		// Google repeats its message in the list.
		[
			{
				error: {
					message: 'Invalid value',
					errors: [{ message: 'Invalid value', reason: 'invalid' }],
				},
			},
			'Invalid value',
		],
		[
			{ message: 'Rejected token:', errors: ['opaque-value'] },
			'Rejected token:',
		],
		[
			{ message: 'Refused', errors: ['password:', 'opaque-value'] },
			'Refused; password:',
		],
		// Fields with their errors are not a list: only the message is read.
		[
			{
				message: 'The given data was invalid.',
				errors: { email: ['The email field is required.'] },
			},
			'The given data was invalid.',
		],
		[
			{ message: 'Bad input', code: 'bad_input', errors: ['bad_input'] },
			'Bad input; bad_input',
		],
		[
			{ error: { message: 'Not Found', errors: ['Not Found', 'Not Found'] } },
			'Not Found',
		],
		[
			{ error: { message: 'Bad input', errors: ['Bad input', 'a', 'a', 'b'] } },
			'Bad input; a; b',
		],
		[
			{ error: { message: 'Quota', errors: [{ reason: 'dailyLimit' }] } },
			'Quota',
		],
		[
			{ errors: [{ message: 'Field x missing', code: 'missing_field' }] },
			'Field x missing (missing_field)',
		],
		[{ error: 'not_found' }, 'not_found'],
		[
			{ message: 'Card was declined', code: 'card_declined' },
			'Card was declined (card_declined)',
		],
		[
			{
				message: 'insufficient_balance happened',
				code: 'insufficient_balance',
			},
			'insufficient_balance happened',
		],
		[
			{
				errors: {
					title: ['is too long'],
					body: ["can't be blank", 'is invalid'],
				},
			},
			"title is too long; body can't be blank, is invalid",
		],
		[
			{ errors: ['Name is required', 'Email is invalid'] },
			'Name is required; Email is invalid',
		],
		[
			{
				message:
					'Media ingestion failed for https://cdn.example.com/a.png?sig=s3cr3t&exp=1',
			},
			'Media ingestion failed for https://cdn.example.com/a.png?[redacted]',
		],
		[{ data: [] }, undefined],
		[null, undefined],
		['', undefined],
	])('%j -> %j', (body, expected) => {
		expect(providerReason(body, [], true)).toBe(expected);
	});

	it('adds only entries that fit whole, so no key is cut in two', () => {
		const key = 'Ab1'.repeat(12);
		expect(
			providerReason({ message: 'y'.repeat(280), errors: [key] }, [], true),
		).toBe('y'.repeat(280));
		expect(
			providerReason(
				{ message: 'Refused', errors: ['x'.repeat(400), 'b'] },
				[],
				true,
			),
		).toBe('Refused; b');
		// The message grows when its secrets are replaced, past what is scanned.
		const known = `token: ***REDACTED***${'abcdef'.repeat(397)}`;
		expect(
			providerReason({ message: known, errors: [key] }, ['abcdef'], true),
		).not.toContain('Ab1');
		// The most a short secret can grow a reason that takes details.
		const dense = 'a '.repeat(130);
		const grown = providerReason(
			{ message: dense, errors: [key] },
			['a'],
			true,
		);
		expect(grown).not.toContain('Ab1');
	});

	it('reads at most 20 entries', () => {
		const errors = Array.from({ length: 30 }, (_, i) => `e${i}.`);
		const reason = providerReason({ message: 'Bad', errors }, [], true);
		expect(reason).toContain('e19.');
		expect(reason).not.toContain('e20.');
	});

	it('keeps the reason when a field name is huge', () => {
		const errors = { ['x'.repeat(200_000)]: ['bad'] };
		expect(
			providerReason({ message: 'Invalid request', errors }, [], true),
		).toBe('Invalid request');
	});

	it('leaves the details out unless asked', () => {
		const body = { message: 'Validation Failed', errors: ['name is required'] };
		expect(providerReason(body)).toBe('Validation Failed');
	});

	it.each([true, false])(
		'does not bring back a code that is a secret in the message (details: %s)',
		(details) => {
			const body = {
				message: 'Invalid token: opaque_value',
				code: 'opaque_value',
				errors: ['Sign in again'],
			};
			expect(providerReason(body, [], details)).toBe(
				details
					? 'Invalid token [redacted] Sign in again'
					: 'Invalid token [redacted]',
			);
		},
	);

	it('gives handlers no code that the message mentions past the cut', () => {
		const body = {
			message: `${'x '.repeat(160)}connection`,
			code: 'connection',
		};
		expect(providerReason(body)).not.toContain('connection');
	});

	it('keeps the code when the cut takes the entry that named it', () => {
		const body = {
			message: 'abcdef '.repeat(35),
			errors: ['bad_input'],
			code: 'bad_input',
		};
		const reason = providerReason(body, ['abcdef'], true);
		expect(reason?.endsWith('… (bad_input)')).toBe(true);
		expect(reason?.length).toBeLessThanOrEqual(300);
	});

	it('keeps a long code whole and cuts the reason', () => {
		const reason = providerReason({
			message: 'y'.repeat(500),
			code: 'quota_exceeded',
		});
		expect(reason?.endsWith('… (quota_exceeded)')).toBe(true);
		expect(reason?.length).toBe(300);
	});
});

describe('the details of a failed call', () => {
	const handled = jest.fn((_message: string) => undefined);

	/** One call of an endpoint that asks the provider, as an agent makes it. */
	async function callEndpoint(maxRetries = 0) {
		const tree: Record<string, unknown> = {};
		bindEndpointsRecursively({
			endpoints: {
				create: () =>
					request(
						config,
						{ method: 'POST', url: '/orders' },
						{
							rateLimitConfig: { ...DEFAULT_RATE_LIMIT_CONFIG, maxRetries: 0 },
						},
					),
			},
			hooks: undefined,
			ctx: {},
			tree,
			pluginId: 'demo',
			errorHandlers: {
				NETWORK_ERROR: {
					match: (error, context) => {
						handled(error.message);
						handled(context.originalError.message);
						return error.message.includes('connection');
					},
					handler: async () => ({ maxRetries }),
				},
				DEFAULT: {
					match: () => true,
					handler: async (error) => {
						// A handler may change its error.
						error.message += '';
						return { maxRetries: 0 };
					},
				},
			},
			currentPath: [],
		});
		const create = tree.create as (args: object) => Promise<unknown>;
		return create({}).then(
			() => {
				throw new Error('expected the call to fail');
			},
			(error: ApiError) => error,
		);
	}

	beforeEach(() => handled.mockClear());

	it('reach the caller, and never the choice of a retry', async () => {
		respondWith(
			400,
			{ message: 'Validation Failed', errors: ['connection is required'] },
			'Bad Request',
		);
		const error = await callEndpoint(1);

		expect(error.message).toBe(
			'Bad Request: Validation Failed; connection is required',
		);
		expect(error.status).toBe(400);
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(handled.mock.calls).toEqual([
			['Bad Request: Validation Failed'],
			['Bad Request: Validation Failed'],
		]);
	});

	it('follow a status without a word of its own', async () => {
		respondWith(422, { message: 'Bad input', errors: ['Invalid name'] }, 'X');
		expect((await callEndpoint()).message).toContain('Bad input; Invalid name');
	});

	it('are absent when the app lists nothing', async () => {
		respondWith(400, { message: 'connection lost' }, 'Bad Request');
		const error = await callEndpoint();
		expect(error.message).toBe('Bad Request: connection lost');
		expect(error.detailedMessage).toBeUndefined();
	});
});
