import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { BraintrustContext } from './index';
import { braintrust } from './index';
import { webhooks } from './webhooks';

const secret = 'offline-north';
const automation = {
	id: 'c5b32408-8568-4bff-9299-8cdd56979b67',
	event_type: 'logs',
};
const interval = {
	time_start: '2025-05-12T10:00:00.000Z',
	time_end: '2025-05-12T11:00:00.000Z',
};
const payload = {
	project: { id: 'north' },
	organization: { id: 'org_123' },
	automation,
	details: {
		...interval,
		is_test: false,
		count: 5,
		related_logs_url: 'https://private.example',
	},
	hubVerified: true,
};
it.each([
	'scheduled',
	'firing',
	'recovery',
	'renotify',
	'evaluation_failed',
	'evaluation_recovered',
])('accepts window transition %s', async (transition) => {
	const body = {
		...payload,
		version: 1,
		automation: { ...automation, event_type: 'windowed' },
		details: { ...interval, transition },
	};
	await expect(handle(ctx, { headers, payload: body })).resolves.toMatchObject({
		success: true,
		data: { details: { transition } },
	});
});
it.each(['prompt', 'dataset'])(
	'accepts %s environment changes',
	async (object_type) => {
		for (const action of ['update', 'delete']) {
			const body = {
				...payload,
				automation: { ...automation, event_type: 'environment_update' },
				details: { object_type, action, [object_type]: { id: 'thing_123' } },
			};
			await expect(
				handle(ctx, { headers, payload: body }),
			).resolves.toMatchObject({
				success: true,
				data: { details: { action, object_type } },
			});
		}
	},
);
const rawBody = JSON.stringify(payload);
const route = {};
const credential = 'X-Braintrust-Token';
const headers = { [credential]: secret };
// Supply only the fields read by the handler so missing credentials can be tested in isolation.
const ctx = {
	key: secret,
	keys: { get_webhook_id: async () => 'north' },
} as unknown as BraintrustContext;
const handle = webhooks.events.received.handler;
const request = { payload, rawBody, headers };

it('rejects a changed account or malformed raw body', async () => {
	for (const body of [
		'bad',
		JSON.stringify({ ...payload, project: { id: 'south' } }),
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
		handle(ctx, {
			...trusted,
			payload: {
				...payload,
				automation: { ...automation, event_type: 'unknown' },
			},
		}),
	).resolves.toMatchObject({ success: false });
	await expect(
		handle(
			{ ...ctx, keys: { get_webhook_id: async () => 'south' } as never },
			trusted,
		),
	).resolves.toMatchObject({ success: false });
});
it('never fills partial account credentials from options', async () => {
	const build = braintrust({ key: 'option' }).keyBuilder!;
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
		await createIntegrationAndAccount(db.db, 'braintrust', 'north');
		const date = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'braintrust-account-south',
				created_at: date,
				updated_at: date,
				tenant_id: 'south',
				integration_id: 'braintrust-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			plugins: [
				braintrust({ webhookHooks: { events: { received: { after } } } }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['north', 'south']) {
			const keys = client.withTenant(tenant).braintrust.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(tenant);
			await keys.set_webhook_secret('offline-' + tenant);
		}
		await expect(
			processWebhook(client, headers, rawBody),
		).resolves.toMatchObject({
			plugin: 'braintrust',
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
				{ plugin: 'braintrust', hubVerified: true },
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

it.each(['created', 'reactivated', 'severity_raised'])(
	'routes pattern %s by project_id',
	async (event) => {
		const body = {
			type: 'pattern_alert',
			event,
			event_id: 'created',
			project_id: 'north',
			pattern: { id: 'pattern_1', name: 'private' },
			evidence: [{ title: 'private' }],
		};
		await expect(handle(ctx, { headers, payload: body })).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: {
				type: 'pattern_alert',
				event,
				event_id: 'created',
				project_id: 'north',
				pattern: { id: 'pattern_1' },
			},
		});
		await expect(
			handle(ctx, { headers, payload: { ...body, project_id: 'south' } }),
		).resolves.toMatchObject({ success: false });
	},
);
