import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { outreach } from './index';

// Two tenants share one webhook endpoint (as on Hub). An Outreach delivery names no org or
// webhook, so each tenant's webhook URL ends in ?tenantId=<tenant>, and the delivery is checked
// with that tenant's stored signing secret (X30, X55, Y23).

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	acme: 'acme-outreach-webhook-secret-7f3a',
	globex: 'globex-outreach-webhook-secret-2c9d',
} as const;

// The task.completed delivery of developers.outreach.io/api/webhooks (Payload sent).
const BODY = JSON.stringify({
	data: {
		type: 'task',
		id: 1,
		attributes: {
			completed: true,
			completedAt: '2017-01-01T00:00:00',
			state: 'completed',
		},
	},
	meta: { deliveredAt: '2017-01-01T00:00:01', eventName: 'task.completed' },
});

function delivery(secret: string) {
	return {
		'content-type': 'application/json',
		'outreach-webhook-signature': createHmac('sha256', secret)
			.update(BODY)
			.digest('hex'),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'outreach', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'outreach-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'outreach-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [outreach()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.outreach.keys.issue_new_dek();
		await scoped.outreach.keys.set_webhook_signature(secret);
	}
	return { corsair, testDb };
}

it('routes each delivery by ?tenantId= and checks it with that tenant secret', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, secret] of Object.entries(SECRETS)) {
			await expect(
				processWebhook(corsair, delivery(secret), BODY, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'outreach',
				action: 'task.completed',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses one tenant's delivery sent to the other tenant's URL", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		await expect(
			processWebhook(corsair, delivery(SECRETS.globex), BODY, {
				tenantId: 'acme',
			}),
		).resolves.toMatchObject({
			plugin: 'outreach',
			response: { success: false, statusCode: 401 },
		});
		// Without ?tenantId= it runs as the default tenant, which has no secret.
		await expect(
			processWebhook(corsair, delivery(SECRETS.acme), BODY),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});
