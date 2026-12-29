import { resolveZohoBooksRegion, zohoBooksRegionFromApiDomain } from './client';
import { zohoBooksEndpointsNested } from './endpoints/generated';
import { zohoBooksAuthConfig, zohobooks } from './index';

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

function keyBuilderOf(plugin: ReturnType<typeof zohobooks>): KeyBuilder {
	// Safe: each branch reads only the fields its test context type lists; the
	// real context type also carries key managers these cases leave out.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

let urls: string[] = [];

beforeEach(() => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		urls.push(String(input));
		return new Response(
			JSON.stringify({ code: 0, message: 'success', organizations: [] }),
			{ status: 200, headers: { 'content-type': 'application/json' } },
		);
	});
});

afterEach(() => {
	jest.restoreAllMocks();
});

/** Lists organizations with the account's stored `api_domain`: a value, nothing, or a failing read. */
async function listOrganizationsUrl(
	options: { region?: 'us' | 'eu' | 'in' | 'jp' },
	apiDomain: string | null | Error,
): Promise<string | undefined> {
	urls = [];
	await zohoBooksEndpointsNested.organizations.listOrganizations(
		{
			key: 'test-access-token',
			options,
			$getAccountId: async () => 'acct',
			keys: {
				get_api_domain: async () => {
					if (apiDomain instanceof Error) throw apiDomain;
					return apiDomain;
				},
			},
		},
		{},
	);
	return urls[0];
}

describe('zohobooks managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohoBooksAuthConfig.oauth_2.account).toEqual(['api_domain']);
		expect(zohoBooksAuthConfig.managed.account).toEqual(['api_domain']);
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
			keyBuilderOf(zohobooks({ authType: 'managed' }))(context, 'endpoint'),
		).resolves.toBe('managed-token');
		expect(typeof context._refreshAuth).toBe('function');
	});

	it('names the missing Hub config', async () => {
		await expect(
			keyBuilderOf(zohobooks({ authType: 'managed' }))(
				{ authType: 'managed', options: {}, tenantId: 't', keys: {} },
				'endpoint',
			),
		).rejects.toThrow('[auth-missing:zohobooks:managed]');
	});
});

describe('zohobooks data center from the stored api_domain', () => {
	it('maps only https zohoapis hosts of a known data center', () => {
		expect(zohoBooksRegionFromApiDomain('https://www.zohoapis.in')).toBe('in');
		expect(zohoBooksRegionFromApiDomain('https://www.zohoapis.ae')).toBe('ae');
		expect(
			zohoBooksRegionFromApiDomain('https://evil.example'),
		).toBeUndefined();
		expect(
			zohoBooksRegionFromApiDomain('http://www.zohoapis.in'),
		).toBeUndefined();
		expect(
			zohoBooksRegionFromApiDomain('https://www.zohoapis.in.evil.example'),
		).toBeUndefined();
	});

	it('calls the data center the account signed in to', async () => {
		await expect(
			listOrganizationsUrl({}, 'https://www.zohoapis.in'),
		).resolves.toBe('https://www.zohoapis.in/books/v3/organizations');
	});

	it('wins over the region option', async () => {
		await expect(
			listOrganizationsUrl({ region: 'eu' }, 'https://www.zohoapis.in'),
		).resolves.toBe('https://www.zohoapis.in/books/v3/organizations');
	});

	it('ignores a stored value that is not a Zoho API host', async () => {
		await expect(
			listOrganizationsUrl({}, 'https://evil.example'),
		).resolves.toBe('https://www.zohoapis.com/books/v3/organizations');
		await expect(
			listOrganizationsUrl({ region: 'jp' }, 'https://evil.example'),
		).resolves.toBe('https://www.zohoapis.jp/books/v3/organizations');
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			resolveZohoBooksRegion({
				options: {},
				keys: {
					get_api_domain: () => Promise.reject(new Error('database down')),
				},
			}),
		).rejects.toThrow('database down');
		await expect(
			listOrganizationsUrl({}, new Error('database unavailable')),
		).rejects.toThrow('database unavailable');
		expect(urls).toEqual([]);
	});

	it('falls back for a blank stored value', async () => {
		await expect(listOrganizationsUrl({ region: 'jp' }, '   ')).resolves.toBe(
			'https://www.zohoapis.jp/books/v3/organizations',
		);
	});

	it('uses the region option for older connections with none stored', async () => {
		await expect(listOrganizationsUrl({ region: 'eu' }, null)).resolves.toBe(
			'https://www.zohoapis.eu/books/v3/organizations',
		);
	});

	it('reads the api.zoho.<tld> shape as its data center', async () => {
		expect(zohoBooksRegionFromApiDomain('https://api.zoho.eu')).toBe('eu');
		expect(zohoBooksRegionFromApiDomain('https://api.zohocloud.ca')).toBe('ca');
		await expect(listOrganizationsUrl({}, 'https://api.zoho.eu')).resolves.toBe(
			'https://www.zohoapis.eu/books/v3/organizations',
		);
	});

	it('knows the UK data center', async () => {
		expect(zohoBooksRegionFromApiDomain('https://www.zohoapis.uk')).toBe('uk');
		await expect(
			listOrganizationsUrl({}, 'https://www.zohoapis.uk'),
		).resolves.toBe('https://www.zohoapis.uk/books/v3/organizations');
		expect(zohobooks({ region: 'uk' }).oauthConfig?.tokenUrl).toBe(
			'https://accounts.zoho.uk/oauth/v2/token',
		);
	});

	it.each([
		['https://www.zohoapis.ae', 'ae'],
		['https://api.zoho.ae', 'ae'],
		['https://www.zohoapis.sg', 'sg'],
		['https://api.zoho.sg', 'sg'],
	] as const)('maps %s to the %s data center', async (apiDomain, region) => {
		expect(zohoBooksRegionFromApiDomain(apiDomain)).toBe(region);
		await expect(listOrganizationsUrl({}, apiDomain)).resolves.toBe(
			`https://www.zohoapis.${region}/books/v3/organizations`,
		);
		expect(zohobooks({ region }).oauthConfig?.tokenUrl).toBe(
			`https://accounts.zoho.${region}/oauth/v2/token`,
		);
	});

	it('reads api.zoho.ca as Canada next to api.zohocloud.ca', () => {
		expect(zohoBooksRegionFromApiDomain('https://api.zoho.ca')).toBe('ca');
	});
});

describe('zohobooks oauth_2 refresh with the client secret held locally', () => {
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
			keyBuilderOf(zohobooks())(expiredOAuthContext(apiDomain), 'endpoint'),
		).resolves.toBe('fresh-token');
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(tokenUrl);
	});
});
