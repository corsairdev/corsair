// CodeRabbit round 1 on #3279: allOf required fields, bounded decimal strings, joined query values in
// errors, the paged Retry-After date, which 5xx are retried, the tax-id filter's depth and caller-keyed
// maps, the token_info retry, and the response contracts of payroll deductions and grouped contractor
// payments. Fixtures are Gusto's documented examples (spec x-examples, the payroll-events guide).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ApiError } from 'corsair/http';
import { createGustoTenantLinkResolver } from './auth';
import { gustoRetryAfterMs, gustoRetryWaitMs } from './client';
import { createGustoOperation } from './endpoints';
import { gustoManifest } from './endpoints/manifest';
import {
	getGustoInputSchema,
	getGustoResponseBodySchema,
	gustoEmptyAsNull,
} from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { GustoContext } from './index';
import { withoutFullTaxIds } from './sensitive';

const COMPANY = '42b5333b-ee39-493a-bf7e-f41f2bd67848';
const EMPLOYEE = '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d';
const OTHER_EMPLOYEE = '9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a';

function context(): GustoContext {
	return {
		key: 'gusto-test-token-5c1e9a',
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as GustoContext;
}

// `unknown` because each answer is Gusto's documented JSON.
function answer(...replies: [number, unknown][]) {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const [status, body] of replies) {
		spy.mockImplementationOnce(
			async () =>
				new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json' },
				}),
		);
	}
	return spy;
}

afterEach(() => jest.restoreAllMocks());

describe('input schemas', () => {
	it("keeps the enclosing schema's required fields when it merges allOf members", () => {
		const schema = getGustoInputSchema(
			'companyBenefits.updateEmployeeBenefits',
		);
		const base = { company_benefit_id: 'b3a1c2d4-0000-4000-8000-000000000001' };
		const missing = schema.safeParse({
			...base,
			employee_benefits: [{ active: false }],
		});
		expect(missing.success).toBe(false);
		expect(
			missing.error?.issues.some((issue) =>
				issue.path.join('.').endsWith('employee_uuid'),
			),
		).toBe(true);
		expect(
			schema.safeParse({
				...base,
				employee_benefits: [{ employee_uuid: EMPLOYEE, active: false }],
			}).success,
		).toBe(true);
	});

	it('refuses a decimal share that is not a plain decimal before checking its bounds', () => {
		const schema = getGustoInputSchema('salaryEstimates.create');
		const share = (time_percentage: string) =>
			schema.safeParse({
				employee_id: EMPLOYEE,
				zip_code: '94107',
				occupations: [
					{ code: '151252', experience_level: 'skilled', time_percentage },
				],
			}).success;
		expect(share('1.0')).toBe(true);
		expect(share('0.25')).toBe(true);
		expect(share('2.0')).toBe(false);
		expect(share('2e0')).toBe(false);
		expect(share('not-a-share')).toBe(false);
	});
});

describe('errors', () => {
	it('scrubs each id of a list sent as one joined query value', async () => {
		const spy = answer([
			422,
			{
				errors: [
					{
						error_key: 'uuids',
						category: 'invalid_attribute_value',
						message: `Employee ${OTHER_EMPLOYEE} was not found`,
					},
				],
			},
		]);
		const error = await createGustoOperation('employees.list')(context(), {
			company_id: COMPANY,
			uuids: [EMPLOYEE, OTHER_EMPLOYEE],
		}).then(
			() => {
				throw new Error('expected the call to fail');
			},
			(failure: Error) => failure,
		);
		expect(String(spy.mock.calls[0]?.[0])).toContain(
			`uuids=${encodeURIComponent(`${EMPLOYEE},${OTHER_EMPLOYEE}`)}`,
		);
		expect(error.message).not.toContain(OTHER_EMPLOYEE);
		expect(error.message).toContain('[REDACTED]');
		expect(error.message).toContain('(invalid_attribute_value)');
	});
});

describe('Retry-After on paged calls', () => {
	const zone = process.env.TZ;
	afterEach(() => {
		process.env.TZ = zone;
	});

	it('reads an asctime date as UTC, as core does, whatever the local zone', () => {
		process.env.TZ = 'America/Los_Angeles';
		const at = new Date(Date.now() + 30_000);
		const pad = (n: number) => String(n).padStart(2, '0');
		const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
			at.getUTCDay()
		];
		const month = [
			'Jan',
			'Feb',
			'Mar',
			'Apr',
			'May',
			'Jun',
			'Jul',
			'Aug',
			'Sep',
			'Oct',
			'Nov',
			'Dec',
		][at.getUTCMonth()];
		const asctime = `${day} ${month} ${String(at.getUTCDate()).padStart(2, ' ')} ${pad(at.getUTCHours())}:${pad(at.getUTCMinutes())}:${pad(at.getUTCSeconds())} ${at.getUTCFullYear()}`;
		const wait = gustoRetryAfterMs(asctime);
		expect(wait).toBeGreaterThan(25_000);
		expect(wait).toBeLessThanOrEqual(30_000);
		expect(gustoRetryAfterMs(at.toUTCString())).toBeLessThanOrEqual(30_000);
		expect(gustoRetryAfterMs('7')).toBe(7000);
		expect(gustoRetryAfterMs('soon')).toBeUndefined();
	});
});

describe('5xx retries', () => {
	function serverError(method: string, url: string) {
		return new ApiError(
			{ method, url } as ConstructorParameters<typeof ApiError>[0],
			{
				url: `https://api.gusto.com${url}`,
				ok: false,
				status: 502,
				statusText: 'Bad Gateway',
				body: undefined,
			},
			'Gusto 502',
		);
	}

	it('retries a GET and a calculation, never a POST that starts a report job', async () => {
		const retries = async (error: ApiError) =>
			(await errorHandlers.SERVER_ERROR.handler(error)).maxRetries;
		expect(
			await retries(serverError('GET', '/v1/companies/{company_id}/employees')),
		).toBe(2);
		expect(
			await retries(
				serverError(
					'POST',
					'/v1/payrolls/{payroll_id}/employees/{employee_id}/calculate_accruing_time_off_hours',
				),
			),
		).toBe(2);
		expect(
			await retries(
				serverError(
					'POST',
					'/v1/payrolls/{payroll_uuid}/reports/general_ledger',
				),
			),
		).toBe(0);
	});
});

describe('tax-id filter', () => {
	it("drops a company's EIN and keeps an `ein` key the caller put in time sheet metadata", () => {
		expect(
			withoutFullTaxIds({
				uuid: COMPANY,
				ein: '12-3456789',
				time_sheets: [{ metadata: { ein: 'source-reference', job: 'A1' } }],
			}),
		).toEqual({
			uuid: COMPANY,
			time_sheets: [{ metadata: { ein: 'source-reference', job: 'A1' } }],
		});
	});

	it('refuses an answer nested deeper than it checks instead of returning it unchecked', () => {
		let deep: Record<string, unknown> = { ein: '12-3456789' };
		for (let level = 0; level < 70; level++) deep = { extension: deep };
		expect(() => withoutFullTaxIds(deep)).toThrow('nested more than 64 levels');
	});
});

describe('company lookup after sign-in', () => {
	it('tries token_info again after a 503 so the new company is linked', async () => {
		const spy = answer(
			[503, { errors: [] }],
			[
				200,
				{
					scope: 'companies:read',
					resource: { type: 'Company', uuid: COMPANY },
				},
			],
		);
		await expect(
			createGustoTenantLinkResolver(
				'production',
				[0, 0],
			)({
				access_token: 'access-token-1',
			} as never),
		).resolves.toEqual({ linkType: 'company_uuid', externalId: COMPANY });
		expect(spy).toHaveBeenCalledTimes(2);
	});

	it("gives up at once on a 401 and keeps Gusto's code and description (Y75)", async () => {
		const spy = answer([
			401,
			{
				error: 'invalid_token',
				error_description: 'The access token is invalid',
			},
		]);
		await expect(
			createGustoTenantLinkResolver(
				'production',
				[0, 0],
			)({
				access_token: 'access-token-1',
			} as never),
		).rejects.toThrow(
			'Gusto token_info 401: The access token is invalid (invalid_token)',
		);
		expect(spy).toHaveBeenCalledTimes(1);
	});

	it('says why after the last retry instead of returning nothing', async () => {
		const spy = answer(
			[
				503,
				{ errors: [{ category: 'server_error', message: 'Try again later' }] },
			],
			[
				503,
				{ errors: [{ category: 'server_error', message: 'Try again later' }] },
			],
			[
				503,
				{ errors: [{ category: 'server_error', message: 'Try again later' }] },
			],
		);
		await expect(
			createGustoTenantLinkResolver(
				'production',
				[0, 0],
			)({
				access_token: 'access-token-1',
			} as never),
		).rejects.toThrow('Gusto token_info 503: Try again later (server_error)');
		expect(spy).toHaveBeenCalledTimes(3);
	});
});

describe('response contracts', () => {
	const examples = JSON.parse(
		readFileSync(
			join(__dirname, '__fixtures__', 'spec-response-examples.json'),
			'utf8',
		),
	) as Record<string, { body: Record<string, unknown> }[]>;

	it.each(['payrolls.get', 'payrolls.update', 'payrolls.prepare'])(
		"%s parses employees with deductions, as a number or Gusto's older decimal string (Y74)",
		(id) => {
			const payroll =
				examples[id]?.[0]?.body ?? examples['payrolls.get']?.[0]?.body ?? {};
			const schema = getGustoResponseBodySchema(id);
			for (const amount of [25, '25.00']) {
				// The client's "" -> null walk runs first, as on every answer (Y35).
				const parsed = schema.safeParse(
					gustoEmptyAsNull(schema, {
						...payroll,
						employee_compensations: [
							{
								employee_uuid: EMPLOYEE,
								deductions: [{ name: '401k', amount, amount_type: 'fixed' }],
							},
						],
					}),
				);
				expect(parsed.error?.issues).toBeUndefined();
			}
		},
	);

	it("types the grouped contractor's id as the UUID string Gusto sends", () => {
		const summary = gustoManifest.definitions['Contractor-Payment-Summary'] as {
			properties: {
				contractor_payments: {
					items: { properties: { contractor_uuid: { type: string } } };
				};
			};
		};
		expect(
			summary.properties.contractor_payments.items.properties.contractor_uuid
				.type,
		).toBe('string');
		const grouped = examples['contractorPayments.list']?.[0]?.body;
		const schema = getGustoResponseBodySchema('contractorPayments.list');
		expect(schema.safeParse(gustoEmptyAsNull(schema, grouped)).success).toBe(
			true,
		);
	});
});

describe('secret-looking answer fields (Y27 addendum)', () => {
	// otp, pin, passcode, password, signature, and names ending in key, token or
	// secret, at any depth and in every union member.
	const SECRET_NAME =
		/(^|_)(otp|pin|passcode|password|signature)($|_)|(key|token|secret)s?$/i;
	// None of these is a credential: an error category name, the caller's own
	// batch idempotency key, label keys, and a timestamp.
	const KNOWN = [
		'error_key',
		'idempotency_key',
		'key',
		'last_password_resent_at',
	];

	it('finds only the known non-secret fields in any answer', () => {
		const found = new Set<string>();
		const definitions = gustoManifest.definitions as Record<string, unknown>;
		// `unknown` because the schema is a raw JSON Schema node.
		const visit = (node: unknown, seen: readonly string[]) => {
			if (typeof node !== 'object' || node === null) return;
			const schema = node as Record<string, unknown>;
			if (typeof schema.$ref === 'string') {
				const name = schema.$ref.split('/').pop() ?? '';
				if (seen.includes(name)) return;
				visit(definitions[name], [...seen, name]);
				return;
			}
			for (const key of ['allOf', 'anyOf', 'oneOf'] as const) {
				const members = schema[key];
				if (Array.isArray(members)) {
					for (const member of members) visit(member, seen);
				}
			}
			const properties = schema.properties;
			if (typeof properties === 'object' && properties !== null) {
				for (const [name, inner] of Object.entries(properties)) {
					if (SECRET_NAME.test(name)) found.add(name);
					visit(inner, seen);
				}
			}
			visit(schema.items, seen);
			visit(schema.additionalProperties, seen);
		};
		for (const operation of gustoManifest.operations) {
			visit((operation as { output?: unknown }).output, []);
		}
		expect([...found].sort()).toEqual(KNOWN);
	});
});

describe('total 429 wait (Y64)', () => {
	function tooMany(retryAfter?: number) {
		return new ApiError(
			{
				method: 'GET',
				url: '/v1/companies/{company_id}/employees',
			} as ConstructorParameters<typeof ApiError>[0],
			{
				url: 'https://api.gusto.com/v1/companies/x/employees',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: undefined,
			},
			'Gusto 429',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('stops retrying once the waits of one call would pass a minute', () => {
		expect(gustoRetryWaitMs(tooMany(40_000), 1, 0)).toBe(40_000);
		expect(gustoRetryWaitMs(tooMany(40_000), 2, 40_000)).toBeUndefined();
		expect(gustoRetryWaitMs(tooMany(), 3, 3000)).toBe(4000);
		expect(gustoRetryWaitMs(tooMany(), 3, 57_000)).toBeUndefined();
	});
});
