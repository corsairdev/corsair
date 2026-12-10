// Deel's documented error bodies and what reaches the caller. Shapes from the spec's error
// schemas (developer.deel.com/api, API version 2026-01-01): `{ request, errors: [{ message, code }] }`
// on most routes, `{ errors: [{ message, error_code }] }` on the webhook routes, `{ error }` on the
// task routes and `{ error: { code, message, details } }` on GET /people 500. Texts from Deel's own
// answers to two no-key calls on 2026-12-09 (PAT_REQUIRED, INVALID_TOKEN) and the rate-limits
// guide's 429 body. Build-only: no Deel account answered the rest.
import { ApiError } from 'corsair/http';
import {
	DEEL_API_BASE,
	DEEL_RATE_LIMIT_CONFIG,
	deelRetryWaitMs,
	withoutRequestData,
} from './client';
import { createDeelOperation } from './endpoints';
import type { DeelContext } from './index';

const KEY = 'deel-test-token-8f2c71';
const CONTRACT = '3kx9m2p';
const PROFILE = '7fb93ed5-f710-5d85-baad-c9b587c6078a';
const REQUEST_ID = 'db59cf30-6c6a-408d-b5d1-27ad5879ef45';

const context = {
	key: KEY,
	authType: 'api_key',
	options: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as DeelContext;

// `unknown` because each case answers its own documented JSON body (or none).
function answer(status: number, body?: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		body === undefined
			? new Response(null, { status })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json' },
				}),
	);
}

afterEach(() => jest.restoreAllMocks());

// `unknown` because the inputs differ per operation.
async function failure(id: string, input: unknown): Promise<ApiError> {
	const error = await createDeelOperation(
		id as Parameters<typeof createDeelOperation>[0],
	)(context, input as never).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("Deel's documented errors", () => {
	it.each([
		[
			'people.list',
			{},
			401,
			{
				request: {
					method: 'GET',
					url: '/people',
					status: 401,
					api_req_id: REQUEST_ID,
					docs: 'no match',
					source: 'rest',
				},
				errors: [
					{ message: 'Unauthorized call: PAT required', code: 'PAT_REQUIRED' },
				],
			},
			'Deel 401: Unauthorized call: PAT required (PAT_REQUIRED)',
		],
		[
			'contracts.list',
			{},
			401,
			{
				request: {
					method: 'GET',
					url: '/rest/contracts',
					status: 401,
					api_req_id: 'a3264b27-f13f-4ec2-a35d-22d1a158db34',
					docs: 'no match',
					source: 'rest',
				},
				errors: [
					{
						message: 'Unauthorized call: Invalid token',
						code: 'INVALID_TOKEN',
					},
				],
			},
			'Deel 401: Unauthorized call: Invalid token (INVALID_TOKEN)',
		],
		[
			'webhooks.create',
			{
				url: 'https://hooks.corsair.dev/events',
				name: 'Contract events to HR system',
				events: ['contract.created'],
				status: 'enabled',
				api_version: 'v2',
			},
			400,
			{
				errors: [
					{
						message: 'events contains an unknown event type',
						error_code: 'invalid_event_type',
					},
				],
			},
			'Deel 400: events contains an unknown event type (invalid_event_type)',
		],
		[
			'people.list',
			{},
			500,
			{
				error: {
					code: 'internal_error',
					message: 'Something went wrong.',
					details: 'upstream timeout',
				},
			},
			'Deel 500: Something went wrong. (internal_error); details: upstream timeout',
		],
		[
			'people.list',
			{},
			429,
			{
				error: 'Rate limit exceeded',
				status: 429,
				message: 'Too many requests. Please wait before retrying.',
			},
			'Deel 429: Too many requests. Please wait before retrying.',
		],
	])(
		'%s keeps the documented code and message (case %#)',
		async (id, input, status, body, message) => {
			answer(status, body);
			const error = await failure(id, input);
			expect(error.status).toBe(status);
			expect(error.message).toBe(message);
			expect(error.body).toEqual(body);
		},
	);

	it('names the field of each entry and keeps the request code once', async () => {
		answer(400, {
			request: {
				method: 'POST',
				url: '/rest/v2/time_offs',
				status: 400,
				api_req_id: REQUEST_ID,
				docs: 'https://developer.deel.com/api',
				source: 'rest',
				code: 'VALIDATION_ERROR',
			},
			errors: [
				{ message: 'must be a valid date', path: 'data.start_date' },
				{
					message: 'must be after start_date',
					path: ['data', 'end_date'],
					code: 'INVALID_RANGE',
				},
			],
		});
		const error = await failure('timeOffs.validate', {
			data: {
				recipient_profile_id: PROFILE,
				start_date: '2026-08-03',
				end_date: '2026-08-14',
			},
		});
		expect(error.message).toBe(
			'Deel 400: data.start_date: must be a valid date; data.end_date: must be after start_date (INVALID_RANGE) (VALIDATION_ERROR)',
		);
	});

	it("reads a task route's plain `{ error }` body", async () => {
		answer(400, { error: 'Amount must be positive' });
		const error = await failure('tasks.create', {
			contract_id: CONTRACT,
			data: {
				amount: '320.00',
				description: 'Landing page copy, 4 variants',
				date_submitted: '2026-04-09',
			},
		});
		expect(error.message).toBe('Deel 400: Amount must be positive');
	});

	it('answers a 404 with no body by its status', async () => {
		answer(404);
		const error = await failure('contracts.get', { contract_id: CONTRACT });
		expect(error.status).toBe(404);
		expect(error.message).toBe('Deel 404: Not Found');
	});

	it('scrubs the values the call sent, never its field names (Y11)', async () => {
		answer(404, {
			errors: [{ message: `Contract ${CONTRACT} not found` }],
			request: { method: 'GET', status: 404 },
		});
		const error = await failure('contracts.get', { contract_id: CONTRACT });
		expect(error.message).toBe('Deel 404: Contract [REDACTED] not found');
		expect(JSON.stringify(error.body)).not.toContain(CONTRACT);
	});
});

describe('rebuilt errors', () => {
	function rebuilt(
		request: ConstructorParameters<typeof ApiError>[0],
		status: number,
		// `unknown` because the error body is free-form provider JSON.
		body: unknown,
	) {
		return withoutRequestData(
			new ApiError(
				request,
				{
					url: `${DEEL_API_BASE}/contracts/${CONTRACT}`,
					ok: false,
					status,
					statusText: 'x',
					body,
				},
				'x',
			),
			KEY,
		);
	}

	it('keeps the fix hint of a `{ code, message, fix }` body', () => {
		const error = rebuilt(
			{ method: 'GET', url: '/contracts/{contract_id}' },
			403,
			{
				code: 'insufficient_scope',
				message: 'The token lacks the contracts:read scope',
				fix: 'Add contracts:read to the token',
				type: 'authorization_error',
			},
		);
		expect(error.message).toBe(
			'Deel 403: The token lacks the contracts:read scope (insufficient_scope); fix: Add contracts:read to the token',
		);
	});

	it('reads a SCIM error by its detail and scimType', () => {
		const error = rebuilt({ method: 'GET', url: '/scim/v2/Users/{id}' }, 409, {
			schemas: ['urn:ietf:params:scim:api:messages:2.0:Error'],
			detail: 'User already exists',
			scimType: 'uniqueness',
			status: '409',
		});
		expect(error.message).toBe('Deel 409: User already exists (uniqueness)');
	});

	it('drops the sent name, the token, emails and the request data', () => {
		const error = rebuilt(
			{
				method: 'PATCH',
				url: '/people/{worker_id}/personal',
				path: { worker_id: PROFILE },
				body: { data: { preferred_name: 'Samantha' } },
			},
			400,
			{
				errors: [
					{
						message: `Samantha (sam@acme.dev) is already used on ${PROFILE} (${KEY})`,
					},
				],
			},
		);
		expect(error.message).toBe(
			'Deel 400: [REDACTED] ([email]) is already used on [REDACTED] ([REDACTED])',
		);
		expect(error.url).toBe(`${DEEL_API_BASE}/people/{worker_id}/personal`);
		expect(error.request.headers).toBeUndefined();
		expect(JSON.stringify(error.request)).not.toContain('Samantha');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('scans a long error body quickly', () => {
		const started = Date.now();
		const error = rebuilt(
			{ method: 'POST', url: '/contracts', body: { title: 'Engineer' } },
			400,
			{ errors: [{ message: `jane@acme.dev is taken ${'a'.repeat(40_000)}` }] },
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		expect(error.message).toContain('[email] is taken');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/people' },
			{
				url: `${DEEL_API_BASE}/people`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(DEEL_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('reads the rate headers a live answer carried', () => {
		expect(DEEL_RATE_LIMIT_CONFIG.headerNames).toEqual({
			retryAfter: 'retry-after',
			resetTime: 'x-ratelimit-reset',
			remaining: 'x-ratelimit-remaining',
			limit: 'x-ratelimit-limit',
		});
	});

	it('waits a Retry-After up to a minute, else 1, 2 and 4 seconds, three times at most', () => {
		expect(deelRetryWaitMs(limited(5_000), 1)).toBe(5_000);
		expect(deelRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(deelRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(deelRetryWaitMs(limited(), 1)).toBe(1000);
		expect(deelRetryWaitMs(limited(), 2)).toBe(2000);
		expect(deelRetryWaitMs(limited(), 3)).toBe(4000);
		expect(deelRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/contracts/{contract_id}' },
			{
				url: `${DEEL_API_BASE}/contracts/{contract_id}`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(deelRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
