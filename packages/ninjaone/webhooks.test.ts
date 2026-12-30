import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ninjaone } from './index';

const example = {
	id: 321,
	activityTime: 1704096000,
	deviceId: 12,
	activityType: 'CONDITION',
	statusCode: 'TRIGGERED',
	severity: 'MAJOR',
};

const names = { north: 'north-inventory', south: 'south-inventory' };
const secrets = {
	north: 'mock-north-signing-value',
	south: 'mock-south-signing-value',
};
function delivery() {
	return {
		...example,
		userId: 55,
		message: 'private detail',
		data: { token: 'private token' },
	};
}

function headers(tenant: keyof typeof names, secret: string) {
	return {
		'content-type': 'application/json',
		'X-Corsair-NinjaOne-Account': names[tenant],
		Authorization: `Bearer ${secret}`,
	};
}

async function testAccounts() {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'ninjaone', 'north');
	const date = new Date();
	await db.db
		.insertInto('corsair_accounts')
		.values({
			id: 'ninjaone-account-south',
			created_at: date,
			updated_at: date,
			tenant_id: 'south',
			integration_id: 'ninjaone-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [ninjaone({ onActivity: after })],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
		multiTenancy: true,
	});
	for (const tenant of ['north', 'south'] as const) {
		const keys = corsair.withTenant(tenant).ninjaone.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_account(names[tenant]);
		await keys.set_webhook_secret(secrets[tenant]);
	}
	return { corsair, db, after };
}

it('routes activity payloads through real tenant keys and excludes private fields', async () => {
	const { corsair, db, after } = await testAccounts();
	try {
		await expect(
			processWebhook(
				corsair,
				headers('north', secrets.north),
				JSON.stringify(delivery()),
			),
		).resolves.toMatchObject({
			plugin: 'ninjaone',
			action: 'activities.received',
			response: { success: true },
		});
		const result = await processWebhook(
			corsair,
			headers('south', secrets.south),
			JSON.stringify(delivery()),
		);
		expect(result).toMatchObject({
			plugin: 'ninjaone',
			action: 'activities.received',
			response: { success: true },
		});
		expect(after).toHaveBeenCalledTimes(2);
		expect(after.mock.calls[0]?.[1]).toMatchObject({
			success: true,
			data: example,
		});
		expect(after.mock.calls.map(([ctx]) => ctx.tenantId)).toEqual([
			'north',
			'south',
		]);
		expect(
			JSON.stringify(after.mock.calls.map(([, response]) => response)),
		).not.toMatch(/private detail|private token|userId/);
		await expect(
			processWebhook(
				corsair,
				headers('north', secrets.south),
				JSON.stringify(delivery()),
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		db.cleanup();
	}
});
