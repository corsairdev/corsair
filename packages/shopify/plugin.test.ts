import { resolveShopDomain, resolveShopifyCredentials } from './auth';
import { unpackShopifyManagedKey } from './client';
import { shopify, shopifyAuthConfig } from './index';

type KeyBuilderFn = (
	// unknown: the real argument is a full AccountKeyManager, which a test
	// cannot build; each call below passes the accessors this plugin reads.
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

/**
 * The key builder's real argument is a full AccountKeyManager. A test only
 * implements the accessors this plugin reads, so the fixture is cast rather
 * than mocked wholesale, which is why the cast is spelled out here.
 */
function keyBuilderContext(
	keys: Record<string, () => Promise<string | null | undefined>>,
	// unknown: a partial key manager stands in for the runtime's, so the
	// concrete type is deliberately not claimed.
): unknown {
	return {
		authType: 'api_key',
		tenantId: 'default',
		options: {},
		// No Dev Dashboard app unless a test sets one: the static-token path.
		keys: {
			get_client_id: async () => null,
			get_client_secret: async () => null,
			...keys,
		},
	};
}

const plugin = shopify({ shopDomain: 'my-store.myshopify.com' });
// The plugin type marks both as optional. This plugin always declares them,
// so they are asserted once here rather than at each use.
type EndpointMeta = Record<
	string,
	{ riskLevel?: string; irreversible?: boolean }
>;
const endpointMeta = plugin.endpointMeta as EndpointMeta;
// unknown: webhook handlers are functions; only their names are asserted.
const webhooks = plugin.webhooks as Record<string, Record<string, unknown>>;
// unknown: the declared key builder takes a full key manager, so the
// narrower test signature is reached through the one necessary cast.
const build = plugin.keyBuilder as unknown as KeyBuilderFn;

describe('plugin shape', () => {
	it('is registered under the expected id and auth type', () => {
		expect(plugin.id).toBe('shopify');
		// The options type is the caller's object; authType is filled in by the
		// factory, so it is read through the runtime value.
		const options = plugin.options as { authType?: string } | undefined;
		expect(options?.authType).toBe('api_key');
	});

	it('declares the store domain as an account-level field', () => {
		// Account-level, not integration: get_integration_credentials is only
		// installed for oauth_2, so an api_key account reading from there would
		// throw on the first call.
		expect(shopifyAuthConfig.api_key.account).toContain('shop_domain');
		expect(shopifyAuthConfig.api_key).not.toHaveProperty('integration');
	});

	it('declares the full operation list', () => {
		expect(Object.keys(plugin.endpoints ?? {})).toEqual([
			'products',
			'variants',
			'inventory',
			'collections',
			'orders',
			'customers',
			'shop',
			'webhookSubscriptions',
		]);
	});

	it('marks deletes and cancels as destructive and irreversible', () => {
		expect(endpointMeta['products.delete']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		expect(endpointMeta['webhookSubscriptions.delete']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		expect(endpointMeta['orders.cancel']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});

	it('marks orders.markAsPaid destructive, since it can capture an authorization', () => {
		expect(endpointMeta['orders.markAsPaid']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
	});

	it('treats every mutation as a write or a delete, never a read', () => {
		const mutations = [
			'products.create',
			'products.update',
			'products.delete',
			'variants.update',
			'inventory.adjust',
			'collections.create',
			'collections.addProducts',
			'orders.cancel',
			'orders.markAsPaid',
			'orders.close',
			'customers.create',
			'customers.update',
			'webhookSubscriptions.create',
			'webhookSubscriptions.delete',
		] as const;

		for (const op of mutations) {
			expect(endpointMeta[op]?.riskLevel).toBeDefined();
			expect(endpointMeta[op]?.riskLevel).not.toBe('read');
		}
	});

	it('declares the webhook entry point', () => {
		expect(Object.keys(webhooks.shopify ?? {})).toEqual(['receive']);
	});
});

describe('keyBuilder', () => {
	it('prefers the inline token over the stored one', async () => {
		const inline = shopify({
			key: 'inline-token',
			shopDomain: 'my-store.myshopify.com',
		});

		// unknown: same cast as `build`; see there.
		const token = await (inline.keyBuilder as unknown as KeyBuilderFn)(
			keyBuilderContext({ get_api_key: async () => 'stored-token' }),
			'endpoint',
		);

		expect(token).toBe('inline-token');
	});

	it('falls back to the stored token', async () => {
		const token = await build(
			keyBuilderContext({ get_api_key: async () => 'stored-token' }),
			'endpoint',
		);

		expect(token).toBe('stored-token');
	});

	it('uses the configured webhook secret for a delivery', async () => {
		const withSecret = shopify({ webhookSecret: 'shpss_secret' });

		// unknown: same cast as `build`; see there.
		const secret = await (withSecret.keyBuilder as unknown as KeyBuilderFn)(
			keyBuilderContext({}),
			'webhook',
		);

		expect(secret).toBe('shpss_secret');
	});

	it('falls back to the stored webhook signature', async () => {
		const secret = await build(
			keyBuilderContext({
				get_webhook_signature: async () => 'stored-signature',
			}),
			'webhook',
		);

		expect(secret).toBe('stored-signature');
	});

	it('throws AuthMissingError when neither credential exists', async () => {
		await expect(
			build(keyBuilderContext({ get_api_key: async () => null }), 'endpoint'),
		).rejects.toThrow(/shopify/i);
	});
});

describe('resolveShopifyCredentials', () => {
	it('reads both values from the account', async () => {
		const credentials = await resolveShopifyCredentials({
			authType: 'api_key',
			keys: {
				get_api_key: async () => 'stored-token',
				get_shop_domain: async () => 'stored.myshopify.com',
			},
		});

		expect(credentials).toEqual({
			accessToken: 'stored-token',
			shopDomain: 'stored.myshopify.com',
		});
	});

	it('prefers options over stored values', async () => {
		const credentials = await resolveShopifyCredentials(
			{
				authType: 'api_key',
				keys: {
					get_api_key: async () => 'stored-token',
					get_shop_domain: async () => 'stored.myshopify.com',
				},
			},
			{ key: 'inline-token', shopDomain: 'inline.myshopify.com' },
		);

		expect(credentials).toEqual({
			accessToken: 'inline-token',
			shopDomain: 'inline.myshopify.com',
		});
	});

	it('throws when the token exists but the domain does not', async () => {
		// A token without a domain cannot build a request URL, so this must
		// fail before the call rather than request `https://`.
		await expect(
			resolveShopifyCredentials({
				authType: 'api_key',
				keys: {
					get_api_key: async () => 'stored-token',
					get_shop_domain: async () => null,
				},
			}),
		).rejects.toThrow(/shopify/i);
	});
});

describe('keyBuilder: managed (Corsair Shopify app through Hub)', () => {
	const managedPlugin = shopify({ authType: 'managed' });
	const buildManaged = managedPlugin.keyBuilder as unknown as KeyBuilderFn;
	const inAnHour = String(Math.floor(Date.now() / 1000) + 3600);
	// unknown: a partial key manager stands in for the runtime's.
	const managedContext = (
		keys: Record<string, () => Promise<string | null | undefined>>,
		hub: unknown = {
			apiUrl: 'https://auth.corsair.dev',
			projectApiKey: 'ck_project',
		},
	): unknown => ({
		authType: 'managed',
		tenantId: 'tenant-1',
		options: { authType: 'managed' },
		hub,
		keys: {
			get_access_token: async () => 'shpat_managed',
			get_expires_at: async () => inAnHour,
			get_refresh_token: async () => 'shprt_refresh',
			get_shop_domain: async () => 'acme.myshopify.com',
			...keys,
		},
	});

	it('declares the store as the managed account field Hub fills in', () => {
		expect(shopifyAuthConfig.managed.account).toEqual(['shop_domain']);
	});

	it("returns the store's Hub-issued token while it is fresh, packed with where Hub is", async () => {
		const key = await buildManaged(managedContext({}), 'endpoint');
		// Calls go through Hub (Corsair's Shopify app only accepts Corsair's IPs).
		expect(unpackShopifyManagedKey(key)).toEqual({
			kind: 'shopify_managed',
			token: 'shpat_managed',
			tenantId: 'tenant-1',
			hub: { apiUrl: 'https://auth.corsair.dev', projectApiKey: 'ck_project' },
		});
	});

	it('names managed, not api_key, when the store is missing', async () => {
		await expect(
			buildManaged(
				managedContext({ get_shop_domain: async () => null }),
				'endpoint',
			),
		).rejects.toThrow(/managed/);
	});

	it('names managed on the inline-token path too when the store is missing', async () => {
		const inline = shopify({ authType: 'managed', key: 'inline-token' });
		await expect(
			(inline.keyBuilder as unknown as KeyBuilderFn)(
				managedContext({ get_shop_domain: async () => null }),
				'endpoint',
			),
		).rejects.toThrow(/managed/);
	});

	it('asks for hub when it is missing', async () => {
		await expect(
			buildManaged(managedContext({}, null), 'endpoint'),
		).rejects.toThrow(/Hub config is required/);
	});
});

describe('managed: refresh and store host', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	it('refreshes an expired token through Hub and attaches the 401 retry', async () => {
		const stored = {
			access_token: 'shpat_old',
			expires_at: String(Math.floor(Date.now() / 1000) - 60),
			refresh_token: 'shprt_managed',
		};
		let sentBody: Record<string, unknown> | null = null;
		global.fetch = (async (_url: string, init: RequestInit) => {
			sentBody = JSON.parse(String(init.body));
			return {
				ok: true,
				status: 200,
				headers: { get: () => 'application/json' },
				text: async () =>
					JSON.stringify({
						access_token: 'shpat_new',
						refresh_token: 'shprt_new',
						expires_in: 3600,
					}),
			};
			// unknown: the stub returns only what the SDK's Hub client reads.
		}) as unknown as typeof fetch;
		const ctx = {
			authType: 'managed',
			tenantId: 'tenant-1',
			options: { authType: 'managed' },
			hub: {
				apiUrl: 'https://auth.corsair.dev',
				projectApiKey: 'ck',
				signingSecret: 's',
			},
			keys: {
				get_access_token: async () => stored.access_token,
				get_expires_at: async () => stored.expires_at,
				get_refresh_token: async () => stored.refresh_token,
				get_shop_domain: async () => 'acme.myshopify.com',
				set_access_token: async (v: string) => {
					stored.access_token = v;
				},
				set_expires_at: async (v: string) => {
					stored.expires_at = v;
				},
				set_refresh_token: async (v: string) => {
					stored.refresh_token = v;
				},
				set_scope: async () => undefined,
			},
		};
		const managedPlugin = shopify({ authType: 'managed' });
		const token = await (managedPlugin.keyBuilder as unknown as KeyBuilderFn)(
			ctx,
			'endpoint',
		);
		expect(unpackShopifyManagedKey(token)?.token).toBe('shpat_new');
		expect(sentBody).toMatchObject({
			plugin: 'shopify',
			tenantId: 'tenant-1',
			refresh_token: 'shprt_managed',
		});
		expect(stored).toMatchObject({
			access_token: 'shpat_new',
			refresh_token: 'shprt_new',
		});
		expect(
			typeof (ctx as unknown as { _refreshAuth?: unknown })._refreshAuth,
		).toBe('function');
	});

	it('uses the connected store, not a shopDomain option, in managed mode', async () => {
		const keys = { get_shop_domain: async () => 'connected.myshopify.com' };
		await expect(
			resolveShopDomain(
				{ keys },
				{ shopDomain: 'other.myshopify.com', authType: 'managed' },
			),
		).resolves.toBe('connected.myshopify.com');
		await expect(
			resolveShopDomain({ keys }, { shopDomain: 'other.myshopify.com' }),
		).resolves.toBe('other.myshopify.com');
	});
});
