import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { billcom } from './index';
import { withBillcomSigningKey } from './webhooks/keys';

// Two tenants share one webhook endpoint (as on Hub). Each tenant stores the
// securityKey of its own subscription (`<subscriptionId>=<securityKey>`), and a
// delivery is checked only with the keys of the tenant it is routed to (Y23).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { subscriptionId: string; key: string; organizationId: string };
const TENANTS: Record<'harbor' | 'northside', Tenant> = {
	harbor: {
		subscriptionId: 'f6d06930-e3e2-4509-be37-4dbda29efc6a',
		key: 'sk-harbor-2f8c4e6a1b3d5f7091ce',
		organizationId: '00802DEVKGROHKDIY4zy',
	},
	northside: {
		subscriptionId: '3b7e2a91-5c4d-4f60-8e1a-9d2c7b6f0e35',
		key: 'sk-northside-7d1e3a5c9b2f4e6081ad',
		organizationId: '00802TQXMBNRPWZK7c3a',
	},
};

function billCreated(tenant: Tenant): string {
	return JSON.stringify({
		metadata: {
			eventId: '625947c4-8e6b-48f0-ae72-ea9c9375ec27',
			subscriptionId: tenant.subscriptionId,
			organizationId: tenant.organizationId,
			eventType: 'bill.created',
			version: '1',
		},
		bill: {
			id: '00n01JNHWMHHHZIJ0e27',
			vendorId: '00901ZTKAMYJXLRP3gd4',
			amount: 1250.5,
			archived: false,
		},
	});
}

function delivery(tenant: Tenant, key: string) {
	const body = billCreated(tenant);
	return {
		headers: {
			'content-type': 'application/json',
			'x-bill-sha-signature': createHmac('sha256', key)
				.update(body)
				.digest('base64'),
		},
		body,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'billcom', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'billcom-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'billcom-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [billcom()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.billcom.keys.issue_new_dek();
		await scoped.billcom.keys.set_webhook_signature(
			withBillcomSigningKey('', tenant.subscriptionId, tenant.key),
		);
		// The routing id a delivery names (metadata.organizationId), stored the way
		// the connect page stores it, so the real tenant lookup runs (Y53).
		await scoped.billcom.keys.set_organization_id(tenant.organizationId);
	}
	return { corsair, testDb };
}

it("checks each tenant's delivery with that tenant's stored key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, tenant] of Object.entries(TENANTS)) {
			const { headers, body } = delivery(tenant, tenant.key);
			await expect(
				processWebhook(corsair, headers, body, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'billcom',
				action: 'bill.created',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses one tenant's delivery sent to the other tenant", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		// Northside's own notification and key, routed to harbor.
		const { headers, body } = delivery(
			TENANTS.northside,
			TENANTS.northside.key,
		);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'harbor' }),
		).resolves.toMatchObject({
			plugin: 'billcom',
			response: { success: false, statusCode: 401 },
		});
		// Harbor's subscription id signed with northside's key, routed to harbor.
		const forged = delivery(TENANTS.harbor, TENANTS.northside.key);
		await expect(
			processWebhook(corsair, forged.headers, forged.body, {
				tenantId: 'harbor',
			}),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

it('routes a delivery to its tenant by organizationId, with no tenantId (Y53)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { headers, body } = delivery(tenant, tenant.key);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'billcom',
				action: 'bill.created',
				response: { success: true },
			});
		}
		// Harbor's organization and subscription, signed with northside's key:
		// routed to harbor, checked with harbor's key, refused.
		const forged = delivery(TENANTS.harbor, TENANTS.northside.key);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({
			plugin: 'billcom',
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});
