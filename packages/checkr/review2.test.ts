// Review-2 rules (BATCH-Y Y36, Y37, Y39) on Checkr's own routes.
import { createCheckrOperation } from './endpoints';
import type { CheckrContext } from './index';
import { checkr } from './index';

function context(): CheckrContext {
	return {
		key: 'checkr-test-key-91f3c2',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CheckrContext;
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
	it('refuses a key candidates.create does not take, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createCheckrOperation('candidates.create')(context(), {
				email: 'john.smith@gmail.com',
				// @ts-expect-error candidates.create takes no zip_code (it is zipcode)
				zip_code: '90401',
			}),
		);
		expect(error.message).toMatch(
			/^Invalid input for checkr candidates\.create: input: 1 unknown field/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('paging in the body (Y39)', () => {
	it("returns Checkr's next_href and count as sent; Checkr sends no paging headers", async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						data: [],
						object: 'list',
						next_href: '/v1/packages?page=2',
						previous_href: null,
						count: 30,
					}),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
		);
		const page = await createCheckrOperation('packages.list')(context(), {});
		expect(page.next_href).toBe('/v1/packages?page=2');
		expect(page.count).toBe(30);
	});
});

describe('one environment for every tenant (Y37)', () => {
	it('refuses an environment Checkr does not have', () => {
		expect(() =>
			// @ts-expect-error Checkr has production and staging
			checkr({ environment: 'sandbox' }),
		).toThrow('Checkr environment must be "production" or "staging"');
	});
});
