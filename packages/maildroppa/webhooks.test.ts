import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { maildroppa } from './index';
import {
	maildroppaWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

const secret = 'whsec_' + Buffer.alloc(32, 3).toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 8).toString('base64');
function signed(
	rawBody: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const hash = createHmac('sha256', secret)
		.update(timestamp + '.' + rawBody)
		.digest('hex');
	const headers = {
		'x-maildroppa-timestamp': timestamp,
		'x-maildroppa-signature': 'v1=' + hash,
	};
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	[
		'subscriber.created',
		'subscriber.created',
		{
			type: 'subscriber.created',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: true,
			data: { subscriber: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } },
		},
	],
	[
		'subscriber.updated',
		'subscriber.updated',
		{
			type: 'subscriber.updated',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: true,
			data: { subscriber: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } },
		},
	],
	[
		'subscriber.unsubscribed',
		'subscriber.unsubscribed',
		{
			type: 'subscriber.unsubscribed',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: true,
			data: { subscriber: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } },
		},
	],
	[
		'subscriber.tag_added',
		'subscriber.tagAdded',
		{
			type: 'subscriber.tag_added',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: true,
			data: { subscriber: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } },
		},
	],
	[
		'subscriber.tag_removed',
		'subscriber.tagRemoved',
		{
			type: 'subscriber.tag_removed',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: true,
			data: { subscriber: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } },
		},
	],
	[
		'form.submitted',
		'form.submitted',
		{
			type: 'form.submitted',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: true,
			data: {},
		},
	],
	[
		'webhook.test',
		'webhook.test',
		{
			type: 'webhook.test',
			id: 'evt_123',
			schema_version: '1',
			created_at: '2026-11-18T12:00:00Z',
			livemode: false,
			data: {},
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
			maildroppaWebhookSchemas[action].payload.parse(JSON.parse(req.rawBody)),
		).not.toHaveProperty('privateField');
		const app = createCorsair({ plugins: [maildroppa()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'maildroppa',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'maildroppa',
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
					'X-MAILDROPPA-SIGNATURE': req.headers['x-maildroppa-signature'],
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
		await createIntegrationAndAccount(db, 'maildroppa');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				maildroppa({
					webhookHooks: {
						subscriber: {
							created: {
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
		await app.maildroppa.keys.issue_new_dek();
		await app.maildroppa.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'maildroppa' } as const;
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
