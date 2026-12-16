import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { weatherapi } from './index';

const body = {
	id: 'evt_3f1c9a0b2d4e6f708192',
	created: '2026-11-03T14:20:00Z',
	webhook: { id: 12, name: 'Private' },
	location: { lat: 51.52 },
	type: 'weather.alert',
};
const raw = JSON.stringify(body, null, 2);
const header = 'x-weatherapi-signature';
const query = { tenantId: 'harbor', account: '12' };
function sign(secret = 'mock-harbor', time = Math.floor(Date.now() / 1000)) {
	const digest = createHmac('sha256', secret)
		.update(time + '.' + raw)
		.digest('hex');
	return { [header]: 't=' + time + ',v1=' + digest };
}
it('authenticates scoped deliveries and forwards only the allowed fields', async () => {
	const db = createTestDatabase();
	try {
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				weatherapi({ webhookHooks: { weather: { alert: { after } } } }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
		});
		for (const tenant of ['harbor', 'ridge', 'empty']) {
			if (tenant === 'harbor')
				await createIntegrationAndAccount(db.db, 'weatherapi', tenant);
			const keys = client.withTenant(tenant).weatherapi.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant === 'ridge' ? '13' : '12');
			if (tenant !== 'empty') await keys.set_webhook_secret('mock-' + tenant);
		}
		const failed = { response: { success: false } };
		for (const headers of [
			sign('wrong'),
			sign('mock-harbor', Math.floor(Date.now() / 1000) - 301),
			{ [header]: sign()[header] + ',t=1' },
			{ hubVerified: 'true' },
		]) {
			await expect(
				processWebhook(client, headers, raw, query, { plugin: 'weatherapi' }),
			).resolves.toMatchObject(failed);
		}
		await expect(
			processWebhook(client, sign(), raw + ' ', query, {
				plugin: 'weatherapi',
			}),
		).resolves.toMatchObject(failed);
		for (const tenantId of ['empty', 'ridge']) {
			await expect(
				processWebhook(client, sign(), raw, { ...query, tenantId }),
			).resolves.toMatchObject(failed);
		}
		const trusted = { plugin: 'weatherapi', hubVerified: true };
		await expect(
			processWebhook(client, {}, raw, { ...query, tenantId: 'ridge' }, trusted),
		).resolves.toMatchObject(failed);
		expect(after).not.toHaveBeenCalled();
		await expect(
			processWebhook(client, sign(), raw, query),
		).resolves.toMatchObject({
			action: 'weather.alert',
			response: { success: true },
		});
		expect(after.mock.calls[0][1].data).toEqual({
			id: body.id,
			type: body.type,
			created: body.created,
			webhook: { id: 12 },
		});
		for (const [action, type] of Object.entries({
			alert: 'weather.alert',
			condition: 'weather.condition',
			cleared: 'weather.condition.cleared',
			ping: 'ping',
		})) {
			const payload = { ...body, type };
			await expect(
				processWebhook(
					client,
					{},
					payload,
					{ ...query, tenantId: 'empty' },
					trusted,
				),
			).resolves.toMatchObject({
				action: 'weather.' + action,
				response: { success: true },
			});
		}
		const handler =
			client.withTenant('harbor').weatherapi.webhooks.weather.alert.handler;
		for (const headers of [
			{ [header]: [sign()[header], sign()[header]] },
			{ ...sign(), [header.toUpperCase()]: sign()[header] },
		]) {
			await expect(
				handler({ headers, rawBody: raw, payload: body, query }),
			).resolves.toMatchObject({ success: false });
		}
		await expect(
			handler({ headers: {}, payload: {}, hubVerified: true, query }),
		).resolves.toMatchObject({ success: false });
	} finally {
		db.cleanup();
	}
});
it('does not borrow the option API key for a partially stored account', async () => {
	const build = weatherapi({ key: 'configured' }).keyBuilder!;
	for (const field of ['get_webhook_secret', 'get_webhook_id']) {
		// Supply only the fields read by the handler so missing credentials can be tested in isolation.
		const ctx = {
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: { [field]: async () => 'partial' },
		};
		await expect(
			build(ctx as unknown as Parameters<typeof build>[0], 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	}
});

it.each(['get_webhook_id', 'get_webhook_secret'] as const)(
	'returns a sanitized retryable response if %s fails',
	async (field) => {
		const { webhooks } = await import('./webhooks');
		const keys = {
			get_webhook_id: async () => '12',
			get_webhook_secret: async () => 'mock-harbor',
			[field]: async () => {
				throw new Error('private storage error');
			},
		};
		const handler = webhooks.weather.alert.handler;
		const request = { headers: sign(), rawBody: raw, payload: body, query };
		await expect(
			handler({ keys } as unknown as Parameters<typeof handler>[0], request),
		).resolves.toEqual({
			success: false,
			statusCode: 503,
			error: 'Webhook credentials unavailable',
		});
	},
);
it.each([undefined, 'uninitialized'])(
	'keeps missing credentials non-retryable %#',
	async (state) => {
		const { webhooks } = await import('./webhooks');
		const keys = {
			get_webhook_id: async () => {
				if (state) throw new Error('No DEK found for account');
				return undefined;
			},
		};
		const handler = webhooks.weather.alert.handler;
		await expect(
			handler({ keys } as unknown as Parameters<typeof handler>[0], {
				headers: sign(),
				rawBody: raw,
				payload: body,
				query,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
