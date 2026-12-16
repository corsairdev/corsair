import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { samsara } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one endpoint (as on Hub). Each stores its org id and its
// webhooks' secret keys through the keys API; deliveries come in without a
// tenant id, so the plugin's tenant matcher (X-Samsara-Org-Id) and keyBuilder
// pick the tenant and its keys (Y53).

const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	harbor: {
		org: '53729',
		secret: Buffer.from('harbor-webhook-key-1').toString('base64'),
	},
	northside: {
		org: '61840',
		secret: Buffer.from('northside-webhook-key-2').toString('base64'),
	},
} as const;
const BODY = JSON.stringify({
	eventId: 'bf72239c-bebd-4c22-b64c-6fc692ef7c46',
	eventMs: 1587597109477,
	eventType: 'Ping',
	event: { text: 'Ping' },
});

function signed(org: string, secret: string) {
	const ts = '1587597109';
	const sig = createHmac('sha256', Buffer.from(secret, 'base64'))
		.update(`v1:${ts}:${BODY}`)
		.digest('hex');
	return {
		'content-type': 'application/json',
		'x-samsara-timestamp': ts,
		'x-samsara-signature': `v1=${sig}`,
		'x-samsara-org-id': org,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'samsara', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'samsara-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'samsara-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [samsara()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	await corsair.keys.samsara.issue_new_dek();
	for (const [tenantId, { org, secret }] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.samsara.keys.issue_new_dek();
		await scoped.samsara.keys.set_org_id(org);
		await scoped.samsara.keys.set_webhook_signature(secret);
	}
	return { corsair, testDb };
}

it("routes each delivery to the org's tenant and checks that tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const { org, secret } of Object.values(TENANTS)) {
			const result = await processWebhook(corsair, signed(org, secret), BODY);
			expect(result).toMatchObject({
				plugin: 'samsara',
				action: 'events.received',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery for one org signed with the other tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const result = await processWebhook(
			corsair,
			signed(TENANTS.northside.org, TENANTS.harbor.secret),
			BODY,
		);
		expect(result).toMatchObject({
			plugin: 'samsara',
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});
