import { ApiError } from '../async-core/ApiError';
import { cleanReason, providerReason } from '../async-core/error-reason';
import type { OpenAPIConfig } from '../async-core/OpenAPI';
import { DEFAULT_RATE_LIMIT_CONFIG } from '../async-core/rate-limit';
import { request } from '../async-core/request';
import { handleCorsairError } from '../core/errors/handler';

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

		expect(error.message).toBe(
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
		// Laravel: the text already names its field.
		[
			{
				message: 'The given data was invalid.',
				errors: { email: ['The email field is required.'] },
			},
			'The given data was invalid. The email field is required.',
		],
		// ASP.NET problem details.
		[
			{
				title: 'One or more validation errors occurred.',
				status: 400,
				errors: { Name: ['must not be empty'] },
			},
			'One or more validation errors occurred. Name must not be empty',
		],
		[
			{ message: 'Validation error', errors: ['name is required'] },
			'Validation error; name is required',
		],
		// JSON:API, with no message above the list.
		[
			{
				errors: [{ status: '422', title: 'Invalid', detail: 'Name is taken' }],
			},
			'Name is taken',
		],
		// Mongoose keeps an object per field.
		[
			{ message: 'Validation failed', errors: { age: { message: 'too low' } } },
			'Validation failed; age too low',
		],
		// "Invalid" does not name the field `id`.
		[
			{ message: 'Bad request', errors: { id: ['Invalid value'] } },
			'Bad request; id Invalid value',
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
			{
				message: 'Invalid API key:',
				errors: { token: ['token: opaque-value'] },
			},
			'Invalid API key [redacted] token [redacted]',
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
		expect(providerReason(body)).toBe(expected);
	});

	it('redacts a credential with a semicolon in a field error', () => {
		const body = {
			message: 'Invalid request',
			errors: { password: ['abc; def is invalid', 'is old'] },
		};
		expect(providerReason(body, ['abc; def'])).toBe(
			'Invalid request; password [redacted] is invalid, is old',
		);
	});

	it('never cuts a key in two before redacting it', () => {
		const key = 'Ab1'.repeat(12);
		const long = 'x'.repeat(3978);
		expect(providerReason({ message: `token: ${long}`, errors: [key] })).toBe(
			'token [redacted]',
		);
		expect(
			providerReason({ message: 'Refused', errors: [`token: ${long}`, key] }),
		).toBe('Refused; token [redacted]');
	});

	it('leaves the details out when asked', () => {
		const body = { message: 'Validation Failed', errors: ['name is required'] };
		expect(providerReason(body, [], false)).toBe('Validation Failed');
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
		expect(providerReason(body, [], false)).not.toContain('connection');
	});

	it('keeps the code when the only mention of it is cut off', () => {
		const reason = providerReason({
			error: {
				message: 'Bad input',
				code: 'bad_input',
				errors: [`${'x '.repeat(160)}bad_input`],
			},
		});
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

describe('error handlers', () => {
	const handlers = {
		NETWORK_ERROR: {
			match: (error: Error) => error.message.includes('connection'),
			handler: async () => ({ maxRetries: 3 }),
		},
		DEFAULT: {
			match: () => true,
			handler: jest.fn(async (_error: Error) => ({ maxRetries: 0 })),
		},
	};

	it('do not retry because of a word in the details', async () => {
		respondWith(
			400,
			{ message: 'Validation Failed', errors: ['connection is required'] },
			'Bad Request',
		);
		const error = await failure();
		expect(error.message).toBe(
			'Bad Request: Validation Failed; connection is required',
		);

		const strategy = await handleCorsairError(error, 'x', 'y', {}, handlers);

		expect(strategy.maxRetries).toBe(0);
		const seen = handlers.DEFAULT.handler.mock.calls[0]![0] as ApiError;
		expect(seen).toBeInstanceOf(ApiError);
		expect(seen.message).toBe('Bad Request: Validation Failed');
		expect(seen.stack).toContain('Bad Request: Validation Failed');
		expect(seen.stack).not.toContain('connection is required');
		expect(seen.status).toBe(400);
	});

	it.each([400, 418])(
		'do not see a list of objects with no message above it (%i)',
		async (status) => {
			respondWith(status, { errors: [{ detail: 'connection x' }] }, 'Odd');
			const error = await failure();
			expect(error.message).toContain('connection x');

			const strategy = await handleCorsairError(error, 'x', 'y', {}, handlers);

			expect(strategy.maxRetries).toBe(0);
			expect(handlers.DEFAULT.handler.mock.lastCall![0].message).toBe(
				status === 400
					? 'Bad Request'
					: 'Generic Error: status: 418; status text: Odd',
			);
		},
	);

	it.each([
		[{ errors: 'connection lost' }, undefined],
		[
			{ errors: { name: ['invalid', { message: 'connection lost' }] } },
			'name invalid',
		],
		[
			{ errors: { a: 0, b: 0, c: 0, d: 0, e: 0, connection: ['lost'] } },
			undefined,
		],
	])('read what they read before from %j', (body, before) => {
		expect(providerReason(body, [], false)).toBe(before);
	});

	it('see a list of strings, as they always did', async () => {
		respondWith(400, { errors: ['connection lost'] }, 'Bad Request');
		const error = await failure();
		expect(error.shortMessage).toBeUndefined();
		const strategy = await handleCorsairError(error, 'x', 'y', {}, handlers);
		expect(strategy.maxRetries).toBe(3);
	});

	it('still see the words of the message itself', async () => {
		respondWith(400, { message: 'connection lost', errors: ['a'] }, 'Bad');
		const strategy = await handleCorsairError(
			await failure(),
			'x',
			'y',
			{},
			handlers,
		);
		expect(strategy.maxRetries).toBe(3);
	});
});
