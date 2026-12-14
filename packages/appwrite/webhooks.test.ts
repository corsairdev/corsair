import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { appwrite } from './index';
import {
	appwriteWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

const secret = Buffer.alloc(32, 3).toString('hex');
function signed(rawBody: string, ts = String(Math.floor(Date.now() / 1000))) {
	const delivery = 'delivery_1';
	const hash = createHmac('sha256', secret)
		.update([delivery, ts, rawBody].join('.'))
		.digest('hex');
	return {
		rawBody,
		headers: {
			'x-appwrite-webhook-signature-256': 'sha256=' + hash,
			'x-appwrite-webhook-timestamp': ts,
			'x-appwrite-webhook-delivery-id': delivery,
		},
		query: {},
		url: 'https://example.test',
	};
}
const routes = [
	[
		'rows.changed',
		{ $id: 'item_1', notes: 'private', $tableId: 'tasks', $databaseId: 'main' },
	],
	[
		'files.changed',
		{
			$id: 'item_1',
			notes: 'private',
			bucketId: 'bucket',
			mimeType: 'text/plain',
		},
	],
	[
		'memberships.changed',
		{
			$id: 'item_1',
			notes: 'private',
			teamId: 'editors',
			userId: 'u',
			confirm: true,
		},
	],
	[
		'users.changed',
		{
			$id: 'item_1',
			notes: 'private',
			registration: '2026-01-01T00:00:00Z',
			status: true,
			emailVerification: true,
		},
	],
	[
		'teams.changed',
		{ $id: 'item_1', notes: 'private', total: 1, prefs: { notes: 'private' } },
	],
	[
		'executions.changed',
		{
			$id: 'item_1',
			notes: 'private',
			resourceId: 'f',
			deploymentId: 'd',
			trigger: 'http',
			status: 'completed',
		},
	],
	[
		'functions.changed',
		{
			$id: 'item_1',
			notes: 'private',
			runtime: 'node-22',
			enabled: true,
			live: true,
		},
	],
	[
		'buckets.changed',
		{
			$id: 'item_1',
			notes: 'private',
			fileSecurity: true,
			maximumFileSize: 200,
		},
	],
	[
		'tables.changed',
		{ $id: 'item_1', notes: 'private', databaseId: 'main', rowSecurity: true },
	],
] as const;

it.each(routes)(
	'verifies %s and dispatches through Hub',
	async (action, payload) => {
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.verify(req, 'wrong')).toBe(false);
		expect(webhookContract.eventName(req)).toBe(action);
		const safe = appwriteWebhookSchemas[action].payload.parse(payload);
		expect(JSON.stringify(safe)).not.toContain('private');
		const app = createCorsair({ plugins: [appwrite()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'appwrite',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'appwrite',
			action,
			response: { success: true },
		});
	},
);
const payload = routes[0][1];

it('binds the delivery ID, timestamp and raw bytes and ignores unsigned event names', () => {
	const raw = JSON.stringify(payload);
	const r = signed(raw);
	expect(webhookContract.verify({ ...r, rawBody: raw + ' ' }, secret)).toBe(
		false,
	);
	expect(webhookContract.verify(signed(raw, '1700000000'), secret)).toBe(false);
	expect(
		webhookContract.verify(
			{
				...r,
				headers: { ...r.headers, 'x-appwrite-webhook-delivery-id': 'other' },
			},
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{
				...r,
				headers: { ...r.headers, 'X-Appwrite-Webhook-Timestamp': '1700000000' },
			},
			secret,
		),
	).toBe(false);
	const event = {
		...r,
		headers: { ...r.headers, 'x-appwrite-webhook-events': 'users.*.delete' },
	};
	expect(webhookContract.eventName(event)).toBe('rows.changed');
	expect(
		webhookContract.eventName(
			signed(
				JSON.stringify({
					...payload,
					bucketId: 'bucket',
					mimeType: 'text/plain',
				}),
			),
		),
	).toBe('rows.changed');
});
it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'appwrite');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				appwrite({
					webhookHooks: {
						rows: {
							changed: {
								before(context, args) {
									calls.push('before');
									return { ctx: context, args, passToAfter: 'verified' };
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
		await app.appwrite.keys.issue_new_dek();
		await app.appwrite.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'appwrite' } as const;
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
