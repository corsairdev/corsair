import { resolveZohoCrmRegion, zohocrmRegionFromApiDomain } from './client';
import { zohocrmEndpointsNested } from './endpoints/catalog';
import type { ZohoCrmContext } from './index';
import { zohocrm, zohocrmAuthConfig } from './index';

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

function keyBuilderOf(plugin: ReturnType<typeof zohocrm>): KeyBuilder {
	// Safe: each branch reads only the fields its test context type lists; the
	// real context type also carries key managers these cases leave out.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

let urls: string[] = [];

beforeEach(() => {
	urls = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		urls.push(String(input));
		return new Response(JSON.stringify({}), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
});

afterEach(() => {
	jest.restoreAllMocks();
});

/** A test context with the account's stored `api_domain`: a value, nothing, or a failing read. */
function ctx(
	options: Record<string, string>,
	apiDomain: string | null | Error,
): ZohoCrmContext {
	return {
		$getAccountId: () => Promise.resolve('test-account'),
		key: '1000.test_access_token',
		options,
		keys: {
			get_api_domain: async () => {
				if (apiDomain instanceof Error) throw apiDomain;
				return apiDomain;
			},
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ZohoCrmContext;
}

async function listApisUrl(
	options: Record<string, string>,
	apiDomain: string | null | Error,
): Promise<string | undefined> {
	urls = [];
	await zohocrmEndpointsNested.apis.list(ctx(options, apiDomain), {});
	return urls[0];
}

describe('zohocrm managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohocrmAuthConfig.oauth_2.account).toEqual(['api_domain']);
		expect(zohocrmAuthConfig.managed.account).toEqual(['api_domain']);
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
			keyBuilderOf(zohocrm({ authType: 'managed' }))(context, 'endpoint'),
		).resolves.toBe('managed-token');
		expect(typeof context._refreshAuth).toBe('function');
	});

	it('names the missing Hub config', async () => {
		await expect(
			keyBuilderOf(zohocrm({ authType: 'managed' }))(
				{ authType: 'managed', options: {}, tenantId: 't', keys: {} },
				'endpoint',
			),
		).rejects.toThrow('[auth-missing:zohocrm:managed]');
	});
});

describe('zohocrm data center from the stored api_domain', () => {
	it('maps only https zohoapis hosts of a known data center', () => {
		expect(zohocrmRegionFromApiDomain('https://www.zohoapis.in')).toBe('in');
		expect(zohocrmRegionFromApiDomain('https://www.zohoapis.com.cn')).toBe(
			'cn',
		);
		expect(zohocrmRegionFromApiDomain('https://evil.example')).toBeUndefined();
		expect(
			zohocrmRegionFromApiDomain('http://www.zohoapis.in'),
		).toBeUndefined();
		expect(
			zohocrmRegionFromApiDomain('https://www.zohoapis.in.evil.example'),
		).toBeUndefined();
	});

	it('calls the data center the account signed in to', async () => {
		await expect(listApisUrl({}, 'https://www.zohoapis.in')).resolves.toBe(
			'https://www.zohoapis.in/crm/v8/__apis',
		);
	});

	it('wins over the region option', async () => {
		await expect(
			listApisUrl({ region: 'eu' }, 'https://www.zohoapis.in'),
		).resolves.toBe('https://www.zohoapis.in/crm/v8/__apis');
	});

	it("sends uploads to the same data center's upload host", async () => {
		await zohocrmEndpointsNested.bulkWrite.uploadFile(
			ctx({}, 'https://www.zohoapis.ca'),
			{
				file: {
					base64: 'SGVsbG8gZnJvbSBDb3JzYWly',
					filename: 'notes.txt',
					contentType: 'text/plain',
				},
			} as never,
		);
		expect(urls[0]).toBe('https://upload.zohocloud.ca/crm/v8/upload');
	});

	it('ignores a stored value that is not a Zoho API host', async () => {
		await expect(listApisUrl({}, 'https://evil.example')).resolves.toBe(
			'https://www.zohoapis.com/crm/v8/__apis',
		);
		await expect(
			listApisUrl({ region: 'jp' }, 'https://evil.example'),
		).resolves.toBe('https://www.zohoapis.jp/crm/v8/__apis');
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			resolveZohoCrmRegion({
				options: {},
				keys: {
					get_api_domain: () => Promise.reject(new Error('database down')),
				},
			}),
		).rejects.toThrow('database down');
		await expect(
			listApisUrl({}, new Error('database unavailable')),
		).rejects.toThrow('database unavailable');
		expect(urls).toEqual([]);
	});

	it('falls back for a blank stored value', async () => {
		await expect(listApisUrl({ region: 'jp' }, '   ')).resolves.toBe(
			'https://www.zohoapis.jp/crm/v8/__apis',
		);
	});

	it('uses the region option for older connections with none stored', async () => {
		await expect(listApisUrl({ region: 'au' }, null)).resolves.toBe(
			'https://www.zohoapis.com.au/crm/v8/__apis',
		);
	});

	it('lets the baseUrl option win over the stored value', async () => {
		await expect(
			listApisUrl(
				{ baseUrl: 'https://proxy.example.com' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://proxy.example.com/crm/v8/__apis');
	});

	it('reads the api.zoho.<tld> shape as its data center', async () => {
		expect(zohocrmRegionFromApiDomain('https://api.zoho.eu')).toBe('eu');
		expect(zohocrmRegionFromApiDomain('https://api.zohocloud.ca')).toBe('ca');
		await expect(listApisUrl({}, 'https://api.zoho.eu')).resolves.toBe(
			'https://www.zohoapis.eu/crm/v8/__apis',
		);
	});

	it('knows the UK data center', async () => {
		expect(zohocrmRegionFromApiDomain('https://www.zohoapis.uk')).toBe('uk');
		await expect(listApisUrl({}, 'https://www.zohoapis.uk')).resolves.toBe(
			'https://www.zohoapis.uk/crm/v8/__apis',
		);
		await expect(listApisUrl({ region: 'uk' }, null)).resolves.toBe(
			'https://www.zohoapis.uk/crm/v8/__apis',
		);
		expect(zohocrm({ region: 'uk' }).oauthConfig?.tokenUrl).toBe(
			'https://accounts.zoho.uk/oauth/v2/token',
		);
	});

	it.each([
		['https://www.zohoapis.ae', 'ae'],
		['https://api.zoho.ae', 'ae'],
		['https://www.zohoapis.sg', 'sg'],
		['https://api.zoho.sg', 'sg'],
	] as const)('maps %s to the %s data center', async (apiDomain, region) => {
		expect(zohocrmRegionFromApiDomain(apiDomain)).toBe(region);
		await expect(listApisUrl({}, apiDomain)).resolves.toBe(
			`https://www.zohoapis.${region}/crm/v8/__apis`,
		);
		expect(zohocrm({ region }).oauthConfig?.tokenUrl).toBe(
			`https://accounts.zoho.${region}/oauth/v2/token`,
		);
	});

	it('reads api.zoho.ca as Canada next to api.zohocloud.ca', () => {
		expect(zohocrmRegionFromApiDomain('https://api.zoho.ca')).toBe('ca');
	});

	it('keeps an explicit key on its region, ignoring the stored data center', async () => {
		await expect(
			listApisUrl(
				{ key: 'static-token', region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://www.zohoapis.eu/crm/v8/__apis');
	});
});

describe('zohocrm oauth_2 refresh with the client secret held locally', () => {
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
			keyBuilderOf(zohocrm())(expiredOAuthContext(apiDomain), 'endpoint'),
		).resolves.toBe('fresh-token');
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(tokenUrl);
	});
});
