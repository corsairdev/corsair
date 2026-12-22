import { createAccountKeyManager, createCorsair } from '../core';
import type { CorsairPlugin } from '../core/plugins';
import { getCallableProperty } from '../core/utils/callable';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { setupCorsair } from '../setup';
import { createTestDatabase } from './setup-db';

jest.mock('../hub/report-connection-status', () => ({
	...jest.requireActual('../hub/report-connection-status'),
	reportPluginConnectionStatus: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../oauth/subscribe-report', () => ({
	subscribeAndReport: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('../webhooks/resolve-oauth-tenant-link', () => ({
	resolveOAuthWebhookTenantLink: jest.fn().mockResolvedValue(null),
}));

jest.mock('../webhooks/tenant-links', () => ({
	setWebhookTenantLink: jest.fn().mockResolvedValue(undefined),
}));

import { isOptionalAuthField } from '../core/auth/plugin-auth-status';
import {
	processManagedOAuthDelivery,
	storeProviderAccountFields,
} from '../hub/managed-oauth';

const KEK = 'test-kek-provider-fields';

// Stand-ins with only what delivery reads. unknown: a full CorsairPlugin needs
// endpoints and schemas these tests never touch, so the casts go through unknown.
const zohoLike = {
	id: 'zoholike',
	options: { authType: 'managed' as const },
	authConfig: {
		managed: { account: ['tenant_external_id', 'api_domain'] as const },
		oauth_2: { account: ['tenant_external_id', 'api_domain'] as const },
	},
} as unknown as CorsairPlugin;

const salesforceLike = {
	id: 'sflike',
	options: { authType: 'oauth_2' as const },
	authConfig: { oauth_2: { account: ['instance_url'] as const } },
} as unknown as CorsairPlugin;

function setup() {
	const env = createTestDatabase();
	const corsair = createCorsair({
		plugins: [zohoLike, salesforceLike],
		database: env.db,
		kek: KEK,
		// any: the stand-in plugins aren't full CorsairPlugins, so the options
		// can't satisfy createCorsair's generic plugin types.
	} as any);
	return { env, corsair };
}

function keys(
	// unknown: the instance's type depends on the stand-in plugins' generics;
	// getCorsairInternal reads it the same way at run time.
	corsair: unknown,
	plugin: string,
	authType: 'managed' | 'oauth_2',
	fields: readonly string[],
) {
	return createAccountKeyManager({
		authType,
		integrationName: plugin,
		tenantId: 'default',
		kek: KEK,
		database: getCorsairInternal(corsair).database!,
		extraAccountFields: fields,
	});
}

describe('provider data fills the account fields a plugin declares', () => {
	let env: ReturnType<typeof createTestDatabase> | undefined;
	afterEach(() => env?.cleanup?.());

	it("stores Zoho's api_domain from a managed delivery", async () => {
		const made = setup();
		env = made.env;
		await setupCorsair(made.corsair);

		await processManagedOAuthDelivery(made.corsair, {
			plugin: 'zoholike',
			tenantId: 'default',
			accessToken: 'z_at',
			refreshToken: 'z_rt',
			providerData: {
				api_domain: ' https://www.zohoapis.in ',
				'accounts-server': 'https://accounts.zoho.in',
				location: 'in',
			},
		});

		const km = keys(made.corsair, 'zoholike', 'managed', [
			'tenant_external_id',
			'api_domain',
		]);
		expect(await getCallableProperty(km, 'get_api_domain')?.()).toBe(
			'https://www.zohoapis.in',
		);
		// Not declared, so not stored; and not a string anyway.
		expect(
			await getCallableProperty(km, 'get_tenant_external_id')?.(),
		).toBeFalsy();
	});

	it("stores Salesforce's instance_url from a BYO (oauth_2) delivery", async () => {
		const made = setup();
		env = made.env;
		await setupCorsair(made.corsair);

		await processManagedOAuthDelivery(made.corsair, {
			plugin: 'sflike',
			tenantId: 'default',
			accessToken: 'sf_at',
			authType: 'oauth_2',
			providerData: { instance_url: 'https://acme.my.salesforce.com', id: 'x' },
		});

		const km = keys(made.corsair, 'sflike', 'oauth_2', ['instance_url']);
		expect(await getCallableProperty(km, 'get_instance_url')?.()).toBe(
			'https://acme.my.salesforce.com',
		);
	});

	it('leaves the field alone when the provider sends nothing usable', async () => {
		const made = setup();
		env = made.env;
		await setupCorsair(made.corsair);

		await processManagedOAuthDelivery(made.corsair, {
			plugin: 'zoholike',
			tenantId: 'default',
			accessToken: 'z_at',
			providerData: { api_domain: 42 },
		});

		const km = keys(made.corsair, 'zoholike', 'managed', ['api_domain']);
		expect(await getCallableProperty(km, 'get_api_domain')?.()).toBeFalsy();
	});
});

describe('storeProviderAccountFields', () => {
	it('skips token and secret fields, blanks, non-strings and oversized values', async () => {
		const set: Record<string, string> = {};
		const km = new Proxy(
			{},
			{
				get: (_t, name: string) =>
					name.startsWith('set_')
						? async (v: string) => {
								set[name.slice(4)] = v;
							}
						: undefined,
			},
		);
		const stored = await storeProviderAccountFields(
			km,
			[
				'user_token',
				'refresh_token',
				'scope',
				'api_domain',
				'blank',
				'number',
				'huge',
				'missing',
			],
			{
				user_token: 'u',
				refresh_token: 'r',
				scope: 'a b',
				api_domain: 'https://www.zohoapis.eu',
				blank: '   ',
				number: 7,
				huge: 'x'.repeat(5000),
			},
		);
		expect(stored).toEqual(['api_domain']);
		expect(set).toEqual({ api_domain: 'https://www.zohoapis.eu' });
	});

	it('does nothing without provider data', async () => {
		await expect(
			storeProviderAccountFields({}, ['api_domain'], undefined),
		).resolves.toEqual([]);
	});
});

describe('api_domain in auth status', () => {
	it('is optional, so connections made before it was stored stay ready', () => {
		expect(isOptionalAuthField('api_domain')).toBe(true);
		expect(isOptionalAuthField('tenant_external_id')).toBe(false);
	});

	it('does not ask a self-hosted app for the app key only Hub delivers', () => {
		expect(isOptionalAuthField('oauth_app_key')).toBe(true);
	});
});
