import { regionFromApiDomain, resolveZohoDeskCallRegion } from './client';
import { Agents, Departments } from './endpoints';
import { zohoDeskAuthConfig, zohodesk } from './index';
import {
	DEPARTMENT_ID,
	errorBody,
	ORG_ID,
	organization,
} from './test-fixtures';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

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

function keyBuilderOf(plugin: ReturnType<typeof zohodesk>): KeyBuilder {
	// Safe: each branch reads only the fields its test context type lists; the
	// real context type also carries key managers these cases leave out.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

let fetchMock: jest.SpyInstance;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
	jest.restoreAllMocks();
});

function respond(body: object, status = 200) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

function sentUrls(): string[] {
	return fetchMock.mock.calls.map((call) => String(call[0]));
}

/** An account with its org saved and the given stored `api_domain`: a value, nothing, or a failing read. */
function fakeCtx(
	options: Record<string, string>,
	apiDomain: string | null | Error,
) {
	return {
		key: '1000.test-access-token',
		options,
		tenantId: 'default',
		keys: {
			get_tenant_external_id: jest.fn().mockResolvedValue(ORG_ID),
			set_tenant_external_id: jest.fn().mockResolvedValue(undefined),
			get_api_domain: async () => {
				if (apiDomain instanceof Error) throw apiDomain;
				return apiDomain;
			},
		},
		db: {},
	};
}

async function agentCountUrl(
	options: Record<string, string>,
	apiDomain: string | null | Error,
): Promise<string | undefined> {
	respond({ count: 3 });
	// The fake context only carries what the endpoints read.
	await Agents.getCount(fakeCtx(options, apiDomain) as never, {});
	return sentUrls().at(-1);
}

describe('zohodesk managed sign-in', () => {
	it('keeps the api_domain Zoho returns with both kinds of sign-in', () => {
		expect(zohoDeskAuthConfig.managed.account).toEqual([
			'tenant_external_id',
			'api_domain',
		]);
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
			keyBuilderOf(zohodesk({ authType: 'managed' }))(context, 'endpoint'),
		).resolves.toBe('managed-token');
		expect(typeof context._refreshAuth).toBe('function');
	});

	it('names the missing Hub config', async () => {
		await expect(
			keyBuilderOf(zohodesk({ authType: 'managed' }))(
				{ authType: 'managed', options: {}, tenantId: 't', keys: {} },
				'endpoint',
			),
		).rejects.toThrow('[auth-missing:zohodesk:managed]');
	});

	it('gets a new token from Hub, not Zoho, after a 401', async () => {
		respond(errorBody('INVALID_OAUTH'), 401);
		respond({ access_token: 'fresh-token', expires_in: 3600 });
		respond({ count: 3 });
		const ctx = {
			...fakeCtx({ authType: 'managed' }, 'https://www.zohoapis.in'),
			hub,
		};
		Object.assign(ctx.keys, {
			get_access_token: async () => 'stale-token',
			get_expires_at: async () => inAnHour(),
			get_refresh_token: async () => 'managed-refresh',
			set_access_token: jest.fn().mockResolvedValue(undefined),
			set_expires_at: jest.fn().mockResolvedValue(undefined),
			set_refresh_token: jest.fn().mockResolvedValue(undefined),
			set_scope: jest.fn().mockResolvedValue(undefined),
		});

		await expect(Agents.getCount(ctx as never, {})).resolves.toEqual({
			count: 3,
		});
		expect(sentUrls()).toEqual([
			'https://desk.zoho.in/api/v1/agents/count',
			'https://hub.test/oauth/refresh',
			'https://desk.zoho.in/api/v1/agents/count',
		]);
		expect(
			new Headers(fetchMock.mock.calls[2]?.[1]?.headers).get('Authorization'),
		).toBe('Zoho-oauthtoken fresh-token');
	});
	it('refreshes after a 401 at the data center the request went to, reading it once', async () => {
		respond(errorBody('INVALID_OAUTH'), 401);
		respond({ access_token: 'fresh-token', expires_in: 3600 });
		respond({ count: 3 });
		// A second read would fail the call.
		const getApiDomain = jest
			.fn()
			.mockResolvedValueOnce('https://www.zohoapis.eu')
			.mockRejectedValue(new Error('database unavailable'));
		const ctx = fakeCtx({ authType: 'oauth_2', region: 'us' }, null);
		await expect(
			Agents.getCount(
				{
					...ctx,
					keys: {
						...ctx.keys,
						get_api_domain: getApiDomain,
						get_integration_credentials: async () => ({
							client_id: 'id',
							client_secret: 'secret',
						}),
						get_access_token: async () => 'stale-token',
						get_expires_at: async () => inAnHour(),
						get_refresh_token: async () => 'refresh',
						set_access_token: jest.fn().mockResolvedValue(undefined),
						set_expires_at: jest.fn().mockResolvedValue(undefined),
						set_refresh_token: jest.fn().mockResolvedValue(undefined),
						set_scope: jest.fn().mockResolvedValue(undefined),
					},
				} as never,
				{},
			),
		).resolves.toEqual({ count: 3 });
		expect(sentUrls()).toEqual([
			'https://desk.zoho.eu/api/v1/agents/count',
			'https://accounts.zoho.eu/oauth/v2/token',
			'https://desk.zoho.eu/api/v1/agents/count',
		]);
		expect(getApiDomain).toHaveBeenCalledTimes(1);
	});
});

describe('zohodesk data center from the stored api_domain', () => {
	it("calls the desk host of the account's data center", async () => {
		await expect(agentCountUrl({}, 'https://www.zohoapis.in')).resolves.toBe(
			'https://desk.zoho.in/api/v1/agents/count',
		);
		await expect(agentCountUrl({}, 'https://www.zohoapis.ca')).resolves.toBe(
			'https://desk.zohocloud.ca/api/v1/agents/count',
		);
	});

	it('sends downloads to the same data center', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response(new Uint8Array([137, 80, 78, 71]), {
				status: 200,
				headers: { 'Content-Type': 'image/png' },
			}),
		);
		await Departments.getLogo(fakeCtx({}, 'https://www.zohoapis.eu') as never, {
			departmentId: DEPARTMENT_ID,
		});
		expect(sentUrls()[0]).toBe(
			`https://desk.zoho.eu/api/v1/departments/${DEPARTMENT_ID}/logo`,
		);
	});

	it('wins over the region option', async () => {
		await expect(
			agentCountUrl({ region: 'eu' }, 'https://www.zohoapis.in'),
		).resolves.toBe('https://desk.zoho.in/api/v1/agents/count');
	});

	it('ignores a stored value that is not a Zoho host', async () => {
		await expect(agentCountUrl({}, 'https://evil.example')).resolves.toBe(
			'https://desk.zoho.com/api/v1/agents/count',
		);
		await expect(
			agentCountUrl({ region: 'jp' }, 'http://www.zohoapis.in'),
		).resolves.toBe('https://desk.zoho.jp/api/v1/agents/count');
	});

	it('fails the call, sending nothing, when the stored value cannot be read', async () => {
		await expect(
			resolveZohoDeskCallRegion({
				options: { region: 'au' },
				keys: {
					get_api_domain: () => Promise.reject(new Error('database down')),
				},
			}),
		).rejects.toThrow('database down');
		await expect(
			Agents.getCount(
				fakeCtx({}, new Error('database unavailable')) as never,
				{},
			),
		).rejects.toThrow('database unavailable');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('falls back for a blank stored value', async () => {
		await expect(agentCountUrl({ region: 'au' }, '   ')).resolves.toBe(
			'https://desk.zoho.com.au/api/v1/agents/count',
		);
	});

	it('uses the region option for older connections with none stored', async () => {
		await expect(agentCountUrl({ region: 'eu' }, null)).resolves.toBe(
			'https://desk.zoho.eu/api/v1/agents/count',
		);
	});

	it('lets the apiDomain option win over the stored value', async () => {
		// The factory folds apiDomain into region, as zohodesk() does.
		await expect(
			agentCountUrl(
				{ apiDomain: 'https://www.zohoapis.eu', region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://desk.zoho.eu/api/v1/agents/count');
		expect(zohodesk({ apiDomain: 'https://www.zohoapis.eu' }).options).toEqual(
			expect.objectContaining({ region: 'eu' }),
		);
	});

	it('reads the api.zoho.<tld> shape as its data center', async () => {
		await expect(agentCountUrl({}, 'https://api.zoho.eu')).resolves.toBe(
			'https://desk.zoho.eu/api/v1/agents/count',
		);
		await expect(agentCountUrl({}, 'https://api.zohocloud.ca')).resolves.toBe(
			'https://desk.zohocloud.ca/api/v1/agents/count',
		);
	});

	it('knows the UK data center', async () => {
		await expect(agentCountUrl({}, 'https://www.zohoapis.uk')).resolves.toBe(
			'https://desk.zoho.uk/api/v1/agents/count',
		);
		expect(zohodesk({ region: 'uk' }).oauthConfig?.tokenUrl).toBe(
			'https://accounts.zoho.uk/oauth/v2/token',
		);
	});

	it.each([
		['https://www.zohoapis.ae', 'ae'],
		['https://api.zoho.ae', 'ae'],
		['https://www.zohoapis.sg', 'sg'],
		['https://api.zoho.sg', 'sg'],
	] as const)('maps %s to the %s data center', async (apiDomain, region) => {
		await expect(agentCountUrl({}, apiDomain)).resolves.toBe(
			`https://desk.zoho.${region}/api/v1/agents/count`,
		);
		expect(zohodesk({ region }).oauthConfig?.tokenUrl).toBe(
			`https://accounts.zoho.${region}/oauth/v2/token`,
		);
	});

	it('still accepts api.zoho.ca for Canada, as main did, next to api.zohocloud.ca', () => {
		expect(regionFromApiDomain('https://api.zoho.ca')).toBe('ca');
		expect(regionFromApiDomain('https://api.zohocloud.ca')).toBe('ca');
		expect(zohodesk({ apiDomain: 'https://api.zoho.ca' }).options).toEqual(
			expect.objectContaining({ region: 'ca' }),
		);
	});

	it('keeps an explicit key on its region, ignoring the stored data center', async () => {
		await expect(
			agentCountUrl(
				{ key: 'static-token', region: 'eu' },
				'https://www.zohoapis.in',
			),
		).resolves.toBe('https://desk.zoho.eu/api/v1/agents/count');
	});

	it('reads the stored data center once for the org lookup and the call', async () => {
		respond({ data: [organization] });
		respond({ count: 3 });
		// A second read would fail the call.
		const getApiDomain = jest
			.fn()
			.mockResolvedValueOnce('https://www.zohoapis.in')
			.mockRejectedValue(new Error('database unavailable'));
		const ctx = fakeCtx({ region: 'us' }, null);
		ctx.keys.get_tenant_external_id.mockResolvedValue(null);
		await Agents.getCount(
			{ ...ctx, keys: { ...ctx.keys, get_api_domain: getApiDomain } } as never,
			{},
		);
		expect(sentUrls()).toEqual([
			'https://desk.zoho.in/api/v1/organizations',
			'https://desk.zoho.in/api/v1/agents/count',
		]);
		expect(getApiDomain).toHaveBeenCalledTimes(1);
	});
});

describe('zohodesk oauth_2 refresh with the client secret held locally', () => {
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
			keyBuilderOf(zohodesk())(expiredOAuthContext(apiDomain), 'endpoint'),
		).resolves.toBe('fresh-token');
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(tokenUrl);
	});
});
