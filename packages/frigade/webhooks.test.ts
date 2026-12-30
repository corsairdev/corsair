import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { frigade } from './index';
import {
	frigadeWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

const secret = Buffer.alloc(32, 3).toString('hex');
function signed(rawBody: string) {
	const hash = createHmac('sha256', secret)
		.update(JSON.stringify(JSON.parse(rawBody).data))
		.digest('base64');
	return {
		rawBody,
		headers: { 'x-webhook-signature': hash },
		query: {},
		url: 'https://example.test',
	};
}
const data = {
	id: 'response_1',
	flowId: 'flow_1',
	flowSlug: 'demo',
	stepId: 'intro',
	createdAt: new Date().toISOString(),
	data: 'private',
};
const routes = [
	[
		'flowResponse.startedFlow',
		{
			type: 'flowResponse.startedFlow',
			data: { ...data, actionType: 'STARTED_FLOW' },
		},
	],
	[
		'flowResponse.completedFlow',
		{
			type: 'flowResponse.completedFlow',
			data: { ...data, actionType: 'COMPLETED_FLOW' },
		},
	],
	[
		'flowResponse.skippedFlow',
		{
			type: 'flowResponse.skippedFlow',
			data: { ...data, actionType: 'SKIPPED_FLOW' },
		},
	],
	[
		'flowResponse.startedStep',
		{
			type: 'flowResponse.startedStep',
			data: { ...data, actionType: 'STARTED_STEP' },
		},
	],
	[
		'flowResponse.completedStep',
		{
			type: 'flowResponse.completedStep',
			data: { ...data, actionType: 'COMPLETED_STEP' },
		},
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
		const safe = frigadeWebhookSchemas[action].payload.parse(payload);
		expect(JSON.stringify(safe)).not.toContain('private');
		const app = createCorsair({ plugins: [frigade()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'frigade',
				hubVerified: true,
			}),
		).toMatchObject({ plugin: 'frigade', action, response: { success: true } });
	},
);
const payload = routes[0][1];

it('rejects a forged envelope, changed data, stale signatures and duplicate headers', () => {
	const r = signed(JSON.stringify(payload));
	expect(
		webhookContract.verify(
			{
				...r,
				rawBody: JSON.stringify({
					...payload,
					type: 'flowResponse.completedFlow',
				}),
			},
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{ ...r, rawBody: r.rawBody.replace('intro', 'changed') },
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			signed(
				JSON.stringify({
					...payload,
					data: { ...payload.data, createdAt: '2020-01-01T00:00:00Z' },
				}),
			),
			secret,
		),
	).toBe(false);
	expect(
		webhookContract.verify(
			{ ...r, headers: { ...r.headers, 'X-Webhook-Signature': 'other' } },
			secret,
		),
	).toBe(false);
});
it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'frigade');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				frigade({
					webhookHooks: {
						flowResponse: {
							startedFlow: {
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
		await app.frigade.keys.issue_new_dek();
		await app.frigade.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'frigade' } as const;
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
