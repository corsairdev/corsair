// Review-3 rules (BATCH-Y Y43, Y47, Y49, Y51) on Gusto's own routes. Error bodies are the spec's
// documented x-examples (Unprocessable-Entity-Error-Object: compensation_invalid_payment_unit,
// payroll_blocker_missing_bank_info, ein_collision_migrate, tax_requirements_domain_validation_failure)
// and the App Integrations error-categories guide.
import { gustoErrorMessage } from './client';
import { createGustoOperation } from './endpoints';
import { gustoOperationFor, plainSentValues } from './endpoints/openapi-schema';
import type { GustoContext } from './index';

const KEY = 'gusto-test-token-5c1e9a';
const COMPANY = '42b5333b-ee39-493a-bf7e-f41f2bd67848';
const EMPLOYEE = '1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d';
const PAYROLL = '4428f108-e46e-4ab6-ba20-03cea031cfc0';
const COMPENSATION = 'ae8a2c4f-0c2b-4a8e-9d3c-5f6a7b8c9d0e';
const VERSION = '56d00c178bc7393b2a206ed6a86afcb4';

function context(): GustoContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as GustoContext;
}

// `unknown` because each answer is Gusto's documented JSON.
function answer(status: number, body: unknown) {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			}),
	);
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

afterEach(() => jest.restoreAllMocks());

describe('fetch rejects by default (Y43)', () => {
	it('throws for a fetch no test queued', async () => {
		await expect(fetch('https://api.gusto.com/v1/me')).rejects.toThrow(
			'unmocked fetch: https://api.gusto.com/v1/me',
		);
	});

	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createGustoOperation('employees.get')(context(), {
				employee_id: EMPLOYEE,
			}),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createGustoOperation('compensations.update')(context(), {
				compensation_id: COMPENSATION,
				version: VERSION,
				// @ts-expect-error rate is a decimal string
				rate: 85000,
			}),
		);
		expect(error.message).toBe(
			'Invalid input for gusto compensations.update: rate: Invalid input: expected string, received number',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lists the values an enum field takes, never the value sent', async () => {
		const error = await failure(
			createGustoOperation('compensations.update')(context(), {
				compensation_id: COMPENSATION,
				version: VERSION,
				// @ts-expect-error Fortnight is not a payment unit
				payment_unit: 'Fortnight',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for gusto compensations.update: payment_unit: Invalid option: expected one of "Hour"|"Week"|"Month"|"Year"|"Paycheck"',
		);
	});

	it('names the fields a nested object takes when a key is unknown', async () => {
		const error = await failure(
			createGustoOperation('payrolls.update')(context(), {
				company_id: COMPANY,
				payroll_id: PAYROLL,
				employee_compensations: [
					{
						employee_uuid: EMPLOYEE,
						version: VERSION,
						// @ts-expect-error a compensation takes no bonus_note
						bonus_note: 'Q4',
					},
				],
			}),
		);
		expect(error.message).toMatch(
			/employee_compensations\.0: 1 unknown field; this object takes .*employee_uuid.*fixed_compensations/,
		);
		expect(error.message).not.toContain('bonus_note');
	});
});

describe('the echo scrub keeps enum values the caller sent (Y49)', () => {
	it("keeps Gusto's allowed values while a sent title is still scrubbed", async () => {
		answer(422, {
			errors: [
				// compensation_invalid_payment_unit, as documented
				{
					error_key: 'payment_unit',
					category: 'invalid_attribute_value',
					message: 'Payment unit must be one of Hour, Week, Month, or Year',
				},
				// Same shape, quoting the free-text title back
				{
					error_key: 'title',
					category: 'invalid_attribute_value',
					message: 'Title Payroll Lead (Night Shift) is not allowed',
				},
			],
		});
		const error = await failure(
			createGustoOperation('compensations.update')(context(), {
				compensation_id: COMPENSATION,
				version: VERSION,
				payment_unit: 'Week',
				title: 'Payroll Lead (Night Shift)',
			}),
		);
		expect(error.message).toBe(
			'Gusto 422: payment_unit: Payment unit must be one of Hour, Week, Month, or Year (invalid_attribute_value); title: Title [REDACTED] is not allowed (invalid_attribute_value)',
		);
	});

	it('counts enum members and a joined include list as plain, free text not', () => {
		expect(
			plainSentValues(gustoOperationFor('employees.list').input, {
				company_id: COMPANY,
				include: ['custom_fields', 'company_name'],
				search_term: 'Weezy',
				terminated: true,
			}),
		).toEqual(['custom_fields', 'company_name', 'custom_fields,company_name']);
	});
});

describe("Gusto's machine hints reach the message (Y51)", () => {
	it('keeps a payroll blocker key next to the reason', () => {
		expect(
			gustoErrorMessage(422, 'Unprocessable Entity', {
				errors: [
					{
						error_key: 'base',
						category: 'payroll_blocker',
						message:
							'Company must have a bank account in order to run payroll.',
						metadata: { key: 'missing_bank_info' },
					},
				],
			}),
		).toBe(
			'Gusto 422: Company must have a bank account in order to run payroll. (payroll_blocker; key: missing_bank_info)',
		);
	});

	it('keeps the resolution an EIN collision names', () => {
		expect(
			gustoErrorMessage(422, 'Unprocessable Entity', {
				errors: [
					{
						error_key: 'ein',
						category: 'invalid_attribute_value',
						message:
							'EIN belongs to an active Gusto account. The customer must migrate their existing account to proceed.',
						metadata: { resolution: 'migrate' },
					},
				],
			}),
		).toBe(
			'Gusto 422: ein: EIN belongs to an active Gusto account. The customer must migrate their existing account to proceed. (invalid_attribute_value; resolution: migrate)',
		);
	});

	it('keeps the tax requirement set a nested error belongs to', () => {
		const message = gustoErrorMessage(422, 'Unprocessable Entity', {
			errors: [
				{
					error_key: 'requirement_sets',
					category: 'nested_errors',
					metadata: {
						key: 'taxrates',
						effective_from: '2026-01-01',
						state: 'NY',
					},
					errors: [
						{
							error_key: 'requirements',
							category: 'nested_errors',
							metadata: { key: 'e0ac2284-8d30-4100-ae23-f85f9574868b' },
							errors: [
								{
									error_key: 'value',
									category: 'invalid_attribute_value',
									message: 'SUI Tax Rate must be between 0.00% and 9.825%',
								},
							],
						},
					],
				},
			],
		});
		expect(message).toContain('SUI Tax Rate must be between 0.00% and 9.825%');
		expect(message).toContain(
			'key: taxrates, effective_from: 2026-01-01, state: NY',
		);
	});
});
