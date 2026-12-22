import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { acuityscheduling } from './index';

// Two tenants share one webhook endpoint (as on Hub). An Acuity delivery names no account, so
// each tenant's webhook URL ends in ?tenantId=<tenant>, and the delivery is checked with that
// tenant's own API key (X30, X55).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; userId: string };
const TENANTS: Record<'harbor' | 'northside', Tenant> = {
	harbor: { key: 'c9f1e7a24b6d38f05a2e9c71d4b8f362', userId: '24681357' },
	northside: { key: '7d2a5c8e1f4b9036a7c2e5d8b1f40a63', userId: '13572468' },
};
const BODY =
	'action=scheduled&id=1184620539&calendarID=9817342&appointmentTypeID=61423877';

function delivery(key: string) {
	return {
		headers: {
			'content-type': 'application/x-www-form-urlencoded',
			'x-acuity-signature': createHmac('sha256', key)
				.update(BODY)
				.digest('base64'),
		},
		body: Object.fromEntries(new URLSearchParams(BODY)),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'acuityscheduling', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'acuityscheduling-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'acuityscheduling-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [acuityscheduling()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.acuityscheduling.keys.issue_new_dek();
		await scoped.acuityscheduling.keys.set_api_key(tenant.key);
		await scoped.acuityscheduling.keys.set_user_id(tenant.userId);
	}
	return { corsair, testDb };
}

it('routes each delivery by ?tenantId= and checks it with that tenant key', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, tenant] of Object.entries(TENANTS)) {
			const { headers, body } = delivery(tenant.key);
			await expect(
				processWebhook(corsair, headers, body, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'acuityscheduling',
				action: 'appointments.scheduled',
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
		const { headers, body } = delivery(TENANTS.northside.key);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'harbor' }),
		).resolves.toMatchObject({
			plugin: 'acuityscheduling',
			response: { success: false, statusCode: 401 },
		});
		// Without ?tenantId= it runs as the default tenant, which has no key.
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{
				response: { success: false, statusCode: 401 },
			},
		);
	} finally {
		testDb.cleanup();
	}
});

it('checks a static webhook with the stored main admin key (webhook_signature)', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const adminKey = '5e3b9d1f7a2c48e6b0d4f8a1c3e5b7d9';
		const { headers, body } = delivery(adminKey);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'harbor' }),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await corsair
			.withTenant('harbor')
			.acuityscheduling.keys.set_webhook_signature(adminKey);
		await expect(
			processWebhook(corsair, headers, body, { tenantId: 'harbor' }),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		testDb.cleanup();
	}
});
