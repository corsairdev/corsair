import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sequenzy } from './index';
import {
	matchWebhook,
	sequenzyWebhookSchemas,
	webhookContract,
} from './webhooks';

const secret = 'whsec_' + Buffer.alloc(32, 3).toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 8).toString('base64');
function signed(
	rawBody: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const hash = createHmac('sha256', secret)
		.update('v1:' + timestamp + ':' + rawBody)
		.digest('hex');
	const headers = {
		'x-sequenzy-timestamp': timestamp,
		'x-sequenzy-signature': 'v1=' + hash,
	};
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const importCounts = {
	import_id: 'import_123',
	batch_id: 'batch_123',
	status: 'completed',
	total_rows: 100,
	processed_count: 100,
	added_count: 70,
	updated_count: 20,
	skipped_count: 8,
	failed_count: 2,
	duplicate_rows: 6,
	total_chunks: 5,
	completed_chunks: 5,
	failed_chunks: 0,
	skipped_reasons: { duplicate_csv_row: 6, already_unsubscribed: 2 },
	failed_reasons: { invalid_email_domain: 2 },
	completed_at: '2026-08-25T12:00:00.000Z',
};
const routes = [
	[
		'email.sent',
		'email.sent',
		{
			type: 'email.sent',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.delivered',
		'email.delivered',
		{
			type: 'email.delivered',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.delivery_delayed',
		'email.deliveryDelayed',
		{
			type: 'email.delivery_delayed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.bounced',
		'email.bounced',
		{
			type: 'email.bounced',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.failed',
		'email.failed',
		{
			type: 'email.failed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.complained',
		'email.complained',
		{
			type: 'email.complained',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.opened',
		'email.opened',
		{
			type: 'email.opened',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.clicked',
		'email.clicked',
		{
			type: 'email.clicked',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.replied',
		'email.replied',
		{
			type: 'email.replied',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.received',
		'email.received',
		{
			type: 'email.received',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'email.unsubscribed',
		'email.unsubscribed',
		{
			type: 'email.unsubscribed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'campaign.sent',
		'campaign.sent',
		{
			type: 'campaign.sent',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'sms.sent',
		'sms.sent',
		{
			type: 'sms.sent',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'sms.delivered',
		'sms.delivered',
		{
			type: 'sms.delivered',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'sms.failed',
		'sms.failed',
		{
			type: 'sms.failed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'sms.opted_out',
		'sms.optedOut',
		{
			type: 'sms.opted_out',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber.invalid',
		'subscriber.invalid',
		{
			type: 'subscriber.invalid',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber.created',
		'subscriber.created',
		{
			type: 'subscriber.created',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber.updated',
		'subscriber.updated',
		{
			type: 'subscriber.updated',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber.unsubscribed',
		'subscriber.unsubscribed',
		{
			type: 'subscriber.unsubscribed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber.list_subscribed',
		'subscriber.listSubscribed',
		{
			type: 'subscriber.list_subscribed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber.list_unsubscribed',
		'subscriber.listUnsubscribed',
		{
			type: 'subscriber.list_unsubscribed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'subscriber_import.completed',
		'subscriberImport.completed',
		{
			type: 'subscriber_import.completed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: importCounts,
		},
	],
	[
		'sequence.finished',
		'sequence.finished',
		{
			type: 'sequence.finished',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'sequence.failed',
		'sequence.failed',
		{
			type: 'sequence.failed',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'poll.answered',
		'poll.answered',
		{
			type: 'poll.answered',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
	[
		'poll.commented',
		'poll.commented',
		{
			type: 'poll.commented',
			id: 'evt_123',
			object: 'event',
			created_at: '2026-11-18T12:00:00Z',
			data: { subscriber_id: 'sub_123' },
		},
	],
] as const;
it.each(routes)(
	'verifies %s and routes %s through Hub',
	async (_type, action, payload) => {
		const req = signed(
			JSON.stringify({ ...payload, privateField: 'redacted' }, null, 2),
		);
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(
			sequenzyWebhookSchemas[action].payload.parse(JSON.parse(req.rawBody)),
		).not.toHaveProperty('privateField');
		const app = createCorsair({ plugins: [sequenzy()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'sequenzy',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'sequenzy',
			action,
			response: { success: true },
		});
	},
);
const payload = routes[0][2];
it('rejects modified bytes, missing or duplicate signatures and wrong secrets', () => {
	const req = signed(JSON.stringify(payload));
	expect(
		webhookContract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(webhookContract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(webhookContract.verify(req, wrongSecret)).toBe(false);
	expect(webhookContract.verify(req, '')).toBe(false);
	expect(
		webhookContract.verify(
			{
				...req,
				headers: {
					...req.headers,
					'X-SEQUENZY-SIGNATURE': req.headers['x-sequenzy-signature'],
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(signed(req.rawBody, '1500000000'), secret),
	).toBe(false);
});
it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'sequenzy');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				sequenzy({
					webhookHooks: {
						email: {
							sent: {
								before(context, args) {
									calls.push('before');
									return {
										ctx: { ...context, key: 'hook-key' },
										args,
										passToAfter: 'verified',
									};
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									calls.push('after-' + marker);
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.sequenzy.keys.issue_new_dek();
		await app.sequenzy.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'sequenzy' } as const;
		expect(
			(await processWebhook(app, forged, req.rawBody, undefined, hint))
				.response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(await processWebhook(app, {}, req.rawBody, undefined, hint)).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(calls).toEqual([]);
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
		calls.length = 0;
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					...hint,
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: true });
		expect(calls).toEqual(['before', 'after-verified']);
	} finally {
		cleanup();
	}
});
it('keeps import reconciliation in both hooks and excludes file names and personal data', async () => {
	const calls: string[] = [];
	const app = createCorsair({
		plugins: [
			sequenzy({
				webhookHooks: {
					subscriberImport: {
						completed: {
							before(ctx, args) {
								expect(args.payload.data).toEqual(importCounts);
								calls.push('before');
								return { ctx, args };
							},
							after(_ctx, result) {
								expect(result.data?.data).toEqual(importCounts);
								calls.push('after');
							},
						},
					},
				},
			}),
		],
	});
	const event = {
		type: 'subscriber_import.completed',
		id: 'evt_123',
		object: 'event',
		created_at: importCounts.completed_at,
		data: { ...importCounts, file_name: 'private', email: 'private' },
	};
	const req = signed(JSON.stringify(event));
	expect(webhookContract.verify(req, secret)).toBe(true);
	expect(
		await processWebhook(app, {}, req.rawBody, undefined, {
			plugin: 'sequenzy',
			hubVerified: true,
		}),
	).toMatchObject({ response: { success: true } });
	expect(calls).toEqual(['before', 'after']);
	expect(
		sequenzyWebhookSchemas['subscriberImport.completed'].payload.safeParse({
			...event,
			data: { ...importCounts, failed_count: -1 },
		}).success,
	).toBe(false);
});
it('revalidates a hook replacement payload after the verified handoff', async () => {
	const app = createCorsair({
		plugins: [
			sequenzy({
				webhookHooks: {
					email: {
						sent: {
							before(ctx, args) {
								return {
									ctx: { ...ctx, key: 'working-key' },
									args: { ...args, payload: { ...args.payload, id: '' } },
								};
							},
						},
					},
				},
			}),
		],
	});
	expect(
		await processWebhook(app, {}, JSON.stringify(payload), undefined, {
			plugin: 'sequenzy',
			hubVerified: true,
		}),
	).toMatchObject({ response: { success: false, statusCode: 400 } });
});
