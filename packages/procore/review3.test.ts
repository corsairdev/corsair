// Review-3 rules (BATCH-Y Y43, Y47, Y49) on Procore's own routes.
import { createProcoreOperation } from './endpoints';
import {
	plainSentValues,
	procoreOperationFor,
} from './endpoints/openapi-schema';
import type { ProcoreContext } from './index';

function context(): ProcoreContext {
	return {
		key: 'procore-test-token-7d2a41',
		options: {},
		keys: { get_company_id: async () => '8' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ProcoreContext;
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
		await expect(fetch('https://api.procore.com/rest/v1.0/me')).rejects.toThrow(
			'unmocked fetch: https://api.procore.com/rest/v1.0/me',
		);
	});

	it('fails closed when an operation reaches fetch with nothing queued', async () => {
		await expect(
			createProcoreOperation('me.get')(context(), {}),
		).rejects.toThrow('unmocked fetch');
	});
});

describe("local input errors keep zod's reason (Y47)", () => {
	it('names the type a field expects', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createProcoreOperation('rfis.list')(context(), {
				// @ts-expect-error project_id is a number
				project_id: 'six',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for procore rfis.list: project_id: Invalid input: expected number, received string',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('lists the values an enum field takes, never the value sent', async () => {
		const error = await failure(
			createProcoreOperation('billingPeriods.create')(context(), {
				project_id: 6778,
				billing_period: {
					start_date: '2021-07-01',
					end_date: '2021-07-31',
					due_date: '2021-08-10',
					// @ts-expect-error a billing period is open or closed
					status: 'pending',
				},
			}),
		);
		expect(error.message).toBe(
			'Invalid input for procore billingPeriods.create: billing_period.status: Invalid option: expected one of "open"|"closed"',
		);
	});
});

describe('the echo scrub keeps enum values the caller sent (Y49)', () => {
	it("keeps Procore's allowed values while a sent subject is still scrubbed", async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						errors: {
							status: ['must be open or closed'],
							subject: ['Kitchen Wall Color Review is already taken'],
						},
					}),
					{ status: 422, headers: { 'content-type': 'application/json' } },
				),
		);
		const error = await failure(
			createProcoreOperation('billingPeriods.create')(context(), {
				project_id: 6778,
				billing_period: {
					start_date: '2021-07-01',
					end_date: '2021-07-31',
					due_date: '2021-08-10',
					status: 'open',
				},
			}),
		);
		expect(error.message).toContain('status: must be open or closed');
	});

	it('counts enum members as plain values, free text not', () => {
		expect(
			plainSentValues(procoreOperationFor('billingPeriods.create').input, {
				project_id: 6778,
				billing_period: {
					start_date: '2021-07-01',
					end_date: '2021-07-31',
					due_date: '2021-08-10',
					status: 'open',
				},
			}),
		).toContain('open');
	});
});

describe('echo scrub addendum (Y49)', () => {
	it("keeps short values and Procore's support address in the reason", async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						message:
							'per_page 10 is not allowed here; contact apisupport@procore.com',
					}),
					{ status: 400, headers: { 'content-type': 'application/json' } },
				),
		);
		const error = await failure(
			createProcoreOperation('rfis.list')(context(), {
				project_id: 6778,
				per_page: 10,
			}),
		);
		expect(error.message).toBe(
			'Procore 400: per_page 10 is not allowed here; contact apisupport@procore.com',
		);
	});
});
