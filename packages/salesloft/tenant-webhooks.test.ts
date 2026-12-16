import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { salesloft } from './index';

// Two tenants share one webhook endpoint (as on Hub). A Salesloft delivery is the bare record and
// names no team or subscription, so each tenant's subscription URL ends in ?tenantId=<tenant> and
// there is no routing id to store (Y53): the real key builder hands the handler that tenant's
// stored signing secret (X30, X55, Y23).

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	acme: 'acme-salesloft-webhook-secret-7f3a',
	globex: 'globex-salesloft-webhook-secret-2c9d',
} as const;

// A person_updated delivery: GET /v2/people/{id} example values.
const BODY = JSON.stringify({
	id: 1,
	first_name: 'Pat',
	last_name: 'Johnson',
	title: 'Sales Development Representative',
});

function delivery(secret: string) {
	return {
		'content-type': 'application/json',
		'x-salesloft-event': 'person_updated',
		'x-salesloft-signature': createHmac('sha1', secret)
			.update(BODY)
			.digest('hex'),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'salesloft', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'salesloft-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'salesloft-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [salesloft()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.salesloft.keys.issue_new_dek();
		await scoped.salesloft.keys.set_webhook_signature(secret);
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
				plugin: 'salesloft',
				action: 'person.updated',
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
			plugin: 'salesloft',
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
