import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { getresponse } from './index';
import {
	getresponseWebhookEvents,
	getresponseWebhooksNested,
} from './webhooks';

// Read with require: a JSON import is outside the package's tsconfig file list (TS6307).
const payloads = require('./webhook-payloads.json') as Record<
	string,
	Record<string, unknown>
>;

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// GetResponse's 13 documented payload examples (apidocs.getresponse.com/v3/payloads),
// word for word except the example email and link domains (contoso.com).
const documented = payloads as Record<string, Record<string, unknown>>;

const KEK = '0123456789abcdef0123456789abcdef';
const SECRETS = {
	acme: 'acme-hook-secret-7d21',
	globex: 'globex-hook-secret-3f88',
};
const HEADERS = {
	'content-type': 'application/json',
	'x-webhook-type': 'contact_added',
	'x-webhook-id': '6c1f2a5e-91b4-4d1a-8b3e-0d2f7c9a1e44',
};

describe('documented payloads', () => {
	const names = Object.keys(getresponseWebhookEvents) as Array<
		keyof typeof getresponseWebhookEvents
	>;

	it('has one documented payload per event type', () => {
		expect(Object.keys(documented).sort()).toEqual(
			Object.values(getresponseWebhookEvents).sort(),
		);
	});

	it.each(names)(
		'%s matches and parses its documented payload',
		async (name) => {
			const [group, event] = name.split('.') as [string, string];
			const hooks = getresponseWebhooksNested as unknown as Record<
				string,
				Record<string, (typeof getresponseWebhooksNested)['contacts']['added']>
			>;
			const hook = hooks[group]?.[event];
			const body = documented[getresponseWebhookEvents[name]];
			expect(hook?.match({ headers: {}, body: body as never })).toBe(true);
			const result = await hook?.handler(
				{ key: 'documented-secret' } as never,
				{
					headers: HEADERS,
					body,
					payload: body as never,
					rawBody: JSON.stringify(body),
					query: { secret: 'documented-secret' },
				} as never,
			);
			expect(result).toMatchObject({
				success: true,
				data: body,
				returnToSender: { status: 'OK' },
			});
		},
	);
});

// Each tenant's GetResponse account id, as `account.accountId` names it.
const ACCOUNT_IDS = { acme: 'AcMe7', globex: 'GlBx9' } as const;

/** The documented contact_added delivery, from the tenant's account. */
function addedFor(tenant: keyof typeof ACCOUNT_IDS): string {
	const body = structuredClone(documented.contact_added) as {
		account: { accountId: string };
	};
	body.account.accountId = ACCOUNT_IDS[tenant];
	return JSON.stringify(body);
}

async function twoTenants(seen: string[] = []) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'getresponse', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'getresponse-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'getresponse-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [
			getresponse({
				webhookHooks: {
					contacts: {
						added: {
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
		await scoped.getresponse.keys.issue_new_dek();
		await scoped.getresponse.keys.set_webhook_signature(secret);
		await scoped.getresponse.keys.set_account_id(
			ACCOUNT_IDS[tenantId as keyof typeof ACCOUNT_IDS],
		);
	}
	return { corsair, testDb };
}

describe('two tenants on one endpoint (X55)', () => {
	it("routes each delivery by the URL's tenantId and takes only that tenant's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const body = JSON.stringify(documented.contact_added);
			for (const [tenantId, secret] of Object.entries(SECRETS)) {
				await expect(
					processWebhook(corsair, HEADERS, body, { tenantId, secret }),
				).resolves.toMatchObject({
					plugin: 'getresponse',
					action: 'contacts.added',
					response: { success: true, status: 'OK' },
				});
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery to one tenant's URL carrying the other tenant's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const result = await processWebhook(
				corsair,
				HEADERS,
				JSON.stringify(documented.contact_added),
				{ tenantId: 'globex', secret: SECRETS.acme },
			);
			expect(result).toMatchObject({
				plugin: 'getresponse',
				action: 'contacts.added',
				response: { success: false, statusCode: 401 },
			});
		} finally {
			testDb.cleanup();
		}
	});
});

describe('two tenants on one URL with no tenantId (Y53)', () => {
	it("routes each delivery by its account id and checks that tenant's secret", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			for (const tenant of ['globex', 'acme'] as const) {
				await expect(
					processWebhook(corsair, HEADERS, addedFor(tenant), {
						secret: SECRETS[tenant],
					}),
				).resolves.toMatchObject({
					plugin: 'getresponse',
					action: 'contacts.added',
					response: { success: true, status: 'OK' },
				});
			}
			expect(seen).toEqual(['globex', 'acme']);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery from one tenant's account carrying the other tenant's secret", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			await expect(
				processWebhook(corsair, HEADERS, addedFor('globex'), {
					secret: SECRETS.acme,
				}),
			).resolves.toMatchObject({
				plugin: 'getresponse',
				action: 'contacts.added',
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});
});
