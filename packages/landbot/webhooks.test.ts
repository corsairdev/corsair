import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { LandbotContext } from './index';
import { landbot } from './index';
import { webhooks } from './webhooks';

const secret = 'offline-north';
const accountId = '42';
const payload = {
	messages: [
		{
			type: 'text',
			timestamp: 1780054017.5,
			channel: { id: 42 },
			customer: { id: 7 },
			data: { body: 'private' },
			_raw: { uuid: 'message-id' },
		},
	],
};
const rawBody = JSON.stringify(payload);
const route = {};
const credential = 'Authorization';
const headers = { [credential]: 'Token ' + secret };

// Supply only the fields read by the handler so missing credentials can be tested in isolation.
const ctx = {
	key: secret,
	keys: { get_webhook_id: async () => accountId },
} as unknown as LandbotContext;
const handle = webhooks.events.received.handler;
const request = { payload, rawBody, headers };
it('accepts the documented delivery and excludes private content', async () => {
	const result = await handle(ctx, request);
	expect(result.success).toBe(true);
	expect(JSON.stringify(result.data)).not.toContain('private');
});

it('rejects a changed account or malformed raw body', async () => {
	for (const body of ['bad', JSON.stringify({ messages: [] })])
		await expect(
			handle(ctx, { ...request, rawBody: body }),
		).resolves.toMatchObject({ success: false });
});
// Account checks
it('rejects missing, repeated and wrong credentials and untrusted flags', async () => {
	for (const key of ['', 'wrong'])
		await expect(handle({ ...ctx, key }, request)).resolves.toMatchObject({
			success: false,
		});
	for (const h of [
		{ ...route, hubVerified: 'true' },
		{ ...headers, [credential]: [headers[credential]] },
		{ ...headers, [credential.toLowerCase()]: headers[credential] },
	])
		await expect(
			handle(ctx, { ...request, headers: h }),
		).resolves.toMatchObject({ success: false });
});
it('keeps validation and routing on trusted deliveries', async () => {
	const trusted = { payload, headers: route, hubVerified: true };
	await expect(handle({ ...ctx, key: '' }, trusted)).resolves.toMatchObject({
		success: true,
	});
	await expect(handle(ctx, { ...trusted, payload: {} })).resolves.toMatchObject(
		{ success: false },
	);
	await expect(
		handle(
			{ ...ctx, keys: { get_webhook_id: async () => 'south' } as never },
			trusted,
		),
	).resolves.toMatchObject({ success: false });
});
it('never fills partial account credentials from options', async () => {
	const build = landbot({ key: 'option' }).keyBuilder!;
	for (const keys of [
		{ get_webhook_secret: async () => secret },
		{ get_webhook_id: async () => accountId },
	])
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount: false,
					keys,
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).rejects.toThrow();
});
it('dispatches only to the linked tenant with a minimal after-hook result', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'landbot', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'landbot-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'landbot-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [landbot({ webhookHooks: { events: { received: { after } } } })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['north', 'south']) {
			const keys = client.withTenant(tenant).landbot.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant === 'north' ? accountId : 'other');
			await keys.set_webhook_secret('offline-' + tenant);
		}
		await expect(
			processWebhook(client, headers, rawBody),
		).resolves.toMatchObject({
			plugin: 'landbot',
			action: 'events.received',
			response: { success: true },
		});
		await expect(
			processWebhook(client, headers, rawBody, { tenantId: 'south' }),
		).resolves.toMatchObject({ response: { success: false } });
		await expect(
			processWebhook(
				client,
				route,
				rawBody,
				{ tenantId: 'north' },
				{ plugin: 'landbot', hubVerified: true },
			),
		).resolves.toMatchObject({ response: { success: true } });
		expect(after.mock.calls.map(([context]) => context.tenantId)).toEqual([
			'north',
			'north',
		]);
		expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toMatch(
			/private|offline|hubVerified/,
		);
	} finally {
		db.cleanup();
	}
});

it('matches a literal comma in the secret but rejects combined credentials', async () => {
	const key = 'offline,north';
	const attempt = (value: string) =>
		handle({ ...ctx, key }, { ...request, headers: { Authorization: value } });
	expect((await attempt('Token ' + key)).success).toBe(true);
	expect((await attempt('Token ' + key + ', Token ' + key)).success).toBe(
		false,
	);
});
