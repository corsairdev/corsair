import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	clearConfigCatWebhookKeys,
	configcat,
	organizationIdOf,
} from './index';
import { matchConfigCatTenantWebhook } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). Each delivery names its
// ConfigCat organization in the dashboard URL; the account that stored that
// organization_id gets it, and its own API key reads the signing keys (X30).

const KEK = '0123456789abcdef0123456789abcdef';
const PRODUCT_ID = '08df5544-9469-4eb0-8788-ed9c1e3a1d06';
type Tenant = {
	key: string;
	organizationId: string;
	configId: string;
	environmentId: string;
	signingKey: string;
	webhookId: number;
};
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: {
		key: 'acme-user:acme-password',
		organizationId: '08df5544-9453-4733-8d50-d798b6034a1a',
		configId: '08df5544-9488-400c-8792-046d83bca110',
		environmentId: '08df5544-9471-4788-8a95-2c9b8fb1b29d',
		signingKey: 'configcat_whsk_YWNtZS1zaWduaW5nLWtleS1mb3ItdGVzdHM=',
		webhookId: 1201,
	},
	globex: {
		key: 'globex-user:globex-password',
		organizationId: '1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
		configId: '2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e',
		environmentId: '3c4d5e6f-7a8b-4c9d-8e1f-2a3b4c5d6e7f',
		signingKey: 'configcat_whsk_Z2xvYmV4LXNpZ25pbmcta2V5LWZvci10ZXN0cw==',
		webhookId: 2402,
	},
};

const basic = (key: string) => `Basic ${Buffer.from(key).toString('base64')}`;

function delivery(tenant: Tenant, id: string) {
	const timestamp = String(Math.floor(Date.now() / 1000));
	const body = JSON.stringify({
		configId: tenant.configId,
		configName: 'Main Config',
		environmentId: tenant.environmentId,
		environmentName: 'Production',
		url: `https://app.configcat.com/v2/${tenant.organizationId}/${PRODUCT_ID}/${tenant.configId}/${tenant.environmentId}`,
		changeNotes: 'Turn on the checkout redesign',
		changedBy: 'Jordan Lee (jordan.lee@acme-corp.test)',
		changeDetails: [
			{
				settingKey: 'checkoutRedesign',
				event: 'changed',
				details: 'checkoutRedesign: false ➔ true',
			},
		],
	});
	const signature = createHmac('sha256', tenant.signingKey)
		.update(id + timestamp + body)
		.digest('base64');
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-configcat-webhook-id': id,
			'x-configcat-webhook-timestamp': timestamp,
			'x-configcat-webhook-signature-v1': signature,
		},
	};
}

/** ConfigCat as each tenant's credentials see it: only its own config. */
function mockConfigCat() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const url = String(input);
			const auth = new Headers(init?.headers).get('authorization');
			const tenant = Object.values(TENANTS).find((t) => basic(t.key) === auth);
			if (!tenant) return new Response('Unauthorized', { status: 401 });
			if (url.endsWith(`/v1/configs/${tenant.configId}`))
				return Response.json({
					configId: tenant.configId,
					product: { productId: PRODUCT_ID },
				});
			if (url.endsWith(`/v1/products/${PRODUCT_ID}/webhooks`))
				return Response.json([
					{
						webhookId: tenant.webhookId,
						config: { configId: tenant.configId },
						environment: { environmentId: tenant.environmentId },
					},
				]);
			if (url.endsWith(`/v1/webhooks/${tenant.webhookId}/keys`))
				return Response.json({ key1: tenant.signingKey, key2: null });
			return new Response('Resource not found', { status: 404 });
		});
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'configcat', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'configcat-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'configcat-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [configcat()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.configcat.keys.issue_new_dek();
		await scoped.configcat.keys.set_api_key(tenant.key);
		await scoped.configcat.keys.set_organization_id(tenant.organizationId);
	}
	return { corsair, testDb };
}

beforeEach(() => clearConfigCatWebhookKeys());
afterEach(() => jest.restoreAllMocks());

it('reads the organization from the dashboard URL in the delivery', () => {
	const { body, headers } = delivery(
		TENANTS.globex,
		'a1b2c3d4e5f60718293a4b5c6d7e8f90',
	);
	expect(organizationIdOf(JSON.parse(body))).toBe(
		TENANTS.globex.organizationId,
	);
	expect(
		matchConfigCatTenantWebhook({ headers, body: JSON.parse(body) }),
	).toEqual({
		linkType: 'organization_id',
		externalId: TENANTS.globex.organizationId,
	});
	// No delivery headers, or a URL off app.configcat.com: no tenant.
	expect(
		matchConfigCatTenantWebhook({ headers: {}, body: JSON.parse(body) }),
	).toBeNull();
	expect(
		organizationIdOf({
			url: `https://example.test/v2/${TENANTS.globex.organizationId}/x/y/z`,
		}),
	).toBeUndefined();
});

it('routes each delivery on one shared endpoint to the tenant that owns its organization', async () => {
	const fetch = mockConfigCat();
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, tenant] of Object.entries(TENANTS)) {
			fetch.mockClear();
			const { body, headers } = delivery(tenant, `${tenantId}-delivery-0001`);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'configcat',
				action: 'configs.changed',
				response: { success: true },
			});
			// Only this tenant's credentials were used to read the signing keys.
			expect(fetch).toHaveBeenCalledTimes(3);
			for (const [, init] of fetch.mock.calls) {
				expect(new Headers(init?.headers).get('authorization')).toBe(
					basic(tenant.key),
				);
			}
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery whose organization is one tenant's but whose signature is another's", async () => {
	mockConfigCat();
	const { corsair, testDb } = await twoTenants();
	try {
		// Names acme's organization and config, signed with globex's key.
		const forged = delivery(
			{ ...TENANTS.acme, signingKey: TENANTS.globex.signingKey },
			'forged-delivery-0001',
		);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});
