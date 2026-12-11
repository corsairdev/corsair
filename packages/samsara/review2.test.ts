// Review-2 rules (BATCH-Y Y30, Y35, Y36, Y37, Y39) on Samsara's own routes.
import { samsaraErrorMessage } from './client';
import { createSamsaraOperation } from './endpoints';
import type { SamsaraContext } from './index';
import { samsara } from './index';

function context(): SamsaraContext {
	return {
		key: 'samsara-test-token-3c9e17',
		options: {},
		keys: { get_region: async () => null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SamsaraContext;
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
	it('refuses a key addresses.create does not take, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createSamsaraOperation('addresses.create')(context(), {
				formattedAddress: '350 Rhode Island St, San Francisco, CA',
				geofence: { circle: { radiusMeters: 25 } },
				name: 'Samsara HQ',
				// @ts-expect-error addresses.create takes no adress
				adress: 'typo',
			}),
		);
		expect(error.message).toMatch(
			/^Invalid input for samsara addresses\.create: input: 1 unknown field/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an unknown key inside the geofence', async () => {
		const error = await failure(
			createSamsaraOperation('addresses.create')(context(), {
				formattedAddress: '350 Rhode Island St, San Francisco, CA',
				name: 'Samsara HQ',
				geofence: {
					// @ts-expect-error a circle takes no radius (it is radiusMeters)
					circle: { radius: 25 },
				},
			}),
		);
		expect(error.message).toMatch(
			/geofence\.circle: 1 unknown field; this object takes .*radiusMeters/,
		);
		expect(error.message).not.toContain('radius:');
	});
});

describe('cursor paging from the body (Y39)', () => {
	it("returns Samsara's pagination object as sent; Samsara sends no paging headers", async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						data: [],
						pagination: { endCursor: '', hasNextPage: false },
					}),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
		);
		const page = await createSamsaraOperation('addresses.list')(context(), {});
		expect(page.pagination?.hasNextPage).toBe(false);
	});
});

describe('one OAuth app region for every OAuth tenant (Y37)', () => {
	it("signs in and exchanges on the option's region", () => {
		const eu = samsara({ region: 'eu' });
		expect(eu.oauthConfig?.authUrl).toBe(
			'https://api.eu.samsara.com/oauth2/authorize',
		);
		expect(eu.oauthConfig?.tokenUrl).toBe(
			'https://api.eu.samsara.com/oauth2/token',
		);
		expect(samsara().oauthConfig?.authUrl).toBe(
			'https://api.samsara.com/oauth2/authorize',
		);
	});

	it('refuses a region Samsara does not have', () => {
		expect(() =>
			// @ts-expect-error Samsara has us, eu and ca
			samsara({ region: 'mars' }),
		).toThrow('Samsara region must be "us", "eu" or "ca"');
	});
});

describe('OAuth-style error bodies (Y30)', () => {
	it('keeps error_description and the code', () => {
		expect(
			samsaraErrorMessage(401, 'Unauthorized', {
				error: 'invalid_client',
				error_description: 'Client authentication failed',
			}),
		).toBe('Samsara 401: Client authentication failed (invalid_client)');
	});
});
