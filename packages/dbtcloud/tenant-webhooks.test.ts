import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dbtcloud } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). A delivery names its
// dbt Cloud account (accountId); the connected account that stored that
// account_id gets it, and the plugin's real key builder hands the handler that
// account's own webhook secret (Y53).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; account: number; secret: string };
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: {
		key: 'dbtc_acme-token-7f3e',
		account: 43786,
		secret: 'acme-hmac-5d1f',
	},
	globex: {
		key: 'dbtc_globex-token-2b9d',
		account: 70112,
		secret: 'globex-hmac-8c2a',
	},
};

function completed(tenant: Tenant, signWith = tenant.secret) {
	const body = JSON.stringify({
		accountId: tenant.account,
		webhookId: 'wsu_12345abcde',
		eventId: 'wev_2L6ZDoilyiWzKkSA59Gmc2d7FDD',
		timestamp: '2026-12-10T04:12:35.789265936Z',
		eventType: 'job.run.completed',
		webhookName: 'Run alerts',
		data: {
			jobId: '908811',
			jobName: 'Nightly build',
			runId: '41250733',
			runStatus: 'Success',
			runStatusCode: 10,
			runStartedAt: '2026-12-10T04:10:07Z',
			runFinishedAt: '2026-12-10T04:12:32Z',
		},
	});
	return {
		body,
		headers: {
			'content-type': 'application/json',
			authorization: createHmac('sha256', signWith).update(body).digest('hex'),
		},
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'dbtcloud', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'dbtcloud-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'dbtcloud-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [dbtcloud()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.dbtcloud.keys.issue_new_dek();
		await scoped.dbtcloud.keys.set_api_key(tenant.key);
		await scoped.dbtcloud.keys.set_account_id(String(tenant.account));
		await scoped.dbtcloud.keys.set_webhook_signature(tenant.secret);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it('routes deliveries on one shared endpoint to the tenant that stored the dbt Cloud account', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const delivery = completed(tenant);
			await expect(
				processWebhook(corsair, delivery.headers, delivery.body),
			).resolves.toMatchObject({
				plugin: 'dbtcloud',
				action: 'jobs.runCompleted',
				response: { success: true },
			});
		}
		// Deliveries are checked with the stored secret alone: no call to dbt Cloud.
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery that names one tenant's account but is signed with another's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const forged = completed(TENANTS.acme, TENANTS.globex.secret);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});
