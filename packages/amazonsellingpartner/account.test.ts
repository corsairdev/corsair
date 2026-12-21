import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { AMAZON_LWA_TOKEN_URL, amazonsellingpartner } from './index';

beforeEach(() => {
	jest.clearAllMocks();
});

const marketplaces = {
	payload: [
		{
			marketplace: {
				countryCode: 'IN',
				defaultCurrencyCode: 'INR',
				defaultLanguageCode: 'en_IN',
				domainName: 'www.amazon.in',
				id: 'A21TJRUUN4KGV',
				name: 'Amazon.in',
			},
			participation: { isParticipating: true, hasSuspendedListings: false },
			storeName: 'Example',
		},
	],
};

function setup() {
	const { db, cleanup } = createTestDatabase();
	const corsair = createCorsair({
		database: db,
		kek: Buffer.alloc(32, 7).toString('base64'),
		multiTenancy: true,
		plugins: [amazonsellingpartner({ authType: 'api_key', region: 'na' })],
	});
	const account = (tenant: string) =>
		corsair.withTenant(tenant, { connectLinks: false }).amazonsellingpartner;
	async function configure(tenant: string, region = 'eu') {
		const seller = account(tenant);
		await seller.keys.issue_new_dek();
		await seller.keys.set_api_key('refresh+' + tenant);
		await seller.keys.set_client_id('id-' + tenant);
		await seller.keys.set_client_secret('secret&' + tenant);
		if (region) await seller.keys.set_region(region);
		return seller;
	}
	return { db, cleanup, configure, account };
}

test('seller-owned apps exchange their own credentials and refresh when a secret or token changes', async () => {
	const { db, cleanup, configure, account } = setup();
	try {
		await createIntegrationAndAccount(db, 'amazonsellingpartner', 'india');
		const india = await configure('india', ' EU ');
		const japan = await configure('japan', 'fe');
		const grants: Record<string, string>[] = [];
		const calls: [string, string | null][] = [];
		jest.mocked(fetch).mockImplementation(async (url, init) => {
			if (url === AMAZON_LWA_TOKEN_URL) {
				expect(init?.method).toBe('POST');
				expect(init?.redirect).toBe('error');
				grants.push(
					Object.fromEntries(new URLSearchParams(String(init?.body))),
				);
				return Response.json({
					access_token: 'access-' + grants.length,
					expires_in: 3600,
				});
			}
			calls.push([
				String(url),
				new Headers(init?.headers).get('x-amz-access-token'),
			]);
			return Response.json(marketplaces);
		});
		await expect(
			india.api.sellers.getMarketplaceParticipations({}),
		).resolves.toEqual(marketplaces);
		await japan.api.sellers.getMarketplaceParticipations({});
		await account('india').api.sellers.getMarketplaceParticipations({});
		await india.keys.set_client_secret('rotated');
		await india.api.sellers.getMarketplaceParticipations({});
		await india.keys.set_api_key('replacement');
		await india.api.sellers.getMarketplaceParticipations({});
		const original = {
			grant_type: 'refresh_token',
			client_id: 'id-india',
			client_secret: 'secret&india',
			refresh_token: 'refresh+india',
		};
		expect(grants).toEqual([
			original,
			{
				...original,
				client_id: 'id-japan',
				client_secret: 'secret&japan',
				refresh_token: 'refresh+japan',
			},
			{ ...original, client_secret: 'rotated' },
			{ ...original, client_secret: 'rotated', refresh_token: 'replacement' },
		]);
		const eu =
			'https://sellingpartnerapi-eu.amazon.com/sellers/v1/marketplaceParticipations';
		expect(calls).toEqual([
			[eu, 'access-1'],
			[eu.replace('-eu.', '-fe.'), 'access-2'],
			[eu, 'access-1'],
			[eu, 'access-3'],
			[eu, 'access-4'],
		]);
	} finally {
		cleanup();
	}
});

test('an invalid, absent or incomplete account never borrows credentials or the default region', async () => {
	const { db, cleanup, configure, account } = setup();
	try {
		await createIntegrationAndAccount(db, 'amazonsellingpartner');
		const seller = await configure('default', '');
		await expect(
			seller.api.sellers.getMarketplaceParticipations({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		await seller.keys.set_region('in');
		await expect(
			seller.api.sellers.getMarketplaceParticipations({}),
		).rejects.toThrow('region must be');
		await expect(
			account('other').api.sellers.getMarketplaceParticipations({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});

test('LWA errors never echo the submitted secret', async () => {
	const { db, cleanup, configure } = setup();
	try {
		await createIntegrationAndAccount(db, 'amazonsellingpartner', 'bad');
		const seller = await configure('bad');
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_grant',
					error_description: 'secret&bad refresh+bad',
				},
				{ status: 400 },
			),
		);
		await expect(
			seller.api.sellers.getMarketplaceParticipations({}),
		).rejects.toThrow(
			/^Amazon LWA 400: check the LWA client ID, client secret and seller refresh token$/,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});

test('a revoked token triggers one fresh exchange and grantless calls only send the app credentials', async () => {
	const { db, cleanup, configure } = setup();
	try {
		await createIntegrationAndAccount(db, 'amazonsellingpartner', 'retry');
		const seller = await configure('retry');
		const refused = {
			errors: [
				{
					code: 'Unauthorized',
					message: 'Access to requested resource is denied.',
					details:
						'The access token you provided is revoked, malformed or invalid.',
				},
			],
		};
		const send = jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ access_token: 'revoked' }))
			.mockResolvedValueOnce(Response.json(refused, { status: 403 }))
			.mockResolvedValueOnce(Response.json({ access_token: 'fresh' }))
			.mockResolvedValueOnce(Response.json(marketplaces))
			.mockResolvedValueOnce(Response.json({ access_token: 'app' }))
			.mockResolvedValueOnce(Response.json({ payload: [] }));
		await seller.api.sellers.getMarketplaceParticipations({});
		await seller.api.notifications.getDestinations({});
		expect(
			send.mock.calls
				.filter(([url]) => url !== AMAZON_LWA_TOKEN_URL)
				.map(([, init]) =>
					new Headers(init?.headers).get('x-amz-access-token'),
				),
		).toEqual(['revoked', 'fresh', 'app']);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(send.mock.calls[4]?.[1]?.body)),
			),
		).toEqual({
			grant_type: 'client_credentials',
			scope: 'sellingpartnerapi::notifications',
			client_id: 'id-retry',
			client_secret: 'secret&retry',
		});
	} finally {
		cleanup();
	}
});
