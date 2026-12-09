import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mindbody } from './index';
import { MINDBODY_EVENTS } from './webhooks';

// Two businesses share one webhook endpoint (as on Hub). A Mindbody delivery names its business in
// eventData.siteId, so it is routed to the tenant whose stored site_id matches, with no ?tenantId=,
// and checked with that tenant's own signing keys (webhook_signature, one per subscription).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; siteId: string; signingKey: string };
const TENANTS: Record<'harbor' | 'northside', Tenant> = {
	harbor: {
		key: '3c9f0e2a7b4d4f18a6e15c2d9b07f4e1',
		siteId: '-99',
		signingKey: 'Xk3tR9vLp2QwZ8nB5cF1hJ7mD4sG6yA0',
	},
	northside: {
		key: '8e1b4d7a2c5f4e09b3d6a9c2f5e8b1d4',
		siteId: '5734',
		signingKey: 'Qm7Wc2Lr9Tz4Kx1Nb8Vh5Jd3Fs6Gp0Ya',
	},
};

function delivery(siteId: string, signingKey: string) {
	const body = JSON.stringify({
		messageId: 'ASwFMoA2Q5UKw69g3RDbvU',
		eventId: 'client.created',
		eventSchemaVersion: 1,
		eventInstanceOriginationDateTime: '2026-12-08T17:12:00Z',
		eventData: {
			...MINDBODY_EVENTS['client.created'].example,
			siteId: Number(siteId),
		},
	});
	return {
		headers: {
			'content-type': 'application/json',
			'x-mindbody-signature': `sha256=${createHmac('sha256', signingKey).update(body).digest('base64')}`,
		},
		body,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'mindbody', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'mindbody-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'mindbody-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [mindbody()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const keys = corsair.withTenant(tenantId).mindbody.keys;
		await keys.issue_new_dek();
		await keys.set_api_key(tenant.key);
		await keys.set_site_id(tenant.siteId);
		await keys.set_webhook_signature(tenant.signingKey);
	}
	return { corsair, testDb };
}

jest.spyOn(console, 'error').mockImplementation(() => undefined);

it("routes each delivery by eventData.siteId and checks it with that tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const { headers, body } = delivery(tenant.siteId, tenant.signingKey);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'mindbody',
				action: 'client.created',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery signed with the other tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery(
			TENANTS.harbor.siteId,
			TENANTS.northside.signingKey,
		);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				plugin: 'mindbody',
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});

it('refuses a delivery for a site no tenant has (the default tenant has no key)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const { headers, body } = delivery('8080', TENANTS.harbor.signingKey);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				plugin: 'mindbody',
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});

it('checks every signing key a tenant stored (one per subscription, X13)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const second = 'Nw4Hb7Tq1Zc8Rm5Kx2Vf9Jp6Ld3Gs0Ye';
		const { headers, body } = delivery(TENANTS.northside.siteId, second);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				response: { success: false, statusCode: 401 },
			},
		);
		await corsair
			.withTenant('northside')
			.mindbody.keys.set_webhook_signature(
				`${TENANTS.northside.signingKey} ${second}`,
			);
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				response: { success: true },
			},
		);
		const first = delivery(
			TENANTS.northside.siteId,
			TENANTS.northside.signingKey,
		);
		await expect(
			processWebhook(corsair, first.headers, first.body),
		).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		testDb.cleanup();
	}
});
