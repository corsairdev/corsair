import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blooio } from './index';
import {
	blooioWebhookSchemas,
	matchWebhook,
	webhookContract,
} from './webhooks';

function fixture(event: string) {
	const expected = {
		type: event,
		id: 'evt_1',
		created_at: 1789430400123,
		data:
			event === 'chat.closed'
				? { chat_id: 'chat_1' }
				: {
						message_id: 'msg_1',
						...(event === 'message.received' ? { chat_id: 'chat_1' } : {}),
					},
	};
	return {
		expected,
		payload: {
			...expected,
			private: 'private',
			data: {
				...expected.data,
				email: 'private',
				secret: 'private',
				body: 'private',
			},
		},
	};
}
const secret = Buffer.alloc(32, 3).toString('hex');
const wrongSecret = Buffer.alloc(32, 8).toString('hex');
function signed(
	rawBody: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const hash = createHmac('sha256', secret)
		.update(timestamp + '.' + rawBody)
		.digest('hex');
	const headers = { 'x-blooio-signature': 't=' + timestamp + ',v1=' + hash };
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	['message.received', 'message.received'],
	['message.updated', 'message.updated'],
	['message.queued', 'message.queued'],
	['message.pending', 'message.pending'],
	['message.sent', 'message.sent'],
	['message.delivered', 'message.delivered'],
	['message.failed', 'message.failed'],
	['message.read', 'message.read'],
	['message.reaction', 'message.reaction'],
	['poll.created', 'poll.created'],
	['poll.received', 'poll.received'],
	['poll.voted', 'poll.voted'],
	['payment.received', 'payment.received'],
	['payment.completed', 'payment.completed'],
	['payment.failed', 'payment.failed'],
	['group.name_changed', 'group.nameChanged'],
	['group.icon_changed', 'group.iconChanged'],
	['group.merged', 'group.merged'],
	['group.member_added', 'group.memberAdded'],
	['group.member_removed', 'group.memberRemoved'],
	['group.channel_removed', 'group.channelRemoved'],
	['contact.shared', 'contact.shared'],
	['contact.merged', 'contact.merged'],
	['contact.opted_out', 'contact.optedOut'],
	['contact.opted_in', 'contact.optedIn'],
	['typing.started', 'typing.started'],
	['typing.stopped', 'typing.stopped'],
	['safety.state_changed', 'safety.stateChanged'],
	['safety.number_banned', 'safety.numberBanned'],
	['chat.closed', 'chat.closed'],
	['identity.verified', 'identity.verified'],
	['number.purchase.completed', 'number.purchaseCompleted'],
	['number.purchase.action_required', 'number.purchaseActionRequired'],
	['number.purchase.failed', 'number.purchaseFailed'],
	['number.removed', 'number.removed'],
	['registration.brand.updated', 'registration.brandUpdated'],
	['registration.campaign.updated', 'registration.campaignUpdated'],
	['registration.rcs_brand.updated', 'registration.rcsBrandUpdated'],
	['registration.rcs_sender.updated', 'registration.rcsSenderUpdated'],
	['registration.rcs_change.updated', 'registration.rcsChangeUpdated'],
	['call.ringing', 'call.ringing'],
	['call.answered', 'call.answered'],
	['call.ended', 'call.ended'],
	['call.recording.ready', 'call.recordingReady'],
	['handoff.created', 'handoff.created'],
	['handoff.customer_reply', 'handoff.customerReply'],
	['handoff.acknowledged', 'handoff.acknowledged'],
	['handoff.resolved', 'handoff.resolved'],
	['flow.event', 'flow.event'],
] as const;
it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(blooioWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [blooio()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'blooio',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'blooio',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('message.received');
it('rejects altered bytes, missing or ambiguous headers and wrong secrets', () => {
	const req = signed(JSON.stringify(payload, null, 2));
	expect(
		webhookContract.verify(
			{ ...req, rawBody: JSON.stringify(payload) },
			secret,
		),
	).toBe(false);
	expect(webhookContract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(webhookContract.verify(req, '')).toBe(false);
	expect(webhookContract.verify(req, wrongSecret)).toBe(false);
	const duplicate = {
		...req.headers,
		'X-BLOOIO-SIGNATURE': req.headers['x-blooio-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'x-blooio-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { event: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it.each(['api_key', 'oauth_2'] as const)(
	'uses the %s account signing secret and never trusts a flag inside a delivery',
	async (authType) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'blooio');
			const app = createCorsair({
				plugins: [blooio({ authType })],
				database: db,
				kek: Buffer.alloc(32, 7).toString('base64'),
			});
			await app.blooio.keys.issue_new_dek();
			await app.blooio.keys.set_webhook_signature(secret);
			const req = signed(
				JSON.stringify({ ...payload, hubVerified: true }, null, 2),
			);
			expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject(
				{
					plugin: 'blooio',
					action: 'message.received',
					response: { success: true },
				},
			);
			expect(
				(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
			).toMatchObject({ success: false, statusCode: 401 });
			expect(
				(
					await processWebhook(app, {}, req.rawBody, undefined, {
						plugin: 'blooio',
					})
				).response,
			).toMatchObject({ success: false, statusCode: 401 });
			const invalid = signed(JSON.stringify({ type: 'message.received' }));
			expect(
				(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
			).toMatchObject({ success: false, statusCode: 400 });
			expect(
				(
					await processWebhook(app, {}, invalid.rawBody, undefined, {
						plugin: 'blooio',
						hubVerified: true,
					})
				).response,
			).toMatchObject({ success: false, statusCode: 400 });
		} finally {
			cleanup();
		}
	},
);

it('rejects stale deliveries even if signed', () => {
	expect(
		webhookContract.verify(
			signed(JSON.stringify(payload), '1700000000'),
			secret,
		),
	).toBe(false);
});

it('validates signed events before caller hooks and validates edited payloads again', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'blooio');
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				blooio({
					webhookHooks: {
						message: {
							received: {
								before(ctx, args) {
									before();
									return {
										ctx: { ...ctx, key: 'hook-working-key' },
										args: { ...args, payload: { ...args.payload, id: '' } },
									};
								},
								after,
							},
						},
					},
				}),
			],
		});
		await app.blooio.keys.issue_new_dek();
		await app.blooio.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ statusCode: 400 });
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});
