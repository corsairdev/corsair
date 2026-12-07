import {
	regionFromZohoApiDomain,
	zohoApiBase,
	zohoOAuthTokenUrl,
} from './client';
import { zohoMailAuthConfig, zohomail } from './index';

const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'sec',
};

const inAnHour = () => String(Math.floor(Date.now() / 1000) + 3600);

function jsonResponse(body: object) {
	return {
		ok: true,
		status: 200,
		statusText: 'OK',
		headers: new Headers({ 'content-type': 'application/json' }),
		text: async () => JSON.stringify(body),
		json: async () => body,
	};
}

describe('zohomail managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohoMailAuthConfig.oauth_2.account).toContain('api_domain');
		expect(zohoMailAuthConfig.managed.account).toContain('api_domain');
	});

	it('returns the Hub-managed access token', async () => {
		const plugin = zohomail({ authType: 'managed' });
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'managed',
			options: plugin.options,
			tenantId: 'tenant-1',
			keys: {
				get_access_token: async () => 'managed-token',
				get_expires_at: async () => inAnHour(),
				get_refresh_token: async () => 'managed-refresh',
			},
			hub,
			// Safe: the managed branch reads only these fields; the real context
			// type also needs oauth_2 key managers this case leaves out.
		} as unknown as Ctx;

		await expect(plugin.keyBuilder!(ctx, 'endpoint')).resolves.toBe(
			'managed-token',
		);
	});
});

describe('zohomail hosts', () => {
	it('maps a token api_domain to its data center', () => {
		expect(regionFromZohoApiDomain('https://www.zohoapis.in')).toBe('in');
		expect(regionFromZohoApiDomain('https://www.zohoapis.com.au/')).toBe('au');
		expect(regionFromZohoApiDomain('https://www.zohoapis.ca')).toBe('ca');
		expect(regionFromZohoApiDomain('https://www.zohoapis.com')).toBe('us');
		expect(regionFromZohoApiDomain('https://evil.example')).toBeUndefined();
		expect(regionFromZohoApiDomain('http://www.zohoapis.in')).toBeUndefined();
		expect(
			regionFromZohoApiDomain('https://www.zohoapis.in.evil.example'),
		).toBeUndefined();
		expect(regionFromZohoApiDomain('not a url')).toBeUndefined();
	});

	it("uses Zoho Mail's documented hosts for Canada, UAE and Saudi Arabia", () => {
		expect(zohoApiBase('ca')).toBe('https://mail.zohocloud.ca/api');
		expect(zohoApiBase('ae')).toBe('https://mail.zoho.ae/api');
		expect(zohoApiBase('sa')).toBe('https://mail.zoho.sa/api');
		expect(zohoOAuthTokenUrl('ca')).toBe(
			'https://accounts.zohocloud.ca/oauth/v2/token',
		);
	});
});

describe('zohomail data center from the stored api_domain', () => {
	const originalFetch = globalThis.fetch;

	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	async function listFoldersUrl(
		options: Parameters<typeof zohomail>[0],
		apiDomain: string | null | Error,
	): Promise<string> {
		globalThis.fetch = jest
			.fn()
			.mockResolvedValue(jsonResponse({ data: [] })) as never;
		const plugin = zohomail(options);
		await plugin.endpoints!.folders.list(
			{
				key: 'token',
				options: { authType: 'oauth_2', ...options },
				keys: {
					get_api_domain: async () => {
						if (apiDomain instanceof Error) throw apiDomain;
						return apiDomain;
					},
				},
				db: {},
				$getAccountId: async () => 'acct',
				database: { logEvent: jest.fn().mockResolvedValue({}) },
			} as never,
			{ accountId: '42' },
		);
		return String(jest.mocked(globalThis.fetch).mock.calls[0]?.[0]);
	}

	it("calls the mail host of the account's data center", async () => {
		await expect(listFoldersUrl({}, 'https://www.zohoapis.in')).resolves.toBe(
			'https://mail.zoho.in/api/accounts/42/folders',
		);
		await expect(listFoldersUrl({}, 'https://www.zohoapis.ca')).resolves.toBe(
			'https://mail.zohocloud.ca/api/accounts/42/folders',
		);
	});

	it('wins over the region option', async () => {
		await expect(
			listFoldersUrl({ region: 'eu' }, 'https://www.zohoapis.in'),
		).resolves.toBe('https://mail.zoho.in/api/accounts/42/folders');
	});

	it('ignores a stored value that is not a Zoho API host', async () => {
		await expect(listFoldersUrl({}, 'https://evil.example')).resolves.toBe(
			'https://mail.zoho.com/api/accounts/42/folders',
		);
		await expect(
			listFoldersUrl({ region: 'jp' }, 'https://evil.example'),
		).resolves.toBe('https://mail.zoho.jp/api/accounts/42/folders');
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			listFoldersUrl({}, new Error('database unavailable')),
		).rejects.toThrow('database unavailable');
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});

	it('falls back for a blank stored value', async () => {
		await expect(listFoldersUrl({ region: 'eu' }, '   ')).resolves.toBe(
			'https://mail.zoho.eu/api/accounts/42/folders',
		);
	});

	it('uses the region option for older connections with none stored', async () => {
		await expect(listFoldersUrl({ region: 'eu' }, null)).resolves.toBe(
			'https://mail.zoho.eu/api/accounts/42/folders',
		);
	});

	it('reads the api.zoho.<tld> shape as its data center', async () => {
		expect(regionFromZohoApiDomain('https://api.zoho.eu')).toBe('eu');
		expect(regionFromZohoApiDomain('https://api.zohocloud.ca')).toBe('ca');
		await expect(listFoldersUrl({}, 'https://api.zoho.eu')).resolves.toBe(
			'https://mail.zoho.eu/api/accounts/42/folders',
		);
	});

	it('knows the UK data center', async () => {
		expect(regionFromZohoApiDomain('https://www.zohoapis.uk')).toBe('uk');
		await expect(listFoldersUrl({}, 'https://www.zohoapis.uk')).resolves.toBe(
			'https://mail.zoho.uk/api/accounts/42/folders',
		);
		expect(zohoOAuthTokenUrl('uk')).toBe(
			'https://accounts.zoho.uk/oauth/v2/token',
		);
	});

	it.each([
		['https://www.zohoapis.ae', 'ae'],
		['https://api.zoho.ae', 'ae'],
		['https://www.zohoapis.sg', 'sg'],
		['https://api.zoho.sg', 'sg'],
	] as const)('maps %s to the %s data center', async (apiDomain, region) => {
		expect(regionFromZohoApiDomain(apiDomain)).toBe(region);
		await expect(listFoldersUrl({}, apiDomain)).resolves.toBe(
			`https://mail.zoho.${region}/api/accounts/42/folders`,
		);
		expect(zohoOAuthTokenUrl(region)).toBe(
			`https://accounts.zoho.${region}/oauth/v2/token`,
		);
	});

	it('reads api.zoho.ca as Canada next to api.zohocloud.ca', () => {
		expect(regionFromZohoApiDomain('https://api.zoho.ca')).toBe('ca');
	});

	it('keeps an explicit key on its region, ignoring the stored data center', async () => {
		await expect(
			listFoldersUrl(
				{ key: 'static-token', region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://mail.zoho.eu/api/accounts/42/folders');
	});

	it('reads the stored data center once for the account, folder and message requests', async () => {
		globalThis.fetch = jest.fn().mockImplementation(async (url: string) => {
			const path = new URL(String(url)).pathname;
			if (path === '/api/accounts')
				return jsonResponse({ data: [{ accountId: '42' }] });
			if (path.endsWith('/folders'))
				return jsonResponse({ data: [{ folderId: '7', folderType: 'Inbox' }] });
			return jsonResponse({ data: [] });
		}) as never;
		// A second read would fail the call.
		const getApiDomain = jest
			.fn()
			.mockResolvedValueOnce('https://www.zohoapis.in')
			.mockRejectedValue(new Error('database unavailable'));
		await zohomail().endpoints!.messages.list(
			{
				key: 'token',
				options: { authType: 'oauth_2' },
				keys: { get_api_domain: getApiDomain },
				db: {},
				$getAccountId: async () => 'acct',
				database: { logEvent: jest.fn().mockResolvedValue({}) },
			} as never,
			{},
		);
		const urls = jest
			.mocked(globalThis.fetch)
			.mock.calls.map((call) => String(call[0]));
		expect(urls).toHaveLength(3);
		for (const url of urls) {
			expect(url.startsWith('https://mail.zoho.in/api/')).toBe(true);
		}
		expect(getApiDomain).toHaveBeenCalledTimes(1);
	});
});

describe('zohomail oauth_2 refresh with the client secret held locally', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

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
		const plugin = zohomail();
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'oauth_2',
			options: {},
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
			// Safe: the oauth_2 branch reads only these fields; the real context
			// type also carries key managers this case leaves out.
		} as unknown as Ctx;
		await expect(plugin.keyBuilder!(ctx, 'endpoint')).resolves.toBe(
			'fresh-token',
		);
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(tokenUrl);
	});
});
