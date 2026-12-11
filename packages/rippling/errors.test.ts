// Rippling's documented error bodies and what reaches the caller. Shapes from the troubleshooting
// guide (developer.rippling.com/documentation/rest-api/essentials/troubleshooting): a list of
// messages or `{ loc, msg, type }` entries (400), `{ detail }` (400, 403, 404, 429),
// `{ ok: false, error }` (401), payroll's `{ code, message }`, workflows'
// `{ code, message, field_errors }`, field errors keyed by input name, and the site bundle
// conflict's `{ error, current_bundle_id }`. Texts are the guide's and the reference's own.
// Build-only: no Rippling account answered these.
import { ApiError } from 'corsair/http';
import {
	RIPPLING_API_BASE,
	RIPPLING_RATE_LIMIT_CONFIG,
	ripplingRetryWaitMs,
	withoutRequestData,
} from './client';
import { createRipplingOperation } from './endpoints';
import type { RipplingContext } from './index';

const KEY = 'rippling-test-token-3e8b1f';
const WORKER = '6a1b2c3d4e5f60718293a4b5';
const ENTITY = '674c17a6c3f93afc6971617e';

const context = {
	key: KEY,
	options: { authType: 'api_key' },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as RipplingContext;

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
	const error = await createRipplingOperation(
		id as Parameters<typeof createRipplingOperation>[0],
	)(context, input as never).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("Rippling's documented errors", () => {
	it.each([
		[
			'workers.list',
			{ filter: "status eq 'ACTIVE'" },
			400,
			{ detail: 'Invalid filter expression.' },
			'Rippling 400: Invalid filter expression.',
		],
		[
			'companies.list',
			{},
			401,
			{ ok: false, error: 'Incorrect authentication credentials.' },
			'Rippling 401: Incorrect authentication credentials.',
		],
		[
			'workers.list',
			{},
			403,
			{ detail: 'Insufficient entitlements for the resource' },
			'Rippling 403: Insufficient entitlements for the resource',
		],
		[
			'workers.list',
			{ cursor: 'eyJwYWdlIjoyfQ' },
			404,
			{ detail: 'Invalid cursor' },
			'Rippling 404: Invalid cursor',
		],
		[
			'companyLegalEntities.get',
			{ id: ENTITY },
			403,
			{
				code: 'PERMISSION_DENIED',
				message: 'The token cannot read payroll legal entities.',
			},
			'Rippling 403: The token cannot read payroll legal entities. (PERMISSION_DENIED)',
		],
		[
			'workers.list',
			{},
			429,
			{ detail: 'Request was throttled.' },
			'Rippling 429: Request was throttled.',
		],
	])(
		'%s keeps the documented reason (case %#)',
		async (id, input, status, body, message) => {
			answer(status, body);
			const error = await failure(id, input);
			expect(error.status).toBe(status);
			expect(error.message).toBe(message);
		},
	);

	it('reads a validation list of messages and scrubs the id it quotes', async () => {
		answer(400, [
			`The provided identifier '${WORKER}' is not valid. Please ensure it's a valid ObjectId.`,
		]);
		const error = await failure('workers.get', { id: WORKER });
		expect(error.message).toBe(
			"Rippling 400: The provided identifier '[REDACTED]' is not valid. Please ensure it's a valid ObjectId.",
		);
		expect(JSON.stringify(error)).not.toContain(WORKER);
	});

	it('names the input of each `{ loc, msg, type }` entry and keeps its type', async () => {
		answer(400, [
			{
				loc: ['body', 'name'],
				msg: 'field required',
				type: 'value_error.missing',
			},
			{
				loc: ['body', 'parent_id'],
				msg: 'not a valid ObjectId',
				type: 'type_error',
			},
		]);
		const error = await failure('departments.create', {
			name: 'Platform Engineering',
		});
		expect(error.message).toBe(
			'Rippling 400: name: field required (value_error.missing); parent_id: not a valid ObjectId (type_error)',
		);
	});

	it('reads field errors keyed by input name, nested ones too', async () => {
		answer(400, {
			name: ['This field is required.'],
			address: { postal_code: ['Enter a valid ZIP code.'] },
		});
		const error = await failure('workLocations.create', {
			name: 'Brooklyn Warehouse',
			address: { street_address: '55 Water St', country: 'US' },
		});
		expect(error.message).toBe(
			'Rippling 400: name: This field is required.; address.postal_code: Enter a valid ZIP code.',
		);
	});

	it('keeps the code and each field error of a workflow failure', async () => {
		answer(400, {
			code: 'VALIDATION_ERROR',
			message: 'The workflow inputs are not valid.',
			field_errors: [
				{
					field: 'inputs.badge_id',
					code: 'required',
					message: 'This field is required.',
				},
				{
					field: '__root__',
					code: 'invalid',
					message: 'Only a manual trigger can be launched here.',
				},
			],
		});
		const error = await failure('workflowExecutions.create', {
			id: WORKER,
		});
		expect(error.message).toBe(
			'Rippling 400: The workflow inputs are not valid.; inputs.badge_id: This field is required. (required); Only a manual trigger can be launched here. (invalid) (VALIDATION_ERROR)',
		);
	});

	it('names the current bundle of a site conflict, so the caller retries against it', async () => {
		answer(409, {
			error: 'base_bundle_id does not match current bundle',
			current_bundle_id: 'bndl_20261210_0412',
		});
		const error = await failure('sites.applyFileOperations', {
			api_name: 'benefits_portal',
			base_bundle_id: 'bndl_20261209_2200',
			operations: [{ op: 'delete', kind: 'file', path: 'old/index.html' }],
		});
		expect(error.message).toBe(
			'Rippling 409: base_bundle_id does not match current bundle; current_bundle_id: bndl_20261210_0412',
		);
	});

	it('answers a 404 with no body by its status', async () => {
		answer(404);
		const error = await failure('workers.get', { id: WORKER });
		expect(error.status).toBe(404);
		expect(error.message).toBe('Rippling 404: Not Found');
	});

	it('scrubs the values the call sent, never its field names (Y11)', async () => {
		answer(404, {
			detail: `The requested resource with identifier '${WORKER}' could not be found.`,
		});
		const error = await failure('workers.get', { id: WORKER });
		expect(error.message).toBe(
			"Rippling 404: The requested resource with identifier '[REDACTED]' could not be found.",
		);
		expect(JSON.stringify(error.body)).not.toContain(WORKER);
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
					url: `${RIPPLING_API_BASE}/departments/`,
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

	it('drops the sent name, the token, emails and the request data', () => {
		const error = rebuilt(
			{
				method: 'POST',
				url: '/departments/',
				body: { name: 'Platform Engineering' },
			},
			400,
			{
				detail: `Platform Engineering (ops.lead@acme.co) already exists (${KEY})`,
			},
		);
		expect(error.message).toBe(
			'Rippling 400: [REDACTED] ([email]) already exists ([REDACTED])',
		);
		expect(error.url).toBe(`${RIPPLING_API_BASE}/departments/`);
		expect(error.request.headers).toBeUndefined();
		expect(JSON.stringify(error.request)).not.toContain('Platform');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it("keeps Rippling's support addresses", () => {
		const error = rebuilt({ method: 'GET', url: '/departments/' }, 500, {
			detail:
				'Unexpected error. Contact support@rippling.com or partner.support@rippling.com.',
		});
		expect(error.message).toBe(
			'Rippling 500: Unexpected error. Contact support@rippling.com or partner.support@rippling.com.',
		);
	});

	it('scans a long error body quickly', () => {
		const started = Date.now();
		const error = rebuilt(
			{ method: 'POST', url: '/departments/', body: { name: 'Engineering' } },
			400,
			{ detail: `jane@acme.dev is taken ${'a'.repeat(40_000)}` },
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		expect(error.message).toContain('[email] is taken');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/workers/' },
			{
				url: `${RIPPLING_API_BASE}/workers/`,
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
		expect(RIPPLING_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a Retry-After up to a minute, else 1, 2 and 4 seconds, three times at most', () => {
		expect(ripplingRetryWaitMs(limited(5_000), 1)).toBe(5_000);
		expect(ripplingRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(ripplingRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(ripplingRetryWaitMs(limited(), 1)).toBe(1000);
		expect(ripplingRetryWaitMs(limited(), 2)).toBe(2000);
		expect(ripplingRetryWaitMs(limited(), 3)).toBe(4000);
		expect(ripplingRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('keeps all of one call’s waits within a minute (Y64)', () => {
		expect(ripplingRetryWaitMs(limited(30_000), 2, 30_000)).toBe(30_000);
		expect(ripplingRetryWaitMs(limited(30_000), 2, 30_001)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/workers/{id}/' },
			{
				url: `${RIPPLING_API_BASE}/workers/{id}/`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(ripplingRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
