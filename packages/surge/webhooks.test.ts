import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { surge } from './index';
import { matchWebhook, surgeWebhookSchemas, webhookContract } from './webhooks';

function fixture(event: string) {
	const expected = {
		type: event,
		account_id: 'acct_1',
		timestamp: '2026-12-14T00:00:00Z',
		data:
			event === 'call_flow_event.created'
				? { call: { id: 'call_1' } }
				: { id: 'resource_1' },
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
const secret = 'whsec_' + Buffer.alloc(32, 3).toString('base64');
const wrongSecret = 'whsec_' + Buffer.alloc(32, 8).toString('base64');
function signed(
	rawBody: string,
	timestamp = String(Math.floor(Date.now() / 1000)),
) {
	const id = 'evt_1';
	const hash = createHmac('sha256', Buffer.alloc(32, 3))
		.update(id + '.' + timestamp + '.' + rawBody)
		.digest('base64');
	const headers = {
		'webhook-id': id,
		'webhook-timestamp': timestamp,
		'webhook-signature': 'v1,previous v1,' + hash,
	};
	return { headers, rawBody, query: {}, url: 'https://example.test' };
}
const routes = [
	['call.ended', 'call.ended'],
	['call_flow_event.created', 'callFlowEvent.created'],
	['caller_id_name.approved', 'callerIdName.approved'],
	['caller_id_name.rejected', 'callerIdName.rejected'],
	['caller_id_name.submitted', 'callerIdName.submitted'],
	['campaign.approved', 'campaign.approved'],
	['campaign.rejected', 'campaign.rejected'],
	['campaign.submitted', 'campaign.submitted'],
	['campaign.warning', 'campaign.warning'],
	['contact.opted_in', 'contact.optedIn'],
	['contact.opted_out', 'contact.optedOut'],
	['conversation.created', 'conversation.created'],
	['link.followed', 'link.followed'],
	['message.delivered', 'message.delivered'],
	['message.failed', 'message.failed'],
	['message.received', 'message.received'],
	['message.sent', 'message.sent'],
	['number_import.failed', 'numberImport.failed'],
	['phone_number.attached_to_campaign', 'phoneNumber.attachedToCampaign'],
	['phone_number.imported', 'phoneNumber.imported'],
	['recording.completed', 'recording.completed'],
	['voicemail.received', 'voicemail.received'],
] as const;
it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(surgeWebhookSchemas[action].payload.parse(payload)).toEqual(
			expected,
		);
		const app = createCorsair({ plugins: [surge()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'surge',
				hubVerified: true,
			}),
		).toMatchObject({
			plugin: 'surge',
			action,
			response: { success: true },
		});
	},
);

const { payload } = fixture('call.ended');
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
		'WEBHOOK-SIGNATURE': req.headers['webhook-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'webhook-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { event: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'surge');
		const app = createCorsair({
			plugins: [surge()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.surge.keys.issue_new_dek();
		await app.surge.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'surge',
			action: 'call.ended',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'surge',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(JSON.stringify({ type: 'call.ended' }));
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'surge',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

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
		await createIntegrationAndAccount(db, 'surge');
		const before = jest.fn(),
			after = jest.fn();
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			plugins: [
				surge({
					webhookHooks: {
						call: {
							ended: {
								before(ctx, args) {
									before();
									return {
										ctx,
										args: {
											...args,
											payload: { ...args.payload, account_id: '' },
										},
									};
								},
								after,
							},
						},
					},
				}),
			],
		});
		await app.surge.keys.issue_new_dek();
		await app.surge.keys.set_webhook_signature(secret);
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
