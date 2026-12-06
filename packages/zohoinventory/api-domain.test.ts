import { zohoInventoryAuthConfig, zohoinventory } from './index';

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

/** The account's stored `api_domain`: a value, nothing, or a read that fails. */
function storedKeys(apiDomain: string | null | Error) {
	return {
		get_api_domain: async () => {
			if (apiDomain instanceof Error) throw apiDomain;
			return apiDomain;
		},
	};
}

function endpointCtx(
	options: Parameters<typeof zohoinventory>[0],
	apiDomain: string | null | Error,
) {
	return {
		key: 'token',
		options: { authType: 'oauth_2', ...options },
		keys: storedKeys(apiDomain),
		db: {},
		$getAccountId: async () => 'acct',
		database: { logEvent: jest.fn().mockResolvedValue({}) },
	};
}

describe('zohoinventory managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohoInventoryAuthConfig.oauth_2.account).toContain('api_domain');
		expect(zohoInventoryAuthConfig.managed.account).toContain('api_domain');
	});

	it('returns the Hub-managed access token', async () => {
		const plugin = zohoinventory({ authType: 'managed' });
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
		expect(
			typeof (ctx as { _refreshAuth?: () => Promise<string> })._refreshAuth,
		).toBe('function');
	});

	it('names the missing Hub config', async () => {
		const plugin = zohoinventory({ authType: 'managed' });
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'managed',
			options: plugin.options,
			tenantId: 'tenant-1',
			keys: {},
			// Safe: see the case above; with no hub the branch stops before keys.
		} as unknown as Ctx;

		await expect(plugin.keyBuilder!(ctx, 'endpoint')).rejects.toThrow(
			'[auth-missing:zohoinventory:managed]',
		);
	});
});

describe('zohoinventory data center from the stored api_domain', () => {
	const originalFetch = globalThis.fetch;

	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	async function listItemsUrl(
		options: Parameters<typeof zohoinventory>[0],
		apiDomain: string | null | Error,
	): Promise<string> {
		globalThis.fetch = jest
			.fn()
			.mockResolvedValue(jsonResponse({ code: 0, items: [] })) as never;
		const plugin = zohoinventory(options);
		await plugin.endpoints!.items.list(
			endpointCtx(options, apiDomain) as never,
			{ organization_id: '1' },
		);
		return String(jest.mocked(globalThis.fetch).mock.calls[0]?.[0]);
	}

	it('calls the data center the account signed in to', async () => {
		await expect(listItemsUrl({}, 'https://www.zohoapis.in')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.in\/inventory\/v1\/items\?/,
		);
	});

	it('wins over the region option', async () => {
		await expect(
			listItemsUrl({ region: 'eu' }, 'https://www.zohoapis.in'),
		).resolves.toMatch(/^https:\/\/www\.zohoapis\.in\/inventory\/v1\/items\?/);
	});

	it('ignores a stored value outside the zohoapis allow-list', async () => {
		await expect(listItemsUrl({}, 'https://evil.example')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.com\/inventory\/v1\/items\?/,
		);
		await expect(listItemsUrl({}, 'http://www.zohoapis.in')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.com\/inventory\/v1\/items\?/,
		);
		await expect(
			listItemsUrl({ region: 'jp' }, 'https://evil.example'),
		).resolves.toMatch(/^https:\/\/www\.zohoapis\.jp\/inventory\/v1\/items\?/);
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			listItemsUrl({}, new Error('database unavailable')),
		).rejects.toThrow('database unavailable');
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});

	it('falls back for a blank stored value', async () => {
		await expect(listItemsUrl({ region: 'jp' }, '   ')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.jp\/inventory\/v1\/items\?/,
		);
	});

	it('uses the region option for older connections with none stored', async () => {
		await expect(listItemsUrl({ region: 'jp' }, null)).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.jp\/inventory\/v1\/items\?/,
		);
	});

	it('lets the apiDomain option win over the stored value', async () => {
		await expect(
			listItemsUrl(
				{ apiDomain: 'https://www.zohoapis.eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toMatch(/^https:\/\/www\.zohoapis\.eu\/inventory\/v1\/items\?/);
	});

	it('sends the invoice lookup in bulk email to the same data center', async () => {
		globalThis.fetch = jest
			.fn()
			.mockImplementation(async (url: string) =>
				String(url).includes('/invoices/inv-1')
					? jsonResponse({ code: 0, invoice: { customer_id: 'cust-9' } })
					: jsonResponse({ code: 0, message: 'success' }),
			) as never;
		const plugin = zohoinventory();
		await plugin.endpoints!.invoices.bulkEmail(
			endpointCtx({}, 'https://www.zohoapis.in') as never,
			{ organization_id: 'org-1', invoice_ids: ['inv-1'] },
		);
		const urls = jest
			.mocked(globalThis.fetch)
			.mock.calls.map((call) => String(call[0]));
		expect(urls).toHaveLength(2);
		for (const url of urls) {
			expect(url.startsWith('https://www.zohoapis.in/inventory/v1/')).toBe(
				true,
			);
		}
	});

	it('reads the api.zoho.<tld> shape as its data center, never calling that host', async () => {
		await expect(listItemsUrl({}, 'https://api.zoho.eu')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.eu\/inventory\/v1\/items\?/,
		);
		await expect(listItemsUrl({}, 'https://api.zohocloud.ca')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.ca\/inventory\/v1\/items\?/,
		);
		await expect(
			listItemsUrl({ apiDomain: 'https://api.zoho.eu' }, null),
		).resolves.toMatch(/^https:\/\/www\.zohoapis\.eu\/inventory\/v1\/items\?/);
	});

	it('knows the UK data center', async () => {
		await expect(listItemsUrl({}, 'https://www.zohoapis.uk')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.uk\/inventory\/v1\/items\?/,
		);
		await expect(listItemsUrl({ region: 'uk' }, null)).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.uk\/inventory\/v1\/items\?/,
		);
		expect(zohoinventory({ region: 'uk' }).oauthConfig?.tokenUrl).toBe(
			'https://accounts.zoho.uk/oauth/v2/token',
		);
	});

	it('builds its own host from a stored value with a path or another subdomain', async () => {
		await expect(
			listItemsUrl({}, 'https://www.zohoapis.in/evil/path'),
		).resolves.toMatch(/^https:\/\/www\.zohoapis\.in\/inventory\/v1\/items\?/);
		await expect(listItemsUrl({}, 'https://evil.zohoapis.in')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.com\/inventory\/v1\/items\?/,
		);
	});

	it.each([
		['https://www.zohoapis.ae', 'ae'],
		['https://api.zoho.ae', 'ae'],
		['https://www.zohoapis.sg', 'sg'],
		['https://api.zoho.sg', 'sg'],
	] as const)('maps %s to the %s data center', async (apiDomain, region) => {
		await expect(listItemsUrl({}, apiDomain)).resolves.toMatch(
			new RegExp(`^https://www\\.zohoapis\\.${region}/inventory/v1/items\\?`),
		);
		expect(zohoinventory({ region }).oauthConfig?.tokenUrl).toBe(
			`https://accounts.zoho.${region}/oauth/v2/token`,
		);
	});

	it('reads api.zoho.ca as Canada, as main did, next to api.zohocloud.ca', async () => {
		await expect(listItemsUrl({}, 'https://api.zoho.ca')).resolves.toMatch(
			/^https:\/\/www\.zohoapis\.ca\/inventory\/v1\/items\?/,
		);
	});

	it('keeps an explicit key on its region, ignoring the stored data center', async () => {
		await expect(
			listItemsUrl(
				{ key: 'static-token', region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toMatch(/^https:\/\/www\.zohoapis\.eu\/inventory\/v1\/items\?/);
	});

	it('reads the stored data center once for both bulk email requests', async () => {
		globalThis.fetch = jest
			.fn()
			.mockImplementation(async (url: string) =>
				String(url).includes('/invoices/inv-1')
					? jsonResponse({ code: 0, invoice: { customer_id: 'cust-9' } })
					: jsonResponse({ code: 0, message: 'success' }),
			) as never;
		// A second read would fail the call.
		const getApiDomain = jest
			.fn()
			.mockResolvedValueOnce('https://www.zohoapis.in')
			.mockRejectedValue(new Error('database unavailable'));
		await zohoinventory().endpoints!.invoices.bulkEmail(
			{
				...endpointCtx({}, null),
				keys: { get_api_domain: getApiDomain },
			} as never,
			{ organization_id: 'org-1', invoice_ids: ['inv-1'] },
		);
		const urls = jest
			.mocked(globalThis.fetch)
			.mock.calls.map((call) => String(call[0]));
		expect(urls).toHaveLength(2);
		for (const url of urls) {
			expect(url.startsWith('https://www.zohoapis.in/inventory/v1/')).toBe(
				true,
			);
		}
		expect(getApiDomain).toHaveBeenCalledTimes(1);
	});
});

describe('zohoinventory oauth_2 refresh with the client secret held locally', () => {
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
		const plugin = zohoinventory();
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
