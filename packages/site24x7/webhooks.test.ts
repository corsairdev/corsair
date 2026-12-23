import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { site24x7 } from './index';

const secrets = {
	north: 'mock-north-hook-value',
	south: 'mock-south-hook-value',
};

function delivery(account: string, status = 'DOWN') {
	return JSON.stringify({
		account,
		status,
		monitor_name: 'DNS',
		monitor_type: 'DNS',
		alert_time: '1460363579476',
	});
}

function header(secret: string) {
	return {
		'content-type': 'application/json',
		'x-site24x7-webhook-secret': secret,
	};
}

async function fixture() {
	const db = createTestDatabase();
	await createIntegrationAndAccount(db.db, 'site24x7', 'north');
	const time = new Date();
	await db.db
		.insertInto('corsair_accounts')
		.values({
			id: 'site24x7-account-south',
			created_at: time,
			updated_at: time,
			tenant_id: 'south',
			integration_id: 'site24x7-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [site24x7({ region: 'eu' })],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
		multiTenancy: true,
	});
	for (const tenant of ['north', 'south'] as const) {
		const keys = corsair.withTenant(tenant).site24x7.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_name(tenant);
		await keys.set_webhook_secret(secrets[tenant]);
	}
	return { db, corsair };
}

it('authenticates two tenants by their routing names and rejects a cross-tenant secret', async () => {
	const { db, corsair } = await fixture();
	try {
		await expect(
			processWebhook(corsair, header(secrets.north), delivery('north')),
		).resolves.toMatchObject({
			action: 'alerts.changed',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, header(secrets.south), delivery('south', 'UP')),
		).resolves.toMatchObject({
			action: 'alerts.changed',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, header(secrets.south), delivery('north')),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				{ 'content-type': 'application/json' },
				delivery('north', 'CRITICAL'),
				undefined,
				{
					plugin: 'site24x7',
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({
			action: 'alerts.changed',
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('uses the configured European OAuth and API hosts for a named account', async () => {
	const { db, corsair } = await fixture();
	try {
		const keys = corsair.keys.site24x7;
		await keys.issue_new_dek();
		await keys.set_client_id('mock-client-id');
		await keys.set_client_secret('mock-client-secret');
		const north = corsair.withTenant('north');
		await north.site24x7.keys.set_refresh_token('mock-refresh-token');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-access-token',
					expires_in: 3600,
					token_type: 'Bearer',
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					code: 0,
					message: 'success',
					data: [{ name: 'DNS', id: 'DNS' }],
				}),
			);
		expect(await north.site24x7.api.monitorTypes.list({})).toMatchObject({
			code: 0,
			data: [{ name: 'DNS', id: 'DNS' }],
		});
		expect(send.mock.calls.map(([url]) => String(url))).toEqual([
			'https://accounts.zoho.eu/oauth/v2/token',
			'https://www.site24x7.eu/api/monitor_type_constants',
		]);
		const tokenForm = new URLSearchParams(
			String(send.mock.calls[0]?.[1]?.body),
		);
		expect(tokenForm.get('refresh_token')).toBe('mock-refresh-token');
		expect(tokenForm.get('grant_type')).toBe('refresh_token');
		expect(
			new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Zoho-oauthtoken mock-access-token');
		expect(site24x7({ region: 'eu' }).oauthConfig?.authUrl).toBe(
			'https://accounts.zoho.eu/oauth/v2/auth',
		);
	} finally {
		db.cleanup();
	}
});
