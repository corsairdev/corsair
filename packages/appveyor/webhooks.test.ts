import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { appveyor } from './index';
import example from './webhook-example.json';

const names = { north: 'north-inventory', south: 'south-inventory' };
const secrets = {
	north: 'mock-north-signing-value',
	south: 'mock-south-signing-value',
};
function delivery(eventName: 'build_success' | 'build_failure') {
	return {
		...example,
		eventName,
		eventData: {
			...example.eventData,
			commitAuthorEmail: 'author@example.invalid',
			jobs: [{ artifacts: [{ url: 'https://example.com/token/private' }] }],
		},
	};
}

function headers(tenant: keyof typeof names, secret: string) {
	return {
		'content-type': 'application/json',
		'X-Corsair-AppVeyor-Account': names[tenant],
		Authorization: `Bearer ${secret}`,
	};
}

async function testAccounts() {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'appveyor', 'north');
	const date = new Date();
	await db.db
		.insertInto('corsair_accounts')
		.values({
			id: 'appveyor-account-south',
			created_at: date,
			updated_at: date,
			tenant_id: 'south',
			integration_id: 'appveyor-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			appveyor({
				webhookHooks: { builds: { succeeded: { after }, failed: { after } } },
			}),
		],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
		multiTenancy: true,
	});
	for (const tenant of ['north', 'south'] as const) {
		const keys = corsair.withTenant(tenant).appveyor.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_account(names[tenant]);
		await keys.set_webhook_secret(secrets[tenant]);
	}
	return { corsair, db, after };
}

it('routes published success and failure envelopes through real tenant keys and excludes private fields', async () => {
	const { corsair, db, after } = await testAccounts();
	try {
		await expect(
			processWebhook(
				corsair,
				headers('north', secrets.north),
				JSON.stringify(delivery('build_success')),
			),
		).resolves.toMatchObject({
			plugin: 'appveyor',
			action: 'builds.succeeded',
			response: { success: true },
		});
		const result = await processWebhook(
			corsair,
			headers('south', secrets.south),
			JSON.stringify(delivery('build_failure')),
		);
		expect(result).toMatchObject({
			plugin: 'appveyor',
			action: 'builds.failed',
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
		).not.toMatch(/author@example|token\/private/);
		await expect(
			processWebhook(
				corsair,
				headers('north', secrets.south),
				JSON.stringify(delivery('build_success')),
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		db.cleanup();
	}
});
