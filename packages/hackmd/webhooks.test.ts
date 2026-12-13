import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { HackmdContext } from './index';
import { hackmd } from './index';
import { webhooks } from './webhooks';

const secret = 'offline-north';
const payload = {
	eventId: 'c20f25b8-9d66-4d42-a90f-e452933b7a72',
	eventType: 'note.updated',
	apiVersion: '1.0.0',
	createdAt: new Date().toISOString(),
	data: { noteId: 'n' },
	triggerSource: { type: 'api', applicationName: 'private' },
	hubVerified: true,
};
const rawBody = JSON.stringify(payload, null, 2);
const sign = (body: string) =>
	'sha256=' + createHmac('sha256', secret).update(body).digest('hex');
const route = { 'X-HackMD-Hook-Id': 'north' };
const credential = 'X-HackMD-Signature';
const headers = {
	...route,
	[credential]: sign(rawBody),
	'X-HackMD-Timestamp': String(Math.floor(Date.now() / 1000)),
	'X-HackMD-Event': payload.eventType,
};
// Supply only the fields read by the handler so missing credentials can be tested in isolation.
const ctx = {
	key: secret,
	keys: { get_webhook_id: async () => 'north' },
} as unknown as HackmdContext;
const handle = webhooks.events.received.handler;
const request = { payload, rawBody, headers };
it('uses only signed bytes and checks event and creation times', async () => {
	const stale = JSON.stringify({
		...payload,
		createdAt: '2020-01-01T00:00:00Z',
	});
	for (const req of [
		{ ...request, rawBody: rawBody + ' ' },
		{ ...request, rawBody: undefined },
		{ ...request, headers: { ...headers, 'X-HackMD-Event': 'ping' } },
		{ ...request, headers: { ...headers, 'X-HackMD-Timestamp': '1000000000' } },
		{
			...request,
			rawBody: stale,
			headers: { ...headers, [credential]: sign(stale) },
		},
	])
		await expect(handle(ctx, req)).resolves.toMatchObject({ success: false });
	await expect(handle(ctx, { ...request, payload: {} })).resolves.toMatchObject(
		{ success: true, data: { data: { noteId: 'n' } } },
	);
});
it.each([
	'note.created',
	'note.updated',
	'note.moved',
	'note.deleted',
	'note.published',
	'note.unpublished',
	'folder.created',
	'folder.updated',
	'folder.moved',
	'folder.deleted',
	'ping',
])('accepts %s', async (eventType) => {
	const data =
		eventType === 'ping'
			? { hookId: 'north' }
			: eventType.startsWith('folder')
				? { folderId: 'f' }
				: { noteId: 'n' };
	const body = JSON.stringify({ ...payload, data, eventType });
	await expect(
		handle(ctx, {
			payload,
			rawBody: body,
			headers: {
				...headers,
				[credential]: sign(body),
				'X-HackMD-Event': eventType,
			},
		}),
	).resolves.toMatchObject({ success: true, data: { eventType, data } });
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
	const build = hackmd({ key: 'option' }).keyBuilder!;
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
		await createIntegrationAndAccount(db.db, 'hackmd', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'hackmd-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'hackmd-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [hackmd({ webhookHooks: { events: { received: { after } } } })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['north', 'south']) {
			const keys = client.withTenant(tenant).hackmd.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant);
			await keys.set_webhook_secret('offline-' + tenant);
		}
		await expect(
			processWebhook(client, headers, rawBody),
		).resolves.toMatchObject({
			plugin: 'hackmd',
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
				{ plugin: 'hackmd', hubVerified: true },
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

it('rejects a string trust flag on an unsigned request', async () => {
	const unsigned = {
		...request,
		headers: route,
		hubVerified: 'true' as unknown as boolean,
	};
	await expect(handle(ctx, unsigned)).resolves.toMatchObject({
		success: false,
	});
});
