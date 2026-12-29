import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { IlertContext } from './index';
import { ilert } from './index';
import { webhooks } from './webhooks';

const secret = 'offline-north';
const payload = {
	corsairAccount: 'north',
	eventId: '7b21f505-bd0f-49a2-bf8f-f238919b23fc',
	eventType: 'alert-created',
	timestamp: '2026-11-23T10:37:51.838Z',
	id: '12797430',
	summary: 'private',
	hubVerified: true,
};
it.each([
	'alert-created',
	'alert-acknowledged',
	'alert-assigned',
	'alert-auto-escalated',
	'alert-escalation-ended',
	'alert-raised',
	'alert-not-resolved',
	'alert-resolved',
	'alert-auto-resolved',
	'alert-responder-added',
	'alert-responder-removed',
	'alert-channel-attached',
	'alert-channel-detached',
	'op-incident-opened',
	'op-incident-updated',
	'op-incident-status-changed',
	'op-incident-resolved',
	'op-incident-not-resolved',
	'op-incident-deleted',
	'op-incident-comment-added',
	'op-incident-responder-added',
	'op-incident-responder-removed',
	'op-incident-responder-updated',
	'op-incident-channel-attached',
	'op-incident-channel-detached',
	'op-incident-postmortem-linked',
])('accepts %s', async (eventType) => {
	await expect(
		handle(ctx, { headers, payload: { ...payload, eventType } }),
	).resolves.toMatchObject({ success: true, data: { eventType } });
});
const rawBody = JSON.stringify(payload);
const route = {};
const credential = 'X-Ilert-Token';
const headers = { [credential]: secret };
// Supply only the fields read by the handler so missing credentials can be tested in isolation.
const ctx = {
	key: secret,
	keys: { get_webhook_id: async () => 'north' },
} as unknown as IlertContext;
const handle = webhooks.events.received.handler;
const request = { payload, rawBody, headers };

it('rejects a changed account or malformed raw body', async () => {
	for (const body of [
		'bad',
		JSON.stringify({ ...payload, corsairAccount: 'south' }),
	])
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
	await expect(
		handle(ctx, { ...trusted, payload: { ...payload, eventType: 'unknown' } }),
	).resolves.toMatchObject({ success: false });
	await expect(
		handle(
			{ ...ctx, keys: { get_webhook_id: async () => 'south' } as never },
			trusted,
		),
	).resolves.toMatchObject({ success: false });
});
it('never fills partial account credentials from options', async () => {
	const build = ilert({ key: 'option' }).keyBuilder!;
	for (const keys of [
		{ get_webhook_secret: async () => secret },
		{ get_webhook_id: async () => 'north' },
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
		await createIntegrationAndAccount(db.db, 'ilert', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'ilert-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'ilert-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [ilert({ webhookHooks: { events: { received: { after } } } })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['north', 'south']) {
			const keys = client.withTenant(tenant).ilert.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant);
			await keys.set_webhook_secret('offline-' + tenant);
		}
		await expect(
			processWebhook(client, headers, rawBody),
		).resolves.toMatchObject({
			plugin: 'ilert',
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
				{ plugin: 'ilert', hubVerified: true },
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
