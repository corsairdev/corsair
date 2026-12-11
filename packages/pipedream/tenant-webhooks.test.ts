import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pipedream } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one webhook endpoint (as on Hub). Pipedream's event body
// names no account, so each tenant's webhook URL names its Connect project
// (`?project_id=proj_...`); the connected account that stored that
// project_id gets the delivery, checked with its own signing key (Y104).

const KEK = '0123456789abcdef0123456789abcdef';
type Tenant = { project: string; key: string };
const TENANTS: Record<'acme' | 'globex', Tenant> = {
	acme: { project: 'proj_BgsRyvp', key: 'acme-signing-key-5d1f' },
	globex: { project: 'proj_Kd82mQa', key: 'globex-signing-key-8c2a' },
};

function event(signWith: string) {
	const body = JSON.stringify({ id: 'evt-1', rowNumber: 42 });
	const t = Math.floor(Date.now() / 1000);
	const hex = createHmac('sha256', signWith)
		.update(`${t}.${body}`)
		.digest('hex');
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-pd-signature': `t=${t},v1=${hex}`,
		},
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'pipedream', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'pipedream-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'pipedream-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [pipedream()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.pipedream.keys.issue_new_dek();
		await scoped.pipedream.keys.set_project_id(tenant.project);
		await scoped.pipedream.keys.set_webhook_signature(tenant.key);
	}
	return { corsair, testDb };
}

afterEach(() => jest.restoreAllMocks());

it('routes deliveries on one shared endpoint to the tenant that stored the project', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const { corsair, testDb } = await twoTenants();
	try {
		for (const tenant of Object.values(TENANTS)) {
			const delivery = event(tenant.key);
			await expect(
				processWebhook(corsair, delivery.headers, delivery.body, {
					project_id: tenant.project,
				}),
			).resolves.toMatchObject({
				plugin: 'pipedream',
				action: 'triggers.event',
				response: { success: true },
			});
		}
		// Deliveries are checked with the stored key alone: no call to Pipedream.
		expect(fetch).not.toHaveBeenCalled();
	} finally {
		testDb.cleanup();
	}
});

it("refuses a delivery that names one tenant's project but is signed with another's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const forged = event(TENANTS.globex.key);
		await expect(
			processWebhook(corsair, forged.headers, forged.body, {
				project_id: TENANTS.acme.project,
			}),
		).resolves.toMatchObject({ response: { success: false } });
	} finally {
		testDb.cleanup();
	}
});

it('never takes a delivery for a project no tenant stored, even signed with a stored key', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const stray = event(TENANTS.acme.key);
		const result = await processWebhook(corsair, stray.headers, stray.body, {
			project_id: 'proj_Unknown9',
		});
		expect(result).not.toMatchObject({ response: { success: true } });
	} finally {
		testDb.cleanup();
	}
});
