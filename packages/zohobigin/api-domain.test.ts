import {
	resolveZohoBiginRegion,
	zohobiginOAuthTokenUrl,
	zohobiginRegionFromApiDomain,
} from './client';
import { zohoBiginAuthConfig, zohobigin } from './index';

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

type KeyBuilder = (
	ctx: ManagedKeyContext | OAuthKeyContext,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof zohobigin>): KeyBuilder {
	// Safe: each branch reads only the fields its test context type lists; the
	// real context type also carries key managers these cases leave out.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

/** An oauth_2 account with the client secret held locally and an expired token. */
function expiredOAuthContext(apiDomain: string | null): OAuthKeyContext {
	return {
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
	};
}

/** Calls one operation with the account's stored `api_domain` and returns the URL it reached. */
async function urlFor(
	operation:
		| 'users.getOrganization'
		| 'bulk.getReadJobStatus'
		| 'records.upsert',
	options: Record<string, string>,
	apiDomain: string | null | Error,
): Promise<string | undefined> {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify({ org: [], data: [] }), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		}),
	);
	const plugin = zohobigin(options);
	const ctx = {
		key: 'token',
		options,
		keys: {
			get_api_domain: async () => {
				if (apiDomain instanceof Error) throw apiDomain;
				return apiDomain;
			},
		},
	};
	const inputs = {
		'users.getOrganization': undefined,
		'bulk.getReadJobStatus': { job_id: 'j1' },
		'records.upsert': { module: 'Contacts', data: [{ Last_Name: 'A' }] },
	};
	const [group, name] = operation.split('.') as [string, string];
	// unknown: the endpoint tree is nested; the test calls one function in it.
	const fn = (plugin.endpoints as Record<string, Record<string, unknown>>)[
		group
	]?.[name] as (ctx: unknown, input: unknown) => Promise<unknown>;
	await fn(ctx, inputs[operation]).catch(() => undefined);
	const url = fetchMock.mock.calls[0]?.[0];
	fetchMock.mockRestore();
	return url === undefined ? undefined : String(url);
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('zohobigin managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohoBiginAuthConfig.oauth_2.account).toEqual(['api_domain']);
		expect(zohoBiginAuthConfig.managed.account).toEqual(['api_domain']);
	});

	it('asks for every API area in one comma-separated list', () => {
		const config = zohobigin().oauthConfig;
		expect(config?.scopes).toEqual([
			'ZohoBigin.modules.ALL,ZohoBigin.settings.ALL,ZohoBigin.users.ALL,ZohoBigin.org.ALL,ZohoBigin.bulk.ALL,ZohoBigin.notifications.ALL',
		]);
		expect(config?.authUrl).toBe('https://accounts.zoho.com/oauth/v2/auth');
		expect(config?.authParams).toEqual({
			access_type: 'offline',
			prompt: 'consent',
		});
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
			keyBuilderOf(zohobigin({ authType: 'managed' }))(context, 'endpoint'),
		).resolves.toBe('managed-token');
		expect(typeof context._refreshAuth).toBe('function');
	});

	it('ignores a key in the options when the account signed in through Hub', async () => {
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
			keyBuilderOf(zohobigin({ authType: 'managed', key: 'static-key' }))(
				context,
				'endpoint',
			),
		).resolves.toBe('managed-token');
	});

	it('names the missing Hub config', async () => {
		await expect(
			keyBuilderOf(zohobigin({ authType: 'managed' }))(
				{ authType: 'managed', options: {}, tenantId: 't', keys: {} },
				'endpoint',
			),
		).rejects.toThrow('[auth-missing:zohobigin:managed]');
	});
});

describe('zohobigin data center from the stored api_domain', () => {
	it('maps only https Zoho API hosts of a known data center', () => {
		expect(zohobiginRegionFromApiDomain('https://www.zohoapis.in')).toBe('in');
		expect(zohobiginRegionFromApiDomain('https://api.zoho.eu')).toBe('eu');
		expect(zohobiginRegionFromApiDomain('https://api.zohocloud.ca')).toBe('ca');
		expect(
			zohobiginRegionFromApiDomain('https://evil.example'),
		).toBeUndefined();
		expect(
			zohobiginRegionFromApiDomain('http://www.zohoapis.in'),
		).toBeUndefined();
		expect(
			zohobiginRegionFromApiDomain('https://www.zohoapis.in.evil.example'),
		).toBeUndefined();
	});

	it.each([
		['us', 'com'],
		['eu', 'eu'],
		['in', 'in'],
		['au', 'com.au'],
		['jp', 'jp'],
		['ca', 'ca'],
		['sa', 'sa'],
		['uk', 'uk'],
		['ae', 'ae'],
		['sg', 'sg'],
	] as const)(
		'sends a %s account to its own data center',
		async (region, tld) => {
			const apiDomain = `https://www.zohoapis.${tld}`;
			await expect(
				resolveZohoBiginRegion({
					keys: { get_api_domain: async () => apiDomain },
				}),
			).resolves.toBe(region);
			await expect(
				urlFor('users.getOrganization', {}, apiDomain),
			).resolves.toBe(`https://www.zohoapis.${tld}/bigin/v1/org`);
			await expect(
				urlFor('bulk.getReadJobStatus', {}, apiDomain),
			).resolves.toBe(`https://www.zohoapis.${tld}/bigin/bulk/v2/read/j1`);
			await expect(urlFor('records.upsert', {}, apiDomain)).resolves.toBe(
				`https://www.zohoapis.${tld}/bigin/v2/Contacts/upsert`,
			);
			expect(zohobiginOAuthTokenUrl(region)).toBe(
				region === 'ca'
					? 'https://accounts.zohocloud.ca/oauth/v2/token'
					: `https://accounts.zoho.${tld}/oauth/v2/token`,
			);
		},
	);

	it('wins over the region option', async () => {
		await expect(
			urlFor(
				'users.getOrganization',
				{ region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://www.zohoapis.in/bigin/v1/org');
	});

	it('uses the stored data center for a managed account even with a key option', async () => {
		await expect(
			urlFor(
				'users.getOrganization',
				{ authType: 'managed', key: 'static-key' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://www.zohoapis.in/bigin/v1/org');
	});

	it('uses the region option when none is stored or the value is not a Zoho host', async () => {
		await expect(
			urlFor('users.getOrganization', { region: 'au' }, null),
		).resolves.toBe('https://www.zohoapis.com.au/bigin/v1/org');
		await expect(
			urlFor('users.getOrganization', {}, 'https://evil.example'),
		).resolves.toBe('https://www.zohoapis.com/bigin/v1/org');
	});

	it('keeps an explicit key on its region, ignoring the stored data center', async () => {
		await expect(
			urlFor(
				'users.getOrganization',
				{ key: 'static-token', region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://www.zohoapis.eu/bigin/v1/org');
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			resolveZohoBiginRegion({
				keys: {
					get_api_domain: () => Promise.reject(new Error('database down')),
				},
			}),
		).rejects.toThrow('database down');
		await expect(
			urlFor('users.getOrganization', {}, new Error('database down')),
		).resolves.toBeUndefined();
	});

	it('treats an account without stored keys as having no data center', async () => {
		await expect(
			resolveZohoBiginRegion({
				options: { region: 'jp' },
				keys: {
					get_api_domain: () =>
						Promise.reject(new Error('No DEK found for account a1')),
				},
			}),
		).resolves.toBe('jp');
	});
});

describe('zohobigin oauth_2 refresh with the client secret held locally', () => {
	it.each([
		['https://www.zohoapis.eu', 'https://accounts.zoho.eu/oauth/v2/token'],
		['https://www.zohoapis.in', 'https://accounts.zoho.in/oauth/v2/token'],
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
			keyBuilderOf(zohobigin())(expiredOAuthContext(apiDomain), 'endpoint'),
		).resolves.toBe('fresh-token');
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(tokenUrl);
	});
});
