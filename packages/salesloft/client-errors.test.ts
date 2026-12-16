// Salesloft error bodies (developers.salesloft.com/docs/platform/api-basics/request-response-format):
// "HTTP status code 403, 404 will always include a singular error message" (`error`), and "HTTP
// status code 422 will always include an errors object consisting of key/value pairs in the format
// field/errors[]". The token endpoint answers OAuth 2's `{error, error_description}`.
import { ApiError } from 'corsair/http';
import {
	SALESLOFT_API_BASE,
	SALESLOFT_RATE_LIMIT_CONFIG,
	salesloftRetryAfter,
	salesloftRetryWaitMs,
	withoutRequestData,
} from './client';
import { salesloftPlainValues } from './endpoints/openapi-schema';

const KEY = 'salesloft-test-key-5d81c0';

function failed(
	status: number,
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
	retryAfter?: number,
) {
	return new ApiError(
		request,
		{
			url: `${SALESLOFT_API_BASE}${request.url}`,
			ok: false,
			status,
			statusText: '',
			body,
		},
		'',
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

describe('rebuilt errors keep the documented reason (Y10)', () => {
	it('reads every field of a 422 errors map word for word', () => {
		// The example of api-basics/request-response-format.
		const error = withoutRequestData(
			failed(
				422,
				{ method: 'POST', url: '/people', body: { last_name: 'Johnson' } },
				{
					errors: {
						email_address: ['is already taken'],
						first_name: ['is required'],
					},
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			'Salesloft 422: email_address: is already taken; first_name: is required',
		);
		expect(error.status).toBe(422);
	});

	it('reads the singular error message, as api.salesloft.com answers a call without a key', () => {
		// The bodies api.salesloft.com/v2 answered on 2026-12-10 to GET /me with no Authorization
		// header and to GET /people/1 with a made-up token (no account used).
		const missing = withoutRequestData(
			failed(
				401,
				{ method: 'GET', url: '/me' },
				{
					error:
						'No Bearer Token attached to request, please see documentation at developers.salesloft.com',
				},
			),
			KEY,
		);
		expect(missing.message).toBe(
			'Salesloft 401: No Bearer Token attached to request, please see documentation at developers.salesloft.com',
		);
		const invalid = withoutRequestData(
			failed(
				401,
				{ method: 'GET', url: '/people/1' },
				{ error: 'Invalid Bearer token' },
			),
			KEY,
		);
		expect(invalid.message).toBe('Salesloft 401: Invalid Bearer token');
	});

	it('reads error_description beside an OAuth 2 error code (Y30)', () => {
		// The Troubleshooting example of api-basics/oauth-authentication.
		const error = withoutRequestData(
			failed(
				400,
				{ method: 'POST', url: '/oauth/token' },
				{
					error: 'invalid_grant',
					error_description:
						'The provided authorization grant is invalid, expired, revoked, does not match the redirection URI used in the authorization request',
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			'Salesloft 400: invalid_grant: The provided authorization grant is invalid, expired, revoked, does not match the redirection URI used in the authorization request',
		);
	});
});

describe('scrubbing (X64, Y11, Y49)', () => {
	it('scrubs the values the call sent but never the field names', () => {
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'PUT',
					url: '/people/1',
					body: { first_name: 'Sally', title: 'Head of Sales' },
				},
				{ errors: { title: ["'Head of Sales' is too long for Sally"] } },
			),
			KEY,
		);
		expect(error.message).toBe(
			"Salesloft 422: title: '[REDACTED]' is too long for [REDACTED]",
		);
	});

	it('keeps an enum value the reason quotes, scrubbing the email sent (Y49)', () => {
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'POST',
					url: '/person_upserts',
					body: {
						upsert_key: 'email_address',
						email_address: 'pat.johnson@acme.example',
					},
				},
				{
					errors: {
						email_address: ['pat.johnson@acme.example is already taken'],
						upsert_key: ['email_address matched more than one person'],
					},
				},
			),
			KEY,
			SALESLOFT_API_BASE,
			salesloftPlainValues('people.upsert'),
		);
		expect(error.message).toBe(
			'Salesloft 422: email_address: [email] is already taken; upsert_key: email_address matched more than one person',
		);
	});

	it('drops emails and phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				422,
				{ method: 'POST', url: '/people', body: { first_name: 'Pat' } },
				{
					errors: {
						email_address: [
							'is already taken by sally.smith@acme.example (+1 415-555-0142)',
						],
					},
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			'Salesloft 422: email_address: is already taken by [email] ([phone])',
		);
	});

	it('never keeps the key, the sent body or the query', () => {
		const error = withoutRequestData(
			failed(
				401,
				{
					method: 'GET',
					url: '/people',
					headers: { Authorization: `Bearer ${KEY}` },
					query: { 'email_addresses[]': ['pat.johnson@acme.example'] },
				},
				{ error: 'Invalid Bearer token' },
			),
			KEY,
		);
		expect(error.message).toBe('Salesloft 401: Invalid Bearer token');
		expect(JSON.stringify(error)).not.toContain(KEY);
		expect(JSON.stringify(error)).not.toContain('pat.johnson');
		expect(error.request.headers).toBeUndefined();
		expect(error.request.query).toEqual({ 'email_addresses[]': '[REDACTED]' });
	});
});

describe('429 retries (Y14: a per-minute window)', () => {
	// Salesloft documents no 429 body; the wait reads only Retry-After.
	const limited = (retryAfter?: number) =>
		failed(429, { method: 'GET', url: '/people' }, {}, retryAfter);

	it('sends each request once through core', () => {
		expect(SALESLOFT_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
		expect(SALESLOFT_RATE_LIMIT_CONFIG.headerNames).toEqual({
			retryAfter: 'retry-after',
			remaining: 'x-ratelimit-remaining-minute',
		});
	});

	it('waits a Retry-After of a minute or less, three times at most', () => {
		expect(salesloftRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(salesloftRetryWaitMs(limited(60_000), 3)).toBe(60_000);
		expect(salesloftRetryWaitMs(limited(12_000), 4)).toBeUndefined();
	});

	it('backs off 1, 2 and 4 seconds when the 429 names no wait', () => {
		expect(
			[1, 2, 3, 4].map((attempt) => salesloftRetryWaitMs(limited(), attempt)),
		).toEqual([1000, 2000, 4000, undefined]);
	});

	it('fails at once when the wait is more than a minute', () => {
		expect(salesloftRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(salesloftRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('stops once the waits of one call would pass a minute in all (Y64)', () => {
		expect(salesloftRetryWaitMs(limited(20_000), 2, 40_000)).toBe(20_000);
		expect(salesloftRetryWaitMs(limited(25_000), 3, 50_000)).toBeUndefined();
		expect(salesloftRetryWaitMs(limited(), 3, 57_000)).toBeUndefined();
	});

	it('reads digits that are an epoch time as that time (Y72)', () => {
		const now = Date.parse('2026-12-10T10:00:00Z');
		// Core read `Retry-After: 1765360830` as that many seconds.
		const epoch = Date.parse('2026-12-10T10:00:30Z');
		expect(salesloftRetryAfter(epoch, now)).toBe(30_000);
		expect(salesloftRetryAfter(Date.parse('2026-12-10T09:59:00Z'), now)).toBe(
			0,
		);
		expect(salesloftRetryAfter(12_000, now)).toBe(12_000);
		expect(salesloftRetryAfter(undefined, now)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = failed(404, { method: 'GET', url: '/people/1' }, {});
		expect(salesloftRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});

describe('what the rebuilt error keeps of the request', () => {
	it("keeps a custom field's label out of the query keys, and the operators in", () => {
		const error = withoutRequestData(
			failed(
				400,
				{
					method: 'GET',
					url: '/accounts',
					query: {
						'custom_fields[Acme renewal owner]': 'Pat',
						'updated_at[gt]': '2026-01-01T00:00:00Z',
						'ids[]': ['1', '2'],
						'tag_id[_not_in][]': ['123'],
					},
				},
				{ error: 'Invalid filter' },
			),
			KEY,
		);
		expect(error.request.query).toEqual({
			'custom_fields[REDACTED]': '[REDACTED]',
			'updated_at[gt]': '[REDACTED]',
			'ids[]': '[REDACTED]',
			'tag_id[_not_in][]': '[REDACTED]',
		});
		expect(JSON.stringify(error)).not.toContain('Acme renewal owner');
	});

	it('scrubs an echoed webhook secret anywhere, however short, and keeps the reason', () => {
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'POST',
					url: '/webhook_subscriptions',
					body: {
						callback_url:
							'https://mycompany.com/api/person_called_handler?tenantId=acme',
						event_type: 'person_created',
						callback_token: 'wh5',
					},
				},
				{ errors: { callback_token: ['wh5_x is not a valid token'] } },
			),
			KEY,
		);
		expect(error.message).not.toContain('wh5');
		expect(error.message).toContain('is not a valid token');
	});
});
