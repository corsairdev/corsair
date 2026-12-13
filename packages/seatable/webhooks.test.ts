import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { SeaTableContext } from './index';
import { seatable } from './index';
import { webhooks } from './webhooks';

const secret = 'offline-north';
const accountId = 'a86f97d21f4342a9b33edcee8a38666f';
const payload = {
	event: 'update',
	data: {
		dtable_uuid: accountId,
		op_type: 'modify_row',
		op_time: 1649929622.589,
		table_id: '0000',
		row_id: 'Bko1e60YT-egit2SljWSZA',
		row_count: 2,
		row_data: [{ new_value: 'private' }],
	},
};
const rawBody = JSON.stringify(payload);
const route = {};
const credential = 'X-Seatable-Signature';
const sign = (body: string) => ({
	[credential]:
		'sha256=' + createHmac('sha256', secret).update(body).digest('hex'),
});
const headers = sign(rawBody);

// Supply only the fields read by the handler so missing credentials can be tested in isolation.
const ctx = {
	key: secret,
	keys: { get_webhook_id: async () => accountId },
} as unknown as SeaTableContext;
const handle = webhooks.events.received.handler;
const request = { payload, rawBody, headers };
it('accepts the documented delivery and excludes private content', async () => {
	const result = await handle(ctx, request);
	expect(result.success).toBe(true);
	expect(JSON.stringify(result.data)).not.toContain('private');
});
it('requires raw bytes and never trusts a separately parsed payload', async () => {
	expect((await handle(ctx, { payload, headers })).success).toBe(false);
	const raw = JSON.stringify({
		...payload,
		data: { ...payload.data, dtable_uuid: 'b'.repeat(32) },
	});
	expect(
		(await handle(ctx, { payload, rawBody: raw, headers: sign(raw) })).success,
	).toBe(false);
});
it.each([
	'insert_row',
	'delete_row',
	'add_link',
	'remove_link',
	'update_links',
	'update_rows_links',
])('accepts signed %s events', async (op_type) => {
	const raw = JSON.stringify({
		...payload,
		data: { ...payload.data, op_type, link_id: 'abcd' },
	});
	expect(
		(await handle(ctx, { payload, rawBody: raw, headers: sign(raw) })).success,
	).toBe(true);
});

it('rejects a changed account or malformed raw body', async () => {
	for (const body of ['bad', rawBody + ' '])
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
	const build = seatable({ key: 'option' }).keyBuilder!;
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
		await createIntegrationAndAccount(db.db, 'seatable', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'seatable-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'seatable-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				seatable({ webhookHooks: { events: { received: { after } } } }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['north', 'south']) {
			const keys = client.withTenant(tenant).seatable.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant === 'north' ? accountId : 'other');
			await keys.set_webhook_secret('offline-' + tenant);
		}
		await expect(
			processWebhook(client, headers, rawBody),
		).resolves.toMatchObject({
			plugin: 'seatable',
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
				{ plugin: 'seatable', hubVerified: true },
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
