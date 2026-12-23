import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lark } from './index';

// Two organizations, each its own custom app (api_key), share one webhook
// endpoint (as on Hub). Each account stores its App ID, App Secret and
// Verification Token; an event names its app in `header.app_id`, so the
// plugin's tenant matcher routes it to the account storing that App ID, and
// the real keyBuilder then checks it with that account's token (Y53, X48).

const KEK = '0123456789abcdef0123456789abcdef';

const TENANTS = {
	harbor: {
		appId: 'cli_a5f0c2e9d4b81013',
		appSecret: 'test-harbor-app-secret',
		token: 'vt-harbor-5e1d9a7c3b28f046',
	},
	northside: {
		appId: 'cli_b7e1d3f5a9c20468',
		appSecret: 'test-northside-app-secret',
		token: 'vt-northside-2c6f0b84d7e1a935',
	},
} as const;

type Tenant = keyof typeof TENANTS;

/** im.message.receive_v1 (its documented example) from one tenant's app. */
function messageFrom(tenant: Tenant, token: string = TENANTS[tenant].token) {
	return JSON.stringify({
		schema: '2.0',
		header: {
			event_id: `5e3702a84e847582be8db7fb73283c02-${tenant}`,
			event_type: 'im.message.receive_v1',
			create_time: '1733803200000',
			token,
			app_id: TENANTS[tenant].appId,
			tenant_key: '736588c9260f175e',
		},
		event: {
			sender: {
				sender_id: {
					union_id: 'on_8ed6aa67826108097d9ee143816345',
					user_id: 'e33ggbyz',
					open_id: 'ou_84aad35d084aa403a838cf73ee18467',
				},
				sender_type: 'user',
				tenant_key: '736588c9260f175e',
			},
			message: {
				message_id: 'om_5ce6d572455d361153b7cb51da133945',
				create_time: '1733803200000',
				chat_id: 'oc_5ce6d572455d361153b7xx51da133945',
				chat_type: 'group',
				message_type: 'text',
				content: '{"text":"Is the 3 PM slot still free?"}',
			},
		},
	});
}

const HEADERS = { 'content-type': 'application/json' };

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'lark', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'lark-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'lark-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [lark()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, values] of Object.entries(TENANTS)) {
		const keys = corsair.withTenant(tenantId).lark.keys;
		await keys.issue_new_dek();
		await keys.set_app_id(values.appId);
		await keys.set_api_key(values.appSecret);
		await keys.set_webhook_signature(values.token);
	}
	return { corsair, testDb };
}

afterEach(() => {
	jest.restoreAllMocks();
});

it('routes each event by its App ID to the account that stores it, with no ?tenantId=', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.keys(TENANTS) as Tenant[]) {
			await expect(
				processWebhook(corsair, HEADERS, messageFrom(tenant)),
			).resolves.toMatchObject({
				plugin: 'lark',
				action: 'messages.received',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses an event signed with the other tenant's token", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		await expect(
			processWebhook(
				corsair,
				HEADERS,
				messageFrom('harbor', TENANTS.northside.token),
			),
		).resolves.toMatchObject({
			action: 'messages.received',
			response: { success: false, statusCode: 401 },
		});
		// ?tenantId= names northside, but the token is harbor's.
		await expect(
			processWebhook(corsair, HEADERS, messageFrom('harbor'), {
				tenantId: 'northside',
			}),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

it('runs an event from an app no account stores as the default tenant, which has no token', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const stranger = messageFrom('harbor').replace(
			TENANTS.harbor.appId,
			'cli_ffffffffffffffff',
		);
		await expect(
			processWebhook(corsair, HEADERS, stranger),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

it("calls the API with each tenant's own token, minted from its stored credential (Y65)", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const sent: { url: string; authorization: string | null }[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = String(input instanceof Request ? input.url : input);
			if (url.endsWith('/open-apis/auth/v3/tenant_access_token/internal')) {
				const body = JSON.parse(String(init?.body)) as {
					app_id: string;
					app_secret: string;
				};
				const tenant = (Object.keys(TENANTS) as Tenant[]).find(
					(name) =>
						TENANTS[name].appId === body.app_id &&
						TENANTS[name].appSecret === body.app_secret,
				);
				if (!tenant) {
					return Response.json({ code: 10015, msg: 'wrong app secret' });
				}
				return Response.json({
					code: 0,
					msg: 'ok',
					tenant_access_token: `t-${tenant}-token`,
					expire: 7200,
				});
			}
			sent.push({
				url,
				authorization: new Headers(init?.headers).get('authorization'),
			});
			return Response.json({
				code: 0,
				msg: 'success',
				data: { items: [], has_more: false, page_token: '' },
			});
		});
		for (const tenant of Object.keys(TENANTS) as Tenant[]) {
			await corsair.withTenant(tenant).lark.api.chats.list({});
		}
		expect(sent).toEqual([
			{
				url: 'https://open.larksuite.com/open-apis/im/v1/chats',
				authorization: 'Bearer t-harbor-token',
			},
			{
				url: 'https://open.larksuite.com/open-apis/im/v1/chats',
				authorization: 'Bearer t-northside-token',
			},
		]);
	} finally {
		testDb.cleanup();
	}
});

it('sends a Feishu account to open.feishu.cn by its stored region', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		await corsair.withTenant('northside').lark.keys.set_region('feishu');
		const urls: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
			const url = String(input instanceof Request ? input.url : input);
			urls.push(url);
			if (url.includes('tenant_access_token')) {
				return Response.json({
					code: 0,
					tenant_access_token: 't-feishu-token',
					expire: 7200,
				});
			}
			return Response.json({ code: 0, msg: 'success', data: { items: [] } });
		});
		await corsair.withTenant('northside').lark.api.chats.list({});
		expect(urls.map((url) => new URL(url).host)).toEqual([
			'open.feishu.cn',
			'open.feishu.cn',
		]);
	} finally {
		testDb.cleanup();
	}
});

it('refuses a user-only route on an app (api_key) account before sending it (Y65)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const urls: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
			const url = String(input instanceof Request ? input.url : input);
			urls.push(url);
			return Response.json({
				code: 0,
				tenant_access_token: 't-harbor-token',
				expire: 7200,
			});
		});
		await expect(
			corsair.withTenant('harbor').lark.api.users.getMe({}),
		).rejects.toThrow(
			'Lark users.getMe acts as a signed-in user and needs a user token: connect with the oauth_2 sign-in (the api_key sign-in gives an app token)',
		);
		// Only the token exchange went out; the route itself was never called.
		expect(urls).toEqual([
			'https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal',
		]);
	} finally {
		testDb.cleanup();
	}
});
