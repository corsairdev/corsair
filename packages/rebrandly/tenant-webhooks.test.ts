import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { rebrandly } from './index';

// Read with require: a JSON import is outside the package's tsconfig file list (TS6307).
// The documented Clickstream delivery (developers.rebrandly.com/docs/clickstream-overview).
const documented = require('./webhook-examples.json') as {
	data: Array<{ route: { creator: { workspace: { id: string } } } }>;
};

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	acme: 'acme-clickstream-secret-7d21',
	globex: 'globex-clickstream-secret-3f88',
};
// Each tenant's Rebrandly workspace, as `route.creator.workspace.id` names it.
const WORKSPACE_IDS = {
	acme: 'a1c2m3e4a5c6m7e8a9c0m1e2a3c4m5e6',
	globex: 'g1l2o3b4e5x6g7l8o9b0e1x2g3l4o5b6',
} as const;

function headers(secret: string): Record<string, string> {
	return { 'content-type': 'application/json', 'x-webhook-secret': secret };
}

/** The documented delivery, its click in the tenant's workspace. */
function clicksFor(tenant: keyof typeof WORKSPACE_IDS): string {
	const body = structuredClone(documented);
	for (const click of body.data) {
		click.route.creator.workspace.id = WORKSPACE_IDS[tenant];
	}
	return JSON.stringify(body);
}

async function twoTenants(seen: string[] = []) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'rebrandly', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'rebrandly-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'rebrandly-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [
			rebrandly({
				webhookHooks: {
					clicks: {
						stream: {
							after: async (ctx: unknown) => {
								seen.push(String((ctx as { tenantId?: string }).tenantId));
							},
						},
					},
				},
			}),
		],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, secret] of Object.entries(SECRETS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.rebrandly.keys.issue_new_dek();
		await scoped.rebrandly.keys.set_webhook_signature(secret);
		await scoped.rebrandly.keys.set_workspace_id(
			WORKSPACE_IDS[tenantId as keyof typeof WORKSPACE_IDS],
		);
	}
	return { corsair, testDb };
}

describe('two tenants on one endpoint (X55)', () => {
	it("routes each delivery by the URL's tenantId and takes only that tenant's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			for (const [tenantId, secret] of Object.entries(SECRETS)) {
				await expect(
					processWebhook(corsair, headers(secret), clicksFor('acme'), {
						tenantId,
					}),
				).resolves.toMatchObject({
					plugin: 'rebrandly',
					action: 'clicks.stream',
					response: { success: true },
				});
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery to one tenant's URL carrying the other tenant's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			await expect(
				processWebhook(corsair, headers(SECRETS.acme), clicksFor('globex'), {
					tenantId: 'globex',
				}),
			).resolves.toMatchObject({
				plugin: 'rebrandly',
				action: 'clicks.stream',
				response: { success: false, statusCode: 401 },
			});
		} finally {
			testDb.cleanup();
		}
	});
});

describe('two tenants on one URL with no tenantId (Y53)', () => {
	it("routes each delivery by its workspace id and checks that tenant's secret", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			for (const tenant of ['globex', 'acme'] as const) {
				await expect(
					processWebhook(corsair, headers(SECRETS[tenant]), clicksFor(tenant)),
				).resolves.toMatchObject({
					plugin: 'rebrandly',
					action: 'clicks.stream',
					response: { success: true },
				});
			}
			expect(seen).toEqual(['globex', 'acme']);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery from one tenant's workspace carrying the other tenant's secret", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			await expect(
				processWebhook(corsair, headers(SECRETS.acme), clicksFor('globex')),
			).resolves.toMatchObject({
				plugin: 'rebrandly',
				action: 'clicks.stream',
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});
});
