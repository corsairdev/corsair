// Gusto's documented error bodies and what reaches the caller. Shapes and texts from the
// App Integrations OpenAPI (API version 2026-12-01) components Not-Found-Error-Object,
// Unprocessable-Entity-Error-Object and Conflict-Error-Object (their x-examples), and from
// docs.gusto.com/app-integrations/docs/error-categories: `{ errors: [{ error_key, category,
// message, metadata?, errors? }] }`. Build-only: no live account answered these.
import { ApiError } from 'corsair/http';
import {
	GUSTO_API_BASE,
	GUSTO_RATE_LIMIT_CONFIG,
	gustoRetryWaitMs,
	withoutRequestData,
} from './client';
import { createGustoOperation } from './endpoints';
import type { GustoContext } from './index';

const KEY = 'gusto-test-token-5c1e9a';
const COMPANY = '42b5333b-ee39-493a-bf7e-f41f2bd67848';
const EMPLOYEE = '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d';
const CONTRACTOR = '72ae4617-daa9-4ed7-85e0-18ed5d0ee835';
const VERSION = '56d00c178bc7393b2a206ed6a86afcb4';

const context = {
	key: KEY,
	options: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as GustoContext;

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
	const error = await createGustoOperation(
		id as Parameters<typeof createGustoOperation>[0],
	)(context, input as never).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("Gusto's documented errors", () => {
	it.each([
		[
			'contractors.get',
			{ contractor_uuid: CONTRACTOR },
			404,
			{
				errors: [
					{
						error_key: 'request',
						category: 'not_found',
						message: 'The requested resource was not found.',
					},
				],
			},
			'Gusto 404: The requested resource was not found. (not_found)',
		],
		[
			'employees.update',
			{ employee_id: EMPLOYEE, version: VERSION, first_name: 'Linda' },
			409,
			{
				errors: [
					{
						error_key: 'base',
						category: 'invalid_resource_version',
						message:
							'You are attempting to update a resource using an out-of-date version.',
					},
				],
			},
			'Gusto 409: You are attempting to update a resource using an out-of-date version. (invalid_resource_version)',
		],
		[
			'contractors.create',
			{
				company_uuid: COMPANY,
				type: 'Individual',
				wage_type: 'Hourly',
				start_date: '2020-01-11',
			},
			422,
			{
				errors: [
					{
						error_key: 'first_name',
						category: 'invalid_attribute_value',
						message: 'First name is required',
					},
					{
						error_key: 'date_of_birth',
						category: 'invalid_attribute_value',
						message: 'Date of birth is not a valid date',
					},
				],
			},
			'Gusto 422: first_name: First name is required (invalid_attribute_value); date_of_birth: Date of birth is not a valid date (invalid_attribute_value)',
		],
		[
			'contractors.create',
			{
				company_uuid: COMPANY,
				type: 'Individual',
				wage_type: 'Fixed',
				start_date: '2020-01-11',
			},
			422,
			{
				errors: [
					{
						error_key: 'base',
						category: 'payroll_blocker',
						message:
							'Company must complete all onboarding requirements in order to run payroll.',
						metadata: { key: 'needs_onboarding' },
					},
				],
			},
			'Gusto 422: Company must complete all onboarding requirements in order to run payroll. (payroll_blocker; key: needs_onboarding)',
		],
		[
			'employees.list',
			{ company_id: COMPANY },
			500,
			{
				errors: [
					{
						error_key: 'request',
						category: 'internal_error',
						message: 'An unexpected error has occurred.',
					},
				],
			},
			'Gusto 500: An unexpected error has occurred. (internal_error)',
		],
	])(
		'%s keeps the documented category and message (case %#)',
		async (id, input, status, body, message) => {
			answer(status, body);
			const error = await failure(id, input);
			expect(error.status).toBe(status);
			expect(error.message).toBe(message);
			expect(error.body).toEqual(body);
		},
	);

	it('reads the reasons inside a nested_errors entry', async () => {
		const body = {
			errors: [
				{
					error_key: 'contractor_payments',
					category: 'nested_errors',
					metadata: { contractor_uuid: CONTRACTOR },
					errors: [
						{
							error_key: 'hours',
							category: 'invalid_attribute_value',
							message:
								'Ella Fitzgerald is paid fixed wage and hours cannot be set on a contractor payment',
						},
					],
				},
				{
					error_key: 'contractor_payments',
					category: 'nested_errors',
					metadata: { contractor_uuid: '2d7bf62c-babf-4a12-8292-340e2d9cab28' },
					errors: [
						{
							error_key: 'wage',
							category: 'invalid_attribute_value',
							message:
								'Isaiah Berlin is paid hourly and wage cannot be set on a contractor payment',
						},
					],
				},
			],
		};
		answer(422, body);
		const error = await failure('contractors.update', {
			contractor_uuid: '0e7d2b1c-4a5f-4c3b-9d8e-7f6a5b4c3d2e',
			version: VERSION,
			hourly_rate: '40.0',
		});
		expect(error.message).toBe(
			'Gusto 422: contractor_payments: hours: Ella Fitzgerald is paid fixed wage and hours cannot be set on a contractor payment (invalid_attribute_value) (contractor_uuid: 72ae4617-daa9-4ed7-85e0-18ed5d0ee835); contractor_payments: wage: Isaiah Berlin is paid hourly and wage cannot be set on a contractor payment (invalid_attribute_value) (contractor_uuid: 2d7bf62c-babf-4a12-8292-340e2d9cab28)',
		);
		expect(error.body).toEqual(body);
	});

	it('answers a documented 401 with no body by its status', async () => {
		answer(401);
		const error = await failure('employees.get', { employee_id: EMPLOYEE });
		expect(error.status).toBe(401);
		expect(error.message).toBe('Gusto 401: Unauthorized');
	});

	it('scrubs the values the call sent, never its field names (Y11)', async () => {
		answer(422, {
			errors: [
				{
					error_key: 'first_name',
					category: 'invalid_attribute_value',
					message: 'First name Linda is not allowed for employee ' + EMPLOYEE,
				},
			],
		});
		const error = await failure('employees.update', {
			employee_id: EMPLOYEE,
			version: VERSION,
			first_name: 'Linda',
		});
		expect(error.message).toBe(
			'Gusto 422: first_name: First name [REDACTED] is not allowed for employee [REDACTED] (invalid_attribute_value)',
		);
		expect(error.body).toEqual({
			errors: [
				{
					error_key: 'first_name',
					category: 'invalid_attribute_value',
					message:
						'First name [REDACTED] is not allowed for employee [REDACTED]',
				},
			],
		});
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
					url: `${GUSTO_API_BASE}/v1/employees/${EMPLOYEE}`,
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

	it('keeps the rate-limit reason and the support address Gusto quotes', () => {
		const limited = rebuilt(
			{ method: 'GET', url: '/v1/employees/{employee_id}' },
			429,
			{
				errors: [
					{
						error_key: 'base',
						category: 'rate_limit_exceeded',
						message:
							'Rate limit exceeded. Please wait a bit before trying again.',
					},
				],
			},
		);
		expect(limited.message).toBe(
			'Gusto 429: Rate limit exceeded. Please wait a bit before trying again. (rate_limit_exceeded)',
		);
		const scopes = rebuilt(
			{ method: 'GET', url: '/v1/employees/{employee_id}' },
			403,
			{
				errors: [
					{
						error_key: 'request',
						category: 'missing_oauth_scopes',
						message:
							'You do not have the necessary OAuth scopes for this request. Please reach out to developer@gusto.com for assistance.',
					},
				],
			},
		);
		expect(scopes.message).toBe(
			'Gusto 403: You do not have the necessary OAuth scopes for this request. Please reach out to developer@gusto.com for assistance. (missing_oauth_scopes)',
		);
	});

	it('drops the sent name, the token, phone numbers and the request data', () => {
		const error = rebuilt(
			{
				method: 'PUT',
				url: '/v1/employees/{employee_id}',
				path: { employee_id: EMPLOYEE },
				body: { first_name: 'Linda', last_name: 'Kautzer' },
			},
			422,
			{
				errors: [
					{
						error_key: 'base',
						category: 'duplicate_operation',
						message: `Linda Kautzer (+1 415-555-0142) already exists on ${EMPLOYEE} (${KEY})`,
					},
				],
			},
		);
		expect(error.message).toBe(
			'Gusto 422: [REDACTED] [REDACTED] ([phone]) already exists on [REDACTED] ([REDACTED]) (duplicate_operation)',
		);
		expect(error.url).toBe(`${GUSTO_API_BASE}/v1/employees/{employee_id}`);
		expect(error.request.headers).toBeUndefined();
		expect(JSON.stringify(error.request)).not.toContain('Kautzer');
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('scans a long error body quickly', () => {
		const started = Date.now();
		const error = rebuilt(
			{
				method: 'POST',
				url: '/v1/companies/{company_id}/employees',
				body: { first_name: 'Linda' },
			},
			422,
			{
				errors: [
					{
						error_key: 'base',
						category: 'invalid_operation',
						message: `jane@acme.dev is taken ${'a'.repeat(40_000)}`,
					},
				],
			},
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		expect(error.message).toContain('[email] is taken');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/v1/companies/{company_id}/employees' },
			{
				url: `${GUSTO_API_BASE}/v1/companies/{company_id}/employees`,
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
		expect(GUSTO_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a Retry-After up to a minute, else 1, 2 and 4 seconds, three times at most', () => {
		expect(gustoRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(gustoRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(gustoRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(gustoRetryWaitMs(limited(), 1)).toBe(1000);
		expect(gustoRetryWaitMs(limited(), 2)).toBe(2000);
		expect(gustoRetryWaitMs(limited(), 3)).toBe(4000);
		expect(gustoRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/v1/employees/{employee_id}' },
			{
				url: `${GUSTO_API_BASE}/v1/employees/{employee_id}`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(gustoRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
