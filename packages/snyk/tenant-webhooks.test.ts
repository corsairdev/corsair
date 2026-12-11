import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { snyk } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). A snapshot names its
// Snyk organization (org.id); the account that stored that org_id gets it and
// checks the signature with its own webhook secret (X30).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { key: string; org: string; secret: string };
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: {
		key: 'acme-snyk-token-7f3e',
		org: '4a18d42f-0706-4ad0-b127-24078731fbed',
		secret: 'acme-snyk-webhook-secret',
	},
	globex: {
		key: 'globex-snyk-token-2b9d',
		org: 'a04d9cbd-ae6e-44af-b573-0556b0ad4bd2',
		secret: 'globex-snyk-webhook-secret',
	},
};

function snapshot(tenant: Tenant, signWith = tenant.secret) {
	const body = JSON.stringify({
		project: {
			id: 'af137b96-6966-46c1-826b-2e79ac49bbd9',
			name: 'snyk/goof',
			origin: 'github',
			type: 'maven',
		},
		org: { id: tenant.org, name: 'My Org', slug: 'my-org' },
		group: { id: 'a060a49f-636e-480f-9e14-38e773b2a97f', name: 'ACME Inc.' },
		newIssues: [],
		removedIssues: [],
	});
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'user-agent': 'Snyk-Webhooks/044aadd',
			'x-snyk-event': 'project_snapshot/v0',
			'x-snyk-transport-id': '998fe884-18a0-45db-8ae0-e379eea3bc0a',
			'x-hub-signature': `sha256=${createHmac('sha256', signWith).update(body).digest('hex')}`,
		},
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'snyk', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'snyk-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'snyk-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [snyk()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.snyk.keys.issue_new_dek();
		await scoped.snyk.keys.set_api_key(tenant.key);
		await scoped.snyk.keys.set_org_id(tenant.org);
		await scoped.snyk.keys.set_webhook_signature(tenant.secret);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it('routes snapshots on one shared endpoint to the tenant that stored the organization', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const delivery = snapshot(tenant);
			await expect(
				processWebhook(corsair, delivery.headers, delivery.body),
			).resolves.toMatchObject({
				plugin: 'snyk',
				action: 'projects.snapshotCreated',
				response: { success: true },
			});
		}
		// Deliveries are checked with the stored secret alone: no call to Snyk.
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		testDb.cleanup();
	}
});

it("refuses a snapshot that names one tenant's organization but is signed with another's secret", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const forged = snapshot(TENANTS.acme, TENANTS.globex.secret);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		testDb.cleanup();
	}
});
