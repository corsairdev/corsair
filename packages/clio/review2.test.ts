// Review-2 rules (BATCH-Y Y30, Y36, Y37, Y39) on Clio's own routes.
import { clioErrorMessage } from './client';
import { createClioOperation } from './endpoints';
import type { ClioContext } from './index';
import { clio } from './index';

function context(): ClioContext {
	return {
		key: 'clio-test-token-58ae21',
		options: {},
		keys: { get_region: async () => null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ClioContext;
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
	it('refuses a key contacts.create does not take, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createClioOperation('contacts.create')(context(), {
				data: { name: 'Harbor Law LLP', type: 'Company' },
				// @ts-expect-error contacts.create takes no dta
				dta: 'typo',
			}),
		);
		expect(error.message).toMatch(
			/^Invalid input for clio contacts\.create: input: 1 unknown field/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an unknown key inside data', async () => {
		const error = await failure(
			createClioOperation('contacts.create')(context(), {
				data: {
					name: 'Harbor Law LLP',
					type: 'Company',
					// @ts-expect-error a contact takes no compnay
					compnay: { id: 1 },
				},
			}),
		);
		expect(error.message).toMatch(
			/data: 1 unknown field; this object takes .*company/,
		);
		expect(error.message).not.toContain('compnay');
	});
});

describe('paging in the body (Y39)', () => {
	it("returns Clio's meta.paging as sent; Clio sends no paging headers", async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({ data: [], meta: { paging: {}, records: 0 } }),
					{
						status: 200,
						headers: { 'content-type': 'application/json; charset=utf-8' },
					},
				),
		);
		const page = await createClioOperation('matters.list')(context(), {});
		expect(page.meta?.records).toBe(0);
	});
});

describe('one developer application region for every OAuth tenant (Y37)', () => {
	it("signs in and exchanges on the option's region", () => {
		const eu = clio({ region: 'eu' });
		expect(eu.oauthConfig?.authUrl).toBe(
			'https://eu.app.clio.com/oauth/authorize',
		);
		expect(eu.oauthConfig?.tokenUrl).toBe(
			'https://eu.app.clio.com/oauth/token',
		);
		expect(clio().oauthConfig?.authUrl).toBe(
			'https://app.clio.com/oauth/authorize',
		);
	});

	it('refuses a region Clio does not have', () => {
		expect(() =>
			// @ts-expect-error Clio has us, eu, ca and au
			clio({ region: 'uk' }),
		).toThrow('Clio region must be "us", "eu", "ca" or "au"');
	});
});

describe('OAuth-style error bodies (Y30)', () => {
	it('keeps error_description and the code', () => {
		expect(
			clioErrorMessage(401, 'Unauthorized', {
				error: 'invalid_client',
				error_description: 'Client authentication failed',
			}),
		).toBe('Clio 401: Client authentication failed (invalid_client)');
	});
});
