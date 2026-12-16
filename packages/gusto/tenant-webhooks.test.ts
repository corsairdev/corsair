import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gusto } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). Gusto signs every
// delivery of an app's subscription with that subscription's
// verification_token, so the key sits on the integration (`webhook_secret`);
// the `webhookSecret` option covers the default tenant only (Y23, rule 13).
// Payload from docs.gusto.com/app-integrations/docs/payroll-events.

const KEK = '0123456789abcdef0123456789abcdef';
const APP_TOKEN = 'asefasedfe23e234easd';
const DEFAULT_ONLY_TOKEN = 'default-tenant-token-9c41';
const TENANTS = {
	harbor: '5df911a0-e8e9-412d-8aaf-a46ad193dd96',
	northside: '7b1d0df1-6403-4a06-8768-c1dd7d24d27a',
} as const;

function payrollUpdated(company: string): string {
	return JSON.stringify({
		uuid: 'e5540567-a6ee-4ce8-bf3e-a12c563db54c',
		event_type: 'payroll.updated',
		resource_type: 'Company',
		resource_uuid: company,
		entity_type: 'Payroll',
		entity_uuid: 'c02f2c32-34f7-4128-9145-7d49f0c3f355',
		timestamp: 1671058841,
	});
}

function signed(body: string, key: string) {
	return {
		'content-type': 'application/json',
		'x-gusto-signature': createHmac('sha256', key).update(body).digest('hex'),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'gusto', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'gusto-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'gusto-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [
			gusto({ authType: 'oauth_2', webhookSecret: DEFAULT_ONLY_TOKEN }),
		],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	await corsair.keys.gusto.issue_new_dek();
	await corsair.keys.gusto.set_webhook_secret(APP_TOKEN);
	for (const [tenantId, company] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.gusto.keys.issue_new_dek();
		await scoped.gusto.keys.set_company_uuid(company);
	}
	return { corsair, testDb };
}

// Y53: no tenantId; the event's resource_uuid finds the tenant whose stored
// company_uuid matches, and the handler refuses a company the tenant isn't
// connected to, so a success means the right tenant took it.
it("routes each company's delivery to its tenant, signed with the app's stored token", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const company of Object.values(TENANTS)) {
			const body = payrollUpdated(company);
			await expect(
				processWebhook(corsair, signed(body, APP_TOKEN), body),
			).resolves.toMatchObject({
				plugin: 'gusto',
				action: 'payrolls.event',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses a named tenant's delivery for another company, though the app's key signed it", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const body = payrollUpdated(TENANTS.northside);
		await expect(
			processWebhook(corsair, signed(body, APP_TOKEN), body, {
				tenantId: 'harbor',
			}),
		).resolves.toMatchObject({
			plugin: 'gusto',
			response: { success: false, statusCode: 403 },
		});
		await expect(
			processWebhook(corsair, signed(body, APP_TOKEN), body, {
				tenantId: 'northside',
			}),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		testDb.cleanup();
	}
});

it("refuses a named tenant's delivery signed with the default tenant's option or another key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const body = payrollUpdated(TENANTS.northside);
		for (const key of [DEFAULT_ONLY_TOKEN, 'another-apps-token-77']) {
			for (const options of [{ tenantId: 'northside' }, undefined]) {
				await expect(
					processWebhook(corsair, signed(body, key), body, options),
				).resolves.toMatchObject({
					plugin: 'gusto',
					response: { success: false, statusCode: 401 },
				});
			}
		}
	} finally {
		testDb.cleanup();
	}
});
