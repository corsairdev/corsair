// Review-2 rules (BATCH-Y Y30, Y36, Y37, Y39; Procore documents no "" values, so Y35 has no case) on Procore's own routes.
import { procoreErrorMessage } from './client';
import { createProcoreOperation } from './endpoints';
import type { ProcoreContext } from './index';
import { procore } from './index';

function context(options: Record<string, string> = {}): ProcoreContext {
	return {
		key: 'procore-test-token-7d2a41',
		options,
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

describe('strict inputs (Y36)', () => {
	it('refuses a key rfis.create does not take, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createProcoreOperation('rfis.create')(context(), {
				project_id: 6778,
				rfi: {
					subject: 'Wall Color',
					question: { body: 'What color should the kitchen wall be?' },
					rfi_manager_id: 1,
				},
				// @ts-expect-error rfis.create takes no subjct
				subjct: 'typo',
			}),
		);
		expect(error.message).toMatch(
			/^Invalid input for procore rfis\.create: input: 1 unknown field/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an unknown key inside the rfi object', async () => {
		const error = await failure(
			createProcoreOperation('rfis.create')(context(), {
				project_id: 6778,
				rfi: {
					subject: 'Wall Color',
					question: { body: 'What color should the kitchen wall be?' },
					rfi_manager_id: 1,
					// @ts-expect-error an rfi takes no assigne_id
					assigne_id: 5447,
				},
			}),
		);
		expect(error.message).toMatch(
			/rfi: 1 unknown field; this object takes .*assignee_id/,
		);
		expect(error.message).not.toContain('assigne_id');
	});

	it('refuses an unknown filter (filters is a closed object)', async () => {
		const error = await failure(
			createProcoreOperation('rfis.list')(context(), {
				project_id: 6778,
				// @ts-expect-error rfis.list has no filters[colour]
				filters: { colour: 'red' },
			}),
		);
		expect(error.message).toMatch(/filters: 1 unknown field/);
	});
});

describe('paging headers (Y39)', () => {
	it('gives null totals when Procore sends no paging headers', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response('[]', {
					status: 200,
					headers: { 'content-type': 'application/json' },
				}),
		);
		const page = await createProcoreOperation('companies.list')(context(), {
			page: 1,
		});
		expect(page).toEqual({
			data: [],
			total: null,
			per_page: null,
			next_page: null,
		});
	});
});

describe('one environment for every tenant (Y37)', () => {
	it("signs in, exchanges and calls on the option's environment", () => {
		const sandbox = procore({ environment: 'sandbox' });
		expect(sandbox.oauthConfig?.authUrl).toBe(
			'https://login-sandbox.procore.com/oauth/authorize',
		);
		expect(sandbox.oauthConfig?.tokenUrl).toBe(
			'https://login-sandbox.procore.com/oauth/token',
		);
		const production = procore();
		expect(production.oauthConfig?.authUrl).toBe(
			'https://login.procore.com/oauth/authorize',
		);
	});

	it('refuses an environment Procore does not have', () => {
		expect(() =>
			// @ts-expect-error Procore has production and sandbox only
			procore({ environment: 'monthly' }),
		).toThrow('Procore environment must be "production" or "sandbox"');
	});
});

describe('OAuth-style error bodies (Y30)', () => {
	it('keeps error_description and the code (RFC 6749 5.2 form)', () => {
		expect(
			procoreErrorMessage(401, 'Unauthorized', {
				error: 'invalid_token',
				error_description: 'The access token is invalid',
			}),
		).toBe('Procore 401: The access token is invalid (invalid_token)');
	});

	it('keeps the status text for a 401 with no body', () => {
		expect(procoreErrorMessage(401, 'Unauthorized', undefined)).toBe(
			'Procore 401: Unauthorized',
		);
	});
});
