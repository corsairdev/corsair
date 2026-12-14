import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { kapso } from './index';
import { kapsoWebhookSchemas, matchWebhook, webhookContract } from './webhooks';

const secret = 'whsec_' + Buffer.alloc(32, 3).toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 8).toString('base64');
function signed(rawBody: string) {
	const hash = createHmac('sha256', secret).update(rawBody).digest('hex');
	const headers = { 'x-webhook-signature': hash };
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	[
		'whatsapp.message.received',
		'message.received',
		{
			phone_number_id: 'phone_123',
			message: { id: 'msg_123', kapso: { status: 'received' } },
		},
	],
	[
		'whatsapp.message.sent',
		'message.sent',
		{
			phone_number_id: 'phone_123',
			message: { id: 'msg_123', kapso: { status: 'sent' } },
		},
	],
	[
		'whatsapp.message.delivered',
		'message.delivered',
		{
			phone_number_id: 'phone_123',
			message: { id: 'msg_123', kapso: { status: 'delivered' } },
		},
	],
	[
		'whatsapp.message.read',
		'message.read',
		{
			phone_number_id: 'phone_123',
			message: { id: 'msg_123', kapso: { status: 'read' } },
		},
	],
	[
		'whatsapp.message.failed',
		'message.failed',
		{
			phone_number_id: 'phone_123',
			message: { id: 'msg_123', kapso: { status: 'failed' } },
		},
	],
	[
		'whatsapp.message.not_sent',
		'message.notSent',
		{
			phone_number_id: 'phone_123',
			message: { id: 'msg_123', status: 'not_sent', retryable: false },
		},
	],
	[
		'whatsapp.conversation.created',
		'conversation.created',
		{
			phone_number_id: 'phone_123',
			conversation: { id: 'conv_123', status: 'active' },
		},
	],
	[
		'whatsapp.conversation.ended',
		'conversation.ended',
		{
			phone_number_id: 'phone_123',
			conversation: { id: 'conv_123', status: 'ended' },
		},
	],
	[
		'whatsapp.conversation.inactive',
		'conversation.inactive',
		{
			phone_number_id: 'phone_123',
			conversation: { id: 'conv_123', status: 'active' },
			inactivity: {},
		},
	],
	[
		'whatsapp.contact.identity_changed',
		'contact.identityChanged',
		{
			phone_number_id: 'phone_123',
			contact: { id: 'contact_123' },
			previous: {},
		},
	],
	[
		'whatsapp.contact.marketing_preference_changed',
		'contact.marketingPreferenceChanged',
		{
			phone_number_id: 'phone_123',
			contact: { id: 'contact_123' },
			marketing_preference: {},
		},
	],
	[
		'whatsapp.setup_attempt.created',
		'setupAttempt.created',
		{
			event: 'whatsapp.setup_attempt.created',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.setup_attempt.finished',
		'setupAttempt.finished',
		{
			event: 'whatsapp.setup_attempt.finished',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.phone_number.offboarded',
		'phoneNumber.offboarded',
		{
			event: 'whatsapp.phone_number.offboarded',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.phone_number.disconnected',
		'phoneNumber.disconnected',
		{
			event: 'whatsapp.phone_number.disconnected',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.phone_number.reconnected',
		'phoneNumber.reconnected',
		{
			event: 'whatsapp.phone_number.reconnected',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.disabled',
		'account.disabled',
		{
			event: 'whatsapp.account.disabled',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.restricted',
		'account.restricted',
		{
			event: 'whatsapp.account.restricted',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.reinstated',
		'account.reinstated',
		{
			event: 'whatsapp.account.reinstated',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.violation',
		'account.violation',
		{
			event: 'whatsapp.account.violation',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'workflow.execution.handoff',
		'workflow.executionHandoff',
		{
			event: 'workflow.execution.handoff',
			workflow_execution_id: 'execution_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'workflow.execution.failed',
		'workflow.executionFailed',
		{
			event: 'workflow.execution.failed',
			workflow_execution_id: 'execution_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'project.event',
		'project.event',
		{
			event: 'project.event',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'kapso_agent.run.approval_required',
		'kapsoAgent.runApprovalRequired',
		{
			event: 'kapso_agent.run.approval_required',
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
			data: {},
		},
	],
	[
		'kapso_agent.run.completed',
		'kapsoAgent.runCompleted',
		{
			event: 'kapso_agent.run.completed',
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
			data: {},
		},
	],
	[
		'kapso_agent.run.failed',
		'kapsoAgent.runFailed',
		{
			event: 'kapso_agent.run.failed',
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
			data: {},
		},
	],
	[
		'kapso_agent.run.cancelled',
		'kapsoAgent.runCancelled',
		{
			event: 'kapso_agent.run.cancelled',
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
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
			kapsoWebhookSchemas[action].payload.parse(JSON.parse(req.rawBody)),
		).not.toHaveProperty('privateField');
		const app = createCorsair({ plugins: [kapso()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'kapso',
				hubVerified: true,
			}),
		).toMatchObject({ plugin: 'kapso', action, response: { success: true } });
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
					'X-WEBHOOK-SIGNATURE': req.headers['x-webhook-signature'],
				},
			},
			secret,
		),
	).toBe(false);
});
it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'kapso');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				kapso({
					webhookHooks: {
						message: {
							received: {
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
		await app.kapso.keys.issue_new_dek();
		await app.kapso.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'kapso' } as const;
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
