import {
	resolveZohoInvoiceRegion,
	zohoInvoiceRegionFromApiDomain,
} from './client';
import { zohoInvoiceAuthConfig, zohoinvoice } from './index';

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

/** What a managed key builder reads, plus the refresh hook it adds. */
type ManagedKeyContext = {
	authType: 'managed';
	options: object;
	tenantId: string;
	keys: object;
	hub?: typeof hub;
	_refreshAuth?: () => Promise<string>;
};

/** What the oauth_2 key builder reads to refresh an expired token locally. */
type OAuthKeyContext = {
	authType: 'oauth_2';
	options: object;
	tenantId: string;
	keys: {
		get_integration_credentials: () => Promise<{
			client_id: string;
			client_secret: string;
		}>;
		get_access_token: () => Promise<string>;
		get_expires_at: () => Promise<string>;
		get_refresh_token: () => Promise<string>;
		get_api_domain: () => Promise<string | null>;
		set_access_token: (value: string) => Promise<void>;
		set_expires_at: (value: string) => Promise<void>;
		set_refresh_token: (value: string) => Promise<void>;
		set_scope: (value: string) => Promise<void>;
	};
};

/** An oauth_2 account with the client secret held locally and an expired token. */
function expiredOAuthContext(
	apiDomain: string | null,
	options: object = {},
): OAuthKeyContext {
	return {
		authType: 'oauth_2',
		options,
		tenantId: 'tenant-1',
		keys: {
			get_integration_credentials: async () => ({
				client_id: 'id',
				client_secret: 'secret',
			}),
			get_access_token: async () => 'old-token',
			get_expires_at: async () => '1',
			get_refresh_token: async () => 'refresh',
			get_api_domain: async () => apiDomain,
			set_access_token: async () => undefined,
			set_expires_at: async () => undefined,
			set_refresh_token: async () => undefined,
			set_scope: async () => undefined,
		},
	};
}

type KeyBuilder = (
	ctx: ManagedKeyContext | OAuthKeyContext,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof zohoinvoice>): KeyBuilder {
	// Safe: each branch reads only the fields its test context type lists; the
	// real context type also carries key managers these cases leave out.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

let urls: string[] = [];

beforeEach(() => {
	urls = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const url = String(input);
		urls.push(url);
		const body = url.includes('/organizations')
			? {
					code: 0,
					message: 'success',
					organizations: [{ organization_id: '111', is_default_org: true }],
				}
			: { code: 0, message: 'success', contacts: [] };
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
});

afterEach(() => {
	jest.restoreAllMocks();
});

/**
 * Lists customers for an account with no saved organization and the given
 * stored `api_domain` (a value, nothing, or a failing read), so the call looks
 * the organization up first. Returns every URL called.
 */
async function listCustomersUrls(
	options: { region?: 'us' | 'eu' | 'in' | 'jp'; key?: string },
	apiDomain: string | null | Error,
): Promise<string[]> {
	urls = [];
	const plugin = zohoinvoice(options);
	await plugin.endpoints!.customers.list(
		{
			key: 'test-token',
			options: { authType: 'oauth_2', ...options },
			$getAccountId: async () => 'acct',
			keys: {
				get_organization_id: async () => null,
				set_organization_id: async () => undefined,
				get_api_domain: async () => {
					if (apiDomain instanceof Error) throw apiDomain;
					return apiDomain;
				},
			},
		} as never,
		{},
	);
	return urls;
}

describe('zohoinvoice managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohoInvoiceAuthConfig.oauth_2.account).toContain('api_domain');
		expect(zohoInvoiceAuthConfig.managed.account).toContain('api_domain');
		expect(zohoInvoiceAuthConfig.managed.account).toContain('organization_id');
	});

	it('returns the Hub-managed access token', async () => {
		const context: ManagedKeyContext = {
			authType: 'managed',
			options: {},
			tenantId: 'tenant-1',
			keys: {
				get_access_token: async () => 'managed-token',
				get_expires_at: async () => inAnHour(),
				get_refresh_token: async () => 'managed-refresh',
			},
			hub,
		};
		await expect(
			keyBuilderOf(zohoinvoice({ authType: 'managed' }))(context, 'endpoint'),
		).resolves.toBe('managed-token');
		expect(typeof context._refreshAuth).toBe('function');
	});

	it('names the missing Hub config', async () => {
		await expect(
			keyBuilderOf(zohoinvoice({ authType: 'managed' }))(
				{ authType: 'managed', options: {}, tenantId: 't', keys: {} },
				'endpoint',
			),
		).rejects.toThrow('[auth-missing:zohoinvoice:managed]');
	});
});

describe('zohoinvoice data center from the stored api_domain', () => {
	it('maps only https zohoapis hosts of a known data center', () => {
		expect(zohoInvoiceRegionFromApiDomain('https://www.zohoapis.in')).toBe(
			'in',
		);
		expect(
			zohoInvoiceRegionFromApiDomain('https://evil.example'),
		).toBeUndefined();
		expect(
			zohoInvoiceRegionFromApiDomain('http://www.zohoapis.in'),
		).toBeUndefined();
	});

	it('sends the organization lookup and the call to the account data center', async () => {
		await expect(
			listCustomersUrls({}, 'https://www.zohoapis.in'),
		).resolves.toEqual([
			'https://www.zohoapis.in/invoice/v3/organizations',
			'https://www.zohoapis.in/invoice/v3/contacts',
		]);
	});

	it('wins over the region option', async () => {
		const sent = await listCustomersUrls(
			{ region: 'eu' },
			'https://www.zohoapis.in',
		);
		expect(sent[1]).toBe('https://www.zohoapis.in/invoice/v3/contacts');
	});

	it('ignores a stored value that is not a Zoho API host', async () => {
		const toUs = await listCustomersUrls({}, 'https://evil.example');
		expect(toUs[1]).toBe('https://www.zohoapis.com/invoice/v3/contacts');
		const toJapan = await listCustomersUrls(
			{ region: 'jp' },
			'https://evil.example',
		);
		expect(toJapan[1]).toBe('https://www.zohoapis.jp/invoice/v3/contacts');
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			resolveZohoInvoiceRegion({
				options: {},
				keys: {
					get_api_domain: () => Promise.reject(new Error('database down')),
				},
			}),
		).rejects.toThrow('database down');
		await expect(
			listCustomersUrls({}, new Error('database unavailable')),
		).rejects.toThrow('database unavailable');
		expect(urls).toEqual([]);
	});

	it('falls back for a blank stored value', async () => {
		const sent = await listCustomersUrls({ region: 'jp' }, '   ');
		expect(sent[1]).toBe('https://www.zohoapis.jp/invoice/v3/contacts');
	});

	it('uses the region option for older connections with none stored', async () => {
		const sent = await listCustomersUrls({ region: 'eu' }, null);
		expect(sent[1]).toBe('https://www.zohoapis.eu/invoice/v3/contacts');
	});

	it('reads the api.zoho.<tld> shape as its data center', async () => {
		expect(zohoInvoiceRegionFromApiDomain('https://api.zoho.eu')).toBe('eu');
		expect(zohoInvoiceRegionFromApiDomain('https://api.zohocloud.ca')).toBe(
			'ca',
		);
		const sent = await listCustomersUrls({}, 'https://api.zoho.eu');
		expect(sent[1]).toBe('https://www.zohoapis.eu/invoice/v3/contacts');
	});

	it('knows the UK data center', async () => {
		expect(zohoInvoiceRegionFromApiDomain('https://www.zohoapis.uk')).toBe(
			'uk',
		);
		const sent = await listCustomersUrls({}, 'https://www.zohoapis.uk');
		expect(sent[1]).toBe('https://www.zohoapis.uk/invoice/v3/contacts');
		expect(zohoinvoice({ region: 'uk' }).oauthConfig?.tokenUrl).toBe(
			'https://accounts.zoho.uk/oauth/v2/token',
		);
	});

	it.each([
		['https://www.zohoapis.ae', 'ae'],
		['https://api.zoho.ae', 'ae'],
		['https://www.zohoapis.sg', 'sg'],
		['https://api.zoho.sg', 'sg'],
	] as const)('maps %s to the %s data center', async (apiDomain, region) => {
		expect(zohoInvoiceRegionFromApiDomain(apiDomain)).toBe(region);
		const sent = await listCustomersUrls({}, apiDomain);
		expect(sent[1]).toBe(`https://www.zohoapis.${region}/invoice/v3/contacts`);
		expect(zohoinvoice({ region }).oauthConfig?.tokenUrl).toBe(
			`https://accounts.zoho.${region}/oauth/v2/token`,
		);
	});

	it('reads api.zoho.ca as Canada next to api.zohocloud.ca', () => {
		expect(zohoInvoiceRegionFromApiDomain('https://api.zoho.ca')).toBe('ca');
	});

	it('keeps an explicit key on its region, ignoring the stored data center', async () => {
		const sent = await listCustomersUrls(
			{ key: 'static-token', region: 'eu' },
			'https://www.zohoapis.in',
		);
		expect(sent).toEqual([
			'https://www.zohoapis.eu/invoice/v3/organizations',
			'https://www.zohoapis.eu/invoice/v3/contacts',
		]);
	});

	it('reads the stored data center once for the organization lookup and the call', async () => {
		// A second read would fail the call.
		const getApiDomain = jest
			.fn()
			.mockResolvedValueOnce('https://www.zohoapis.in')
			.mockRejectedValue(new Error('database unavailable'));
		urls = [];
		await zohoinvoice().endpoints!.customers.list(
			{
				key: 'test-token',
				options: { authType: 'oauth_2' },
				$getAccountId: async () => 'acct',
				keys: {
					get_organization_id: async () => null,
					set_organization_id: async () => undefined,
					get_api_domain: getApiDomain,
				},
			} as never,
			{},
		);
		expect(urls).toEqual([
			'https://www.zohoapis.in/invoice/v3/organizations',
			'https://www.zohoapis.in/invoice/v3/contacts',
		]);
		expect(getApiDomain).toHaveBeenCalledTimes(1);
	});
});

describe('zohoinvoice oauth_2 refresh with the client secret held locally', () => {
	it.each([
		['https://www.zohoapis.eu', 'https://accounts.zoho.eu/oauth/v2/token'],
		['https://api.zoho.eu', 'https://accounts.zoho.eu/oauth/v2/token'],
		['https://www.zohoapis.ca', 'https://accounts.zohocloud.ca/oauth/v2/token'],
		[null, 'https://accounts.zoho.com/oauth/v2/token'],
	])('refreshes a token stored with %s at %s', async (apiDomain, tokenUrl) => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				new Response(
					JSON.stringify({ access_token: 'fresh-token', expires_in: 3600 }),
					{ status: 200, headers: { 'content-type': 'application/json' } },
				),
			);
		await expect(
			keyBuilderOf(zohoinvoice())(expiredOAuthContext(apiDomain), 'endpoint'),
		).resolves.toBe('fresh-token');
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(tokenUrl);
	});
});
