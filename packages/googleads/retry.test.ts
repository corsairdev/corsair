import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { googleads } from './index';

/**
 * The integration and account setters this test writes through.
 *
 * unknown: core generates these at runtime from the auth config; the manager
 * types only name the auth type's own accessors, so the cast is how the test
 * reaches the generated ones.
 */
type GoogleAdsTestKeys = {
	issue_new_dek: () => Promise<void>;
	set_client_id: (value: string) => Promise<void>;
	set_client_secret: (value: string) => Promise<void>;
	set_developer_token: (value: string) => Promise<void>;
	set_login_customer_id: (value: string) => Promise<void>;
	set_access_token: (value: string) => Promise<void>;
	set_refresh_token: (value: string) => Promise<void>;
	set_expires_at: (value: string) => Promise<void>;
};

/**
 * A client over a real key store. By default it holds what a current oauth_2
 * setup stores: a developer token on the integration and the login customer
 * id on the account.
 */
async function createClient(
	options: {
		developerToken?: string | null;
		accountLoginCustomerId?: string | null;
		legacyIntegrationLoginCustomerId?: string;
	} = {},
) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'googleads', 'default');
	const kek = process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef';
	const corsair = createCorsair({
		plugins: [googleads()],
		database: testDb.db,
		kek,
	});
	// unknown: core generates these setters; only the auth type's own are typed.
	const integrationKeys = corsair.keys
		.googleads as unknown as GoogleAdsTestKeys; // unknown: generated setters.
	await integrationKeys.issue_new_dek();
	await integrationKeys.set_client_id('client-id');
	await integrationKeys.set_client_secret('client-secret');
	const developerToken =
		options.developerToken === undefined ? 'dev-token' : options.developerToken;
	if (developerToken) {
		await integrationKeys.set_developer_token(developerToken);
	}
	if (options.legacyIntegrationLoginCustomerId) {
		// Before login_customer_id moved to the account, it was an integration
		// field. A plugin declaring the old config writes it where an older
		// version of this plugin did.
		const legacy = createCorsair({
			plugins: [
				{
					...googleads(),
					authConfig: {
						oauth_2: {
							integration: ['developer_token', 'login_customer_id'],
							account: [],
						},
					},
				},
			],
			database: testDb.db,
			kek,
		});
		// unknown: the same generated setters, under the old auth config.
		const legacyKeys = legacy.keys.googleads as unknown as GoogleAdsTestKeys; // unknown: generated setters.
		await legacyKeys.set_login_customer_id(
			options.legacyIntegrationLoginCustomerId,
		);
	}
	// unknown: same generated setters, on the account level.
	const keys = corsair.googleads.keys as unknown as GoogleAdsTestKeys; // unknown: setters.
	await keys.issue_new_dek();
	await keys.set_access_token('stored-token');
	await keys.set_refresh_token('stored-refresh');
	// Far future, so the resolver serves the stored token and never refreshes.
	await keys.set_expires_at(String(Math.floor(Date.now() / 1000) + 3600));
	const accountLogin =
		options.accountLoginCustomerId === undefined
			? '9999999999'
			: options.accountLoginCustomerId;
	if (accountLogin) {
		await keys.set_login_customer_id(accountLogin);
	}
	return { corsair, testDb };
}

let fetchMock: jest.SpyInstance;

function respond(
	body: unknown, // unknown: arbitrary JSON until a schema reads it.
	status = 200,
) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

const rows = { results: [{ campaign: { id: '111' } }] };
const query = 'SELECT campaign.id FROM campaign';

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('googleads through the bound client', () => {
	it('sends both headers, from the integration and the account', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(rows);

			await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			const [, init] = fetchMock.mock.calls[0]!;
			const headers = new Headers(init!.headers);
			expect(headers.get('authorization')).toBe('Bearer stored-token');
			expect(headers.get('developer-token')).toBe('dev-token');
			expect(headers.get('login-customer-id')).toBe('9999999999');
		} finally {
			testDb.cleanup();
		}
	});

	it('calls with no developer token and no login customer id stored', async () => {
		const { corsair, testDb } = await createClient({
			developerToken: null,
			accountLoginCustomerId: null,
		});
		try {
			respond(rows);

			await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			const [, init] = fetchMock.mock.calls[0]!;
			const headers = new Headers(init!.headers);
			expect(headers.get('authorization')).toBe('Bearer stored-token');
			expect(headers.get('developer-token')).toBeNull();
			expect(headers.get('login-customer-id')).toBeNull();
		} finally {
			testDb.cleanup();
		}
	});

	it('reads a login customer id an older setup stored on the integration', async () => {
		const { corsair, testDb } = await createClient({
			accountLoginCustomerId: null,
			legacyIntegrationLoginCustomerId: '888-888-8888',
		});
		try {
			respond(rows);

			await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			const [, init] = fetchMock.mock.calls[0]!;
			expect(new Headers(init!.headers).get('login-customer-id')).toBe(
				'8888888888',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('prefers the account value over the older integration value', async () => {
		const { corsair, testDb } = await createClient({
			accountLoginCustomerId: '7777777777',
			legacyIntegrationLoginCustomerId: '8888888888',
		});
		try {
			respond(rows);

			await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			const [, init] = fetchMock.mock.calls[0]!;
			expect(new Headers(init!.headers).get('login-customer-id')).toBe(
				'7777777777',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries a 429 on a search', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{
					error: { code: 429, message: 'quota', status: 'RESOURCE_EXHAUSTED' },
				},
				429,
			);
			respond(rows);

			const result = await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			expect(result.results).toHaveLength(1);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry a 429 for the exhausted daily quota', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{
					error: {
						code: 429,
						message: 'quota',
						status: 'RESOURCE_EXHAUSTED',
						details: [
							{
								'@type':
									'type.googleapis.com/google.ads.googleads.v26.errors.GoogleAdsFailure',
								errors: [{ errorCode: { quotaError: 'RESOURCE_EXHAUSTED' } }],
							},
						],
					},
				},
				429,
			);

			await expect(
				corsair.googleads.api.reporting.search({
					customerId: '1234567890',
					query,
				}),
			).rejects.toMatchObject({ status: 429 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries a 503 on a search, which is a POST that only reads', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{ error: { code: 503, message: 'unavailable', status: 'UNAVAILABLE' } },
				503,
			);
			respond(rows);

			const result = await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			expect(result.results).toHaveLength(1);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('retries a dropped connection on a search', async () => {
		const { corsair, testDb } = await createClient();
		try {
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
			respond(rows);

			const result = await corsair.googleads.api.reporting.search({
				customerId: '1234567890',
				query,
			});

			expect(result.results).toHaveLength(1);
			expect(fetchMock).toHaveBeenCalledTimes(2);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not replay a mutate after a dropped connection', async () => {
		const { corsair, testDb } = await createClient();
		try {
			fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

			await expect(
				corsair.googleads.api.campaignBudgets.create({
					customerId: '1234567890',
					campaignBudget: { name: 'B', amountMicros: '1000000' },
				}),
			).rejects.toBeDefined();
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not replay a mutate after a 5xx, which may have landed', async () => {
		const { corsair, testDb } = await createClient();
		try {
			respond(
				{ error: { code: 500, message: 'internal', status: 'INTERNAL' } },
				500,
			);

			await expect(
				corsair.googleads.api.campaigns.create({
					customerId: '1234567890',
					campaign: {
						name: 'New',
						advertisingChannelType: 'SEARCH',
						campaignBudget: 'customers/1234567890/campaignBudgets/1',
						containsEuPoliticalAdvertising:
							'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
						manualCpc: {},
					},
				}),
			).rejects.toMatchObject({ status: 500 });
			expect(fetchMock).toHaveBeenCalledTimes(1);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not retry a refused input, because no request is sent', async () => {
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.googleads.api.reporting.search({
					customerId: '1234567890',
					query: '',
				}),
			).rejects.toBeDefined();
			expect(fetchMock).not.toHaveBeenCalled();
		} finally {
			testDb.cleanup();
		}
	});
});
