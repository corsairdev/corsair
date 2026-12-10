// Outreach error bodies are JSON:API `errors` lists: `{id, title, detail, source: {pointer}}`
// (developers.outreach.io/api/making-requests, Error Responses; api/getting-started).
import { ApiError } from 'corsair/http';
import {
	OUTREACH_API_BASE,
	OUTREACH_RATE_LIMIT_CONFIG,
	outreachRetryWaitMs,
	withoutRequestData,
} from './client';
import { outreachPlainValues } from './endpoints/openapi-schema';

const KEY = 'outreach-test-token-5d81c0';

function failed(
	status: number,
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
	retryAfter?: number,
) {
	return new ApiError(
		request,
		{
			url: `${OUTREACH_API_BASE}${request.url}`,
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
	it('reads the id, pointer and detail of a 422 validation error word for word', () => {
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'POST',
					url: '/accounts',
					body: { data: { type: 'account' } },
				},
				{
					errors: [
						{
							id: 'validationError',
							title: 'Validation Error',
							detail: "Name can't be blank.",
							source: { pointer: '/data/attributes/name' },
						},
					],
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			"Outreach 422: validationError: /data/attributes/name: Name can't be blank.",
		);
		expect(error.status).toBe(422);
	});

	it('reads `details`, the key the 415 example uses', () => {
		const error = withoutRequestData(
			failed(
				415,
				{ method: 'GET', url: '/prospects' },
				{
					errors: [
						{
							id: 'unsupportedMediaType',
							title: 'Unsupported Media Type',
							details:
								"Expected Content-Type header to be 'application/vnd.api+json'.",
						},
					],
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			"Outreach 415: unsupportedMediaType: Expected Content-Type header to be 'application/vnd.api+json'.",
		);
	});
	it('reads `description` beside `error`, as Outreach answers a call without a token', () => {
		// The body api.outreach.io/api/v2 answered with 401 to a GET without an Authorization
		// header (checked 2026-12-10 with no key); the guides document none for it.
		const error = withoutRequestData(
			failed(
				401,
				{ method: 'GET', url: '/types' },
				{
					error: 'No Authorization header.',
					description:
						'You must provide an Authorization header with a valid access token.',
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			'Outreach 401: No Authorization header. You must provide an Authorization header with a valid access token.',
		);
	});

	it('reads error_description beside an OAuth 2 error code (Y30)', () => {
		// The OAuth 2 error shape (RFC 6749 section 5.2) the token endpoint at
		// api.outreach.io/oauth/token answers in; Outreach documents no API body for it.
		const error = withoutRequestData(
			failed(
				401,
				{ method: 'GET', url: '/prospects' },
				{
					error: 'invalid_token',
					error_description: 'The access token is invalid',
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			'Outreach 401: invalid_token: The access token is invalid',
		);
	});
});

describe('scrubbing (X64, Y11)', () => {
	it('scrubs the values the call sent but never its input keys', () => {
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'GET',
					url: '/prospects',
					query: { 'filter[firstName]': 'Sally', 'filter[title]': 'CEO' },
				},
				{
					errors: [
						{
							id: 'validationError',
							title: 'Validation Error',
							detail: "firstName 'Sally' and title 'CEO' cannot be combined.",
							source: { pointer: '/data/attributes/firstName' },
						},
					],
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			"Outreach 422: validationError: /data/attributes/firstName: firstName '[REDACTED]' and title '[REDACTED]' cannot be combined.",
		);
	});

	it('keeps a sort field and enum value the reason quotes, scrubbing the name sent (Y49)', () => {
		const error = withoutRequestData(
			failed(
				400,
				{
					method: 'GET',
					url: '/prospects',
					query: { sort: '-updatedAt', 'filter[firstName]': 'Sally' },
				},
				{
					errors: [
						{
							id: 'invalidSort',
							title: 'Invalid sort',
							detail:
								"Sort '-updatedAt' cannot be used with firstName 'Sally'.",
						},
					],
				},
			),
			KEY,
			OUTREACH_API_BASE,
			outreachPlainValues('prospects.list'),
		);
		expect(error.message).toBe(
			"Outreach 400: invalidSort: Sort '-updatedAt' cannot be used with firstName '[REDACTED]'.",
		);
	});

	it('scrubs a sent secret even when it equals a schema word', () => {
		// `payloadVersion` is a field name of webhooks.create, and here also the secret.
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'POST',
					url: '/webhooks',
					body: {
						data: {
							type: 'webhook',
							attributes: {
								url: 'https://hooks.corsair.dev/outreach',
								secret: 'payloadVersion',
							},
						},
					},
				},
				{
					errors: [
						{
							id: 'validationError',
							detail: "Secret 'payloadVersion' is too weak.",
						},
					],
				},
			),
			KEY,
			OUTREACH_API_BASE,
			outreachPlainValues('webhooks.create'),
		);
		expect(outreachPlainValues('webhooks.create').has('payloadVersion')).toBe(
			true,
		);
		expect(error.message).toBe(
			"Outreach 422: validationError: Secret '[REDACTED]' is too weak.",
		);
	});

	it('drops emails and phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				422,
				{
					method: 'POST',
					url: '/prospects',
					body: { data: { type: 'prospect' } },
				},
				{
					errors: [
						{
							id: 'validationError',
							title: 'Validation Error',
							detail:
								'Duplicate of sally.smith@acme.example (+1 415-555-0142).',
						},
					],
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			'Outreach 422: validationError: Duplicate of [email] ([phone]).',
		);
	});

	it('never keeps the token, the sent body or the query', () => {
		const error = withoutRequestData(
			failed(
				403,
				{
					method: 'GET',
					url: '/prospects',
					headers: { Authorization: `Bearer ${KEY}` },
					query: { 'filter[firstName]': 'Sally' },
				},
				{
					errors: [
						{
							id: 'unauthorizedOauthScope',
							title: 'Unauthorized OAuth Scope',
							detail:
								"Your authorization does not include the required scope 'prospects.read'.",
						},
					],
				},
			),
			KEY,
		);
		expect(error.message).toBe(
			"Outreach 403: unauthorizedOauthScope: Your authorization does not include the required scope 'prospects.read'.",
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
		expect(error.request.headers).toBeUndefined();
		expect(error.request.query).toEqual({ 'filter[firstName]': '[REDACTED]' });
	});
});

describe('429 retries (Y14: hourly and daily windows)', () => {
	const rateLimited = {
		errors: [
			{
				id: 'rateLimitExceeded',
				title: 'Rate Limit Exceeded',
				detail:
					'You have exceeded your permitted rate limit of 10,000; please try again at 2017-01-01T00:00:00.',
			},
		],
	};
	const limited = (retryAfter?: number, body: unknown = rateLimited) =>
		failed(429, { method: 'GET', url: '/prospects' }, body, retryAfter);

	afterEach(() => jest.useRealTimers());

	it('sends each request once through core', () => {
		expect(OUTREACH_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a Retry-After of a minute or less, three times at most', () => {
		expect(outreachRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(outreachRetryWaitMs(limited(60_000), 3)).toBe(60_000);
		expect(outreachRetryWaitMs(limited(12_000), 4)).toBeUndefined();
	});

	it('waits until the "try again at" time when it is within a minute', () => {
		jest.useFakeTimers({ now: Date.parse('2016-12-31T23:59:30Z') });
		expect(outreachRetryWaitMs(limited(), 1)).toBe(30_000);
	});

	it('fails at once when the reset is more than a minute away', () => {
		jest.useFakeTimers({ now: Date.parse('2016-12-31T23:00:00Z') });
		expect(outreachRetryWaitMs(limited(), 1)).toBeUndefined();
		expect(outreachRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(outreachRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('stops when the waits of one call would pass a minute in all (Y64)', () => {
		expect(outreachRetryWaitMs(limited(20_000), 2, 40_000)).toBe(20_000);
		expect(outreachRetryWaitMs(limited(25_000), 3, 40_000)).toBeUndefined();
	});

	it('fails at once when the 429 names no reset', () => {
		expect(
			outreachRetryWaitMs(limited(undefined, { errors: [] }), 1),
		).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = failed(
			404,
			{ method: 'GET', url: '/prospects/1' },
			{
				errors: [
					{
						id: 'resourceNotFound',
						title: 'Resource Not Found',
						detail: "Could not find 'prospect' with ID '1'.",
					},
				],
			},
		);
		expect(outreachRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
