import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { keap } from './index';

// Two tenants share one webhook endpoint (as on Hub). A Keap delivery names no app, so each
// tenant's hook URL ends in ?tenantId=<tenant>&secret=<that tenant's secret> (hooks.create adds
// the secret), and the real key builder hands the handler that tenant's stored secret (X55, X60).

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	acme: 'acme-keap-webhook-secret-7f3a',
	globex: 'globex-keap-webhook-secret-2c9d',
} as const;

const BODY = JSON.stringify({
	event_key: 'contact.edit',
	object_type: 'contact',
	object_keys: [{ id: 42, timestamp: '2026-12-10T10:00:00.000Z' }],
});
const HEADERS = { 'content-type': 'application/json' };

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'keap', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'keap-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'keap-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [keap()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.keap.keys.issue_new_dek();
		await scoped.keap.keys.set_webhook_signature(secret);
	}
	return { corsair, testDb };
}

it("routes each delivery by ?tenantId= and checks it with that tenant's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, secret] of Object.entries(SECRETS)) {
			await expect(
				processWebhook(corsair, HEADERS, BODY, { tenantId, secret }),
			).resolves.toMatchObject({
				plugin: 'keap',
				action: 'contact.edit',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses one tenant's secret on the other tenant's URL", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		await expect(
			processWebhook(corsair, HEADERS, BODY, {
				tenantId: 'acme',
				secret: SECRETS.globex,
			}),
		).resolves.toMatchObject({
			plugin: 'keap',
			response: { success: false, statusCode: 401 },
		});
		// Without ?tenantId= it runs as the default tenant, which has no secret.
		await expect(
			processWebhook(corsair, HEADERS, BODY, { secret: SECRETS.acme }),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

it("echoes Keap's X-Hook-Secret through processWebhook for the tenant's own URL only", async () => {
	const { corsair, testDb } = await twoTenants();
	const check = { ...HEADERS, 'x-hook-secret': 'keap-temporary-secret-77' };
	try {
		await expect(
			processWebhook(corsair, check, '', {
				tenantId: 'globex',
				secret: SECRETS.globex,
			}),
		).resolves.toMatchObject({
			plugin: 'keap',
			action: 'hookCheck',
			responseHeaders: { 'X-Hook-Secret': 'keap-temporary-secret-77' },
		});
		const refused = await processWebhook(corsair, check, '', {
			tenantId: 'globex',
			secret: SECRETS.acme,
		});
		expect(refused).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(refused).not.toHaveProperty('responseHeaders');
	} finally {
		testDb.cleanup();
	}
});
