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
			is_new_conversation: true,
			conversation: {
				id: 'conv_123',
				status: 'active',
				kapso: { messages_count: 1 },
			},
			message: {
				id: 'msg_123',
				type: 'text',
				timestamp: '1730093200',
				from_user_id: 'user_123',
				from_parent_user_id: 'org_123',
				context: { id: 'wamid.123' },
				text: { length: 5 },
				kapso: {
					status: 'received',
					direction: 'inbound',
					origin: 'cloud_api',
					has_media: false,
				},
			},
		},
	],
	[
		'whatsapp.message.sent',
		'message.sent',
		{
			phone_number_id: 'phone_123',
			message: {
				id: 'msg_123',
				type: 'text',
				kapso: {
					status: 'sent',
					statuses: [
						{ id: 'msg_123', timestamp: '1730093200', status: 'sent' },
					],
				},
			},
		},
	],
	[
		'whatsapp.message.delivered',
		'message.delivered',
		{
			phone_number_id: 'phone_123',
			message: {
				id: 'msg_123',
				type: 'text',
				kapso: {
					status: 'delivered',
					statuses: [
						{ id: 'msg_123', timestamp: '1730093200', status: 'delivered' },
					],
				},
			},
		},
	],
	[
		'whatsapp.message.read',
		'message.read',
		{
			phone_number_id: 'phone_123',
			message: {
				id: 'msg_123',
				type: 'text',
				kapso: {
					status: 'read',
					statuses: [
						{ id: 'msg_123', timestamp: '1730093200', status: 'read' },
					],
				},
			},
		},
	],
	[
		'whatsapp.message.failed',
		'message.failed',
		{
			phone_number_id: 'phone_123',
			message: {
				id: 'msg_123',
				type: 'text',
				kapso: {
					status: 'failed',
					statuses: [
						{
							id: 'msg_123',
							timestamp: '1730093200',
							status: 'failed',
							errors: [{ code: 131031 }],
						},
					],
				},
			},
		},
	],
	[
		'whatsapp.message.not_sent',
		'message.notSent',
		{
			phone_number_id: 'phone_123',
			message: {
				id: 'msg_123',
				status: 'not_sent',
				retryable: false,
				error: { code: 123, meta: { code: 456 } },
			},
		},
	],
	[
		'whatsapp.conversation.created',
		'conversation.created',
		{
			phone_number_id: 'phone_123',
			conversation: {
				id: 'conv_123',
				status: 'active',
				kapso: { messages_count: 1 },
			},
		},
	],
	[
		'whatsapp.conversation.ended',
		'conversation.ended',
		{
			phone_number_id: 'phone_123',
			conversation: {
				id: 'conv_123',
				status: 'ended',
				kapso: { messages_count: 3, last_message_id: 'msg_123' },
			},
		},
	],
	[
		'whatsapp.conversation.inactive',
		'conversation.inactive',
		{
			phone_number_id: 'phone_123',
			conversation: {
				id: 'conv_123',
				status: 'active',
				kapso: { messages_count: 1 },
			},
			inactivity: { minutes: 5 },
			since_message: {
				id: 'msg_123',
				direction: 'inbound',
				created_at: '2026-11-18T12:00:00Z',
			},
		},
	],
	[
		'whatsapp.contact.identity_changed',
		'contact.identityChanged',
		{
			phone_number_id: 'phone_123',
			contact: { id: 'contact_123' },
			previous: { business_scoped_user_id: 'user_abc' },
		},
	],
	[
		'whatsapp.contact.marketing_preference_changed',
		'contact.marketingPreferenceChanged',
		{
			phone_number_id: 'phone_123',
			contact: { id: 'contact_123' },
			marketing_preference: {
				status: 'stopped',
				previous_status: 'resumed',
				occurred_at: '2026-11-18T12:00:00Z',
				sequence: 89,
			},
		},
	],
	[
		'whatsapp.setup_attempt.created',
		'setupAttempt.created',
		{
			event: 'whatsapp.setup_attempt.created',
			project: { id: 'project_123' },
			attempt_id: 'attempt_123',
			customer_setup_link_id: 'link_123',
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.setup_attempt.finished',
		'setupAttempt.finished',
		{
			event: 'whatsapp.setup_attempt.finished',
			project: { id: 'project_123' },
			attempt_id: 'attempt_123',
			customer_setup_link_id: 'link_123',
			status: 'completed',
			current_step: 'finished',
			blocker_codes: [],
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.phone_number.offboarded',
		'phoneNumber.offboarded',
		{
			event: 'whatsapp.phone_number.offboarded',
			project: { id: 'project_123' },
			phone_number_id: 'phone_123',
			connection_type: 'dedicated',
			source: { provider: 'meta', event: 'ACCOUNT_UPDATE' },
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.phone_number.disconnected',
		'phoneNumber.disconnected',
		{
			event: 'whatsapp.phone_number.disconnected',
			project: { id: 'project_123' },
			phone_number_id: 'phone_123',
			connection_type: 'dedicated',
			source: { provider: 'meta', event: 'ACCOUNT_UPDATE' },
			disconnection: { reason: 'primary_inactivity', initiated_by: 'system' },
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.phone_number.reconnected',
		'phoneNumber.reconnected',
		{
			event: 'whatsapp.phone_number.reconnected',
			project: { id: 'project_123' },
			phone_number_id: 'phone_123',
			connection_type: 'dedicated',
			source: { provider: 'meta', event: 'ACCOUNT_UPDATE' },
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.disabled',
		'account.disabled',
		{
			event: 'whatsapp.account.disabled',
			project: { id: 'project_123' },
			business_account_id: 'account_123',
			phone_numbers: [{ id: 'phone_123' }],
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.restricted',
		'account.restricted',
		{
			event: 'whatsapp.account.restricted',
			project: { id: 'project_123' },
			business_account_id: 'account_123',
			phone_numbers: [{ id: 'phone_123' }],
			restrictions: [{ type: 'RESTRICTED' }],
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.reinstated',
		'account.reinstated',
		{
			event: 'whatsapp.account.reinstated',
			project: { id: 'project_123' },
			business_account_id: 'account_123',
			phone_numbers: [{ id: 'phone_123' }],
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'whatsapp.account.violation',
		'account.violation',
		{
			event: 'whatsapp.account.violation',
			project: { id: 'project_123' },
			business_account_id: 'account_123',
			phone_numbers: [{ id: 'phone_123' }],
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'workflow.execution.handoff',
		'workflow.executionHandoff',
		{
			event: 'workflow.execution.handoff',
			project_id: 'project_123',
			workflow_id: 'workflow_123',
			status: 'handoff',
			channel: 'whatsapp',
			handoff: { source: 'agent_tool' },
			workflow_execution_id: 'execution_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'workflow.execution.failed',
		'workflow.executionFailed',
		{
			event: 'workflow.execution.failed',
			project_id: 'project_123',
			workflow_id: 'workflow_123',
			status: 'failed',
			channel: 'whatsapp',
			workflow_execution_id: 'execution_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'project.event',
		'project.event',
		{
			event: 'project.event',
			project_id: 'project_123',
			name: 'lead.qualified',
			conversation_id: 'conv_123',
			properties: { score: 92, source: 'pricing_page' },
			id: 'event_123',
			occurred_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'kapso_agent.run.approval_required',
		'kapsoAgent.runApprovalRequired',
		{
			event: 'kapso_agent.run.approval_required',
			data: {
				run_id: 'run_123',
				session_id: 'session_123',
				status: 'approval_required',
				agent: { type: 'mode', id: 'api' },
			},
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'kapso_agent.run.completed',
		'kapsoAgent.runCompleted',
		{
			event: 'kapso_agent.run.completed',
			data: {
				run_id: 'run_123',
				session_id: 'session_123',
				status: 'completed',
				agent: { type: 'mode', id: 'api' },
			},
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'kapso_agent.run.failed',
		'kapsoAgent.runFailed',
		{
			event: 'kapso_agent.run.failed',
			data: {
				run_id: 'run_123',
				session_id: 'session_123',
				status: 'failed',
				agent: { type: 'mode', id: 'api' },
			},
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
		},
	],
	[
		'kapso_agent.run.cancelled',
		'kapsoAgent.runCancelled',
		{
			event: 'kapso_agent.run.cancelled',
			data: {
				run_id: 'run_123',
				session_id: 'session_123',
				status: 'cancelled',
				agent: { type: 'mode', id: 'api' },
			},
			id: 'event_123',
			created_at: '2026-11-18T12:00:00Z',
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
		).toEqual(payload);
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
									expect(args.payload).toEqual(payload);
									calls.push('before');
									return {
										ctx: { ...context, key: 'hook-working-key' },
										args,
										passToAfter: 'verified',
									};
								},
								after(_context, response, marker) {
									expect(response.success).toBe(true);
									expect(response.data).toEqual(payload);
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
		const req = signed(
			JSON.stringify({
				...payload,
				message: {
					...payload.message,
					from: 'private',
					context: { id: 'wamid.123', from: 'private' },
					text: { body: 'Hello' },
					kapso: { ...payload.message.kapso, content: 'Hello' },
				},
			}),
		);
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

it('retains preference values and project properties in both webhook hooks', async () => {
	const seen: string[] = [];
	const app = createCorsair({
		plugins: [
			kapso({
				webhookHooks: {
					contact: {
						marketingPreferenceChanged: {
							before(ctx, args) {
								const preference = args.payload.marketing_preference;
								seen.push(preference.status + ':' + preference.sequence);
								return { ctx, args };
							},
							after(_ctx, response) {
								expect(response.data?.marketing_preference).toEqual(
									routes[10][2].marketing_preference,
								);
								seen.push('preference-after');
							},
						},
					},
					project: {
						event: {
							before(ctx, args) {
								expect(args.payload.properties).toEqual({
									score: 92,
									source: 'pricing_page',
								});
								seen.push(args.payload.name);
								return { ctx, args };
							},
							after(_ctx, response) {
								expect(response.data?.properties).toEqual({
									score: 92,
									source: 'pricing_page',
								});
								seen.push('project-after');
							},
						},
					},
				},
			}),
		],
	});
	const project = routes[22][2];
	for (const body of [
		routes[10][2],
		{
			...project,
			properties: { ...project.properties, privateField: 'private' },
		},
	]) {
		const result = await processWebhook(
			app,
			{},
			JSON.stringify(body),
			undefined,
			{ plugin: 'kapso', hubVerified: true },
		);
		expect(result.response?.success).toBe(true);
	}
	expect(seen).toEqual([
		'stopped:89',
		'preference-after',
		'lead.qualified',
		'project-after',
	]);
});
it('rejects malformed preference sequences and messages with invalid media sizes', () => {
	const pref = routes[10][2];
	expect(
		kapsoWebhookSchemas['contact.marketingPreferenceChanged'].payload.safeParse(
			{
				...pref,
				marketing_preference: { ...pref.marketing_preference, sequence: -1 },
			},
		).success,
	).toBe(false);
	const bad = {
		...payload,
		message: {
			...payload.message,
			kapso: { ...payload.message.kapso, media_data: { byte_size: -5 } },
		},
	};
	expect(matchWebhook({ ...signed(JSON.stringify(bad)), body: bad })).toBe(
		false,
	);
});
it('keeps the media ID and MIME type without forwarding links or captions', () => {
	const input = {
		...payload,
		message: {
			id: 'msg_123',
			type: 'image',
			image: { id: 'image_123', caption: 'private' },
			kapso: {
				status: 'received',
				media_data: {
					content_type: 'image/jpeg',
					byte_size: 310,
					url: 'private',
				},
			},
		},
	};
	expect(
		kapsoWebhookSchemas['message.received'].payload.parse(input).message,
	).toEqual({
		id: 'msg_123',
		type: 'image',
		image: { id: 'image_123' },
		kapso: {
			status: 'received',
			media_data: { content_type: 'image/jpeg', byte_size: 310 },
		},
	});
});
