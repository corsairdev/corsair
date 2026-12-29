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

// Generated offline with PHP 8.4 using Appwrite's worker and its OpenAPI
// example row. The clock, delivery ID and repeated 0x41 test key are fixed.
// https://github.com/appwrite/appwrite/blob/3f336001b28f674972c5fc0262563ca78f8097fb/src/Appwrite/Platform/Workers/Webhooks.php#L161-L192
// https://github.com/appwrite/specs/blob/687118a23bc0e2ee16f7f687c1379eadf1384abb/specs/latest/open-api3-latest.json#L158840-L158850
it('verifies a fixed PHP worker signature and binds each signed field', () => {
	const delivery = {
		rawBody:
			'{"$id":"5e5ea5c16897e","$sequence":"1","$tableId":"5e5ea5c15117e","$databaseId":"5e5ea5c15117e","$createdAt":"2020-10-15T06:38:00.000+00:00","$updatedAt":"2020-10-15T06:38:00.000+00:00","$permissions":["read(\\"any\\")"]}',
		headers: {
			'X-Appwrite-Webhook-Delivery-Id': 'e131dc6c0c38db1c48cc71b6740503c6',
			'X-Appwrite-Webhook-Timestamp': '1789553100',
			'X-Appwrite-Webhook-Signature-256':
				'sha256=de9dec3e70804c78c16d05ccb2d8cd3a284de86e55afea536bd641d44c2bbbf0',
		},
		url: 'https://example.test',
		query: {},
	};
	const testKey = Buffer.alloc(32, 0x41).toString('utf8');
	const clock = jest.spyOn(Date, 'now').mockReturnValue(1789553100000);
	try {
		expect(webhookContract.verify(delivery, testKey)).toBe(true);
		expect(webhookContract.eventName(delivery)).toBe('rows.changed');
		expect(
			webhookContract.verify(
				{ ...delivery, rawBody: delivery.rawBody + ' ' },
				testKey,
			),
		).toBe(false);
		// This one-second change is within the freshness window. Only the signature fails.
		expect(
			webhookContract.verify(
				{
					...delivery,
					headers: {
						...delivery.headers,
						'X-Appwrite-Webhook-Timestamp': '1789553101',
					},
				},
				testKey,
			),
		).toBe(false);
		expect(
			webhookContract.verify(
				{
					...delivery,
					headers: {
						...delivery.headers,
						'X-Appwrite-Webhook-Delivery-Id':
							'e131dc6c0c38db1c48cc71b6740503c7',
					},
				},
				testKey,
			),
		).toBe(false);
	} finally {
		clock.mockRestore();
	}
});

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
									return {
										ctx: { ...context, key: 'hook-working-key' },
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
