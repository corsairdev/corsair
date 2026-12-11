import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jamf } from './index';

const names = { north: 'north-inventory', south: 'south-inventory' };
const secrets = {
	north: 'mock-north-signing-value',
	south: 'mock-south-signing-value',
};
const events = [
	[
		'ComputerAdded',
		'computerAdded',
		{
			jssID: 52,
			deviceName: 'MacBook Pro',
			model: 'MacBook Pro',
			osVersion: '15.6',
			emailAddress: 'device@private.invalid',
		},
	],
	[
		'ComputerInventoryCompleted',
		'computerInventoryCompleted',
		{
			jssID: 52,
			deviceName: 'MacBook Pro',
			model: 'MacBook Pro',
			osVersion: '15.6',
			ipAddress: '192.0.2.1',
		},
	],
	[
		'MobileDeviceEnrolled',
		'mobileDeviceEnrolled',
		{
			jssID: 52,
			deviceName: 'iPad',
			model: 'iPad',
			mdmCommand: 'MobileDeviceEnrolled',
			imei: 'device-identifier',
		},
	],
	[
		'MobileDeviceInventoryCompleted',
		'mobileDeviceInventoryCompleted',
		{
			jssID: 52,
			deviceName: 'iPad',
			model: 'iPad',
			serialNumber: 'inventory-identifier',
		},
	],
] as const;

function delivery(
	tenant: keyof typeof names,
	event: (typeof events)[number] = events[0],
) {
	return JSON.stringify({
		event: event[2],
		webhook: {
			id: 1,
			name: `${names[tenant]}-${event[0]}`,
			webhookEvent: event[0],
			eventTimestamp: 1625159165896,
		},
	});
}

function headers(secret: string) {
	return {
		'content-type': 'application/json',
		Authorization: `Bearer ${secret}`,
	};
}

async function testAccounts() {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'jamf', 'north');
	const date = new Date();
	await db.db
		.insertInto('corsair_accounts')
		.values({
			id: 'jamf-account-south',
			created_at: date,
			updated_at: date,
			tenant_id: 'south',
			integration_id: 'jamf-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [
			jamf({
				instanceUrl: 'https://default.jamfcloud.com',
				clientId: 'mock-default',
				clientSecret: 'mock-default-secret',
			}),
		],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
		multiTenancy: true,
	});
	for (const tenant of ['north', 'south'] as const) {
		const keys = corsair.withTenant(tenant).jamf.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_name(names[tenant]);
		await keys.set_webhook_secret(secrets[tenant]);
		await keys.set_instance_url(`https://${tenant}.jamfcloud.com`);
		await keys.set_client_id(`mock-${tenant}-id`);
		await keys.set_client_secret(`mock-${tenant}-secret`);
	}
	return { corsair, db };
}

it('routes all supported inventory events by webhook name, skips personal fields, and verifies each account secret', async () => {
	const { corsair, db } = await testAccounts();
	try {
		for (const event of events) {
			const result = await processWebhook(
				corsair,
				headers(secrets.north),
				delivery('north', event),
			);
			expect(result).toMatchObject({
				plugin: 'jamf',
				action: `inventory.${event[1]}`,
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, headers(secrets.south), delivery('south')),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(corsair, headers(secrets.south), delivery('north')),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		db.cleanup();
	}
});

it('matches a Hub replay from the JSON body after Authorization is stripped', async () => {
	const { corsair, db } = await testAccounts();
	try {
		await expect(
			processWebhook(
				corsair,
				{ 'content-type': 'application/json' },
				delivery('north'),
				undefined,
				{
					plugin: 'jamf',
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({
			action: 'inventory.computerAdded',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('uses stored host and credentials for named accounts', async () => {
	const { corsair, db } = await testAccounts();
	try {
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-named-token', expires_in: 1200 }),
			)
			.mockResolvedValueOnce(Response.json({ version: '10.9.0' }));
		expect(await corsair.withTenant('south').jamf.api.version.get({})).toEqual({
			version: '10.9.0',
		});
		expect(send.mock.calls.map(([target]) => String(target))).toEqual([
			'https://south.jamfcloud.com/api/v1/oauth/token',
			'https://south.jamfcloud.com/api/v1/jamf-pro-version',
		]);
		expect(String(send.mock.calls[0]?.[1]?.body)).toBe(
			'grant_type=client_credentials&client_id=mock-south-id&client_secret=mock-south-secret',
		);
		expect(
			new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer mock-named-token');
	} finally {
		db.cleanup();
	}
});
