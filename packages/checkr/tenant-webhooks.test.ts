import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { checkr } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Two tenants share one endpoint. Each stores its Checkr account_id and API key through the keys
// API; events come in without a tenant id, so the tenant matcher (account_id) and keyBuilder pick
// the tenant and the key the event must be signed with (Y53).

const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	harbor: { account: '5d78dfa52ea938723b2f2ba3', key: 'harbor-secret-key' },
	northside: {
		account: '6e89e0b63fb049834c3g3cb4',
		key: 'northside-secret-key',
	},
} as const;

function event(account: string) {
	return JSON.stringify({
		id: 'ev1',
		object: 'event',
		type: 'report.completed',
		data: { object: { id: 'r1', object: 'report' } },
		account_id: account,
	});
}

function signed(body: string, key: string) {
	return {
		'content-type': 'application/json',
		'x-checkr-signature': createHmac('sha256', key).update(body).digest('hex'),
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'checkr', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'checkr-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'checkr-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [checkr()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	await corsair.keys.checkr.issue_new_dek();
	for (const [tenantId, { account, key }] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.checkr.keys.issue_new_dek();
		await scoped.checkr.keys.set_account_id(account);
		await scoped.checkr.keys.set_api_key(key);
	}
	return { corsair, testDb };
}

it("routes each event to its account's tenant and checks that tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const { account, key } of Object.values(TENANTS)) {
			const body = event(account);
			const result = await processWebhook(corsair, signed(body, key), body);
			expect(result).toMatchObject({
				plugin: 'checkr',
				action: 'events.received',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses an event for one account signed with the other tenant's key", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		const body = event(TENANTS.northside.account);
		const result = await processWebhook(
			corsair,
			signed(body, TENANTS.harbor.key),
			body,
		);
		expect(result).toMatchObject({
			plugin: 'checkr',
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});
