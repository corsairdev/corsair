import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { dixa } from './index';
import { dixaWebhookSchemas, matchWebhook, webhookContract } from './webhooks';

function fixture(event_fqn: string) {
	const conversation = {
		csid: 1234,
		assignee:
			event_fqn === 'CONVERSATION_UNASSIGNED' ? null : { id: 'agent_1' },
		queue: { id: 'queue_2' },
	};
	const expected = {
		event_fqn,
		event_id: '8967e0c6-fe64-4105-bf71-14ae0c256ff4',
		event_version: '1',
		event_timestamp: '2026-09-15T12:00:00.000Z',
		organization: { id: 'org_1' },
		data: {
			conversation,
			...(event_fqn === 'CONVERSATION_UNASSIGNED'
				? { agent: { id: 'former_1' } }
				: {}),
		},
	};
	const payload = {
		...expected,
		data: {
			agent: { id: 'former_1', name: 'private', email: 'private' },
			message: { content: 'private' },
			note: 'private',
			conversation: {
				...conversation,
				requester: { email: 'private' },
				assignee: conversation.assignee && {
					...conversation.assignee,
					name: 'private',
				},
				contact_point: 'private',
			},
		},
	};
	return { expected, payload };
}
const bytes = Buffer.alloc(32, 9);
const secret = bytes.toString('hex');
const wrongSecret = Buffer.alloc(32, 2).toString('hex');
function signed(rawBody: string, time = Date.now()) {
	const digest = createHmac('sha256', bytes)
		.update(`${time}.${rawBody}`)
		.digest('hex');
	return {
		rawBody,
		headers: { 'x-dixa-signature': `t=${time},v1=${digest}` },
		query: {},
		url: 'https://example.test',
	};
}

const routes = [
	['CONVERSATION_CREATED', 'conversation.created'],
	['CONVERSATION_OPEN', 'conversation.open'],
	['CONVERSATION_CLOSED', 'conversation.closed'],
	['CONVERSATION_ENQUEUED', 'conversation.enqueued'],
	['CONVERSATION_ASSIGNED', 'conversation.assigned'],
	['CONVERSATION_UNASSIGNED', 'conversation.unassigned'],
	['CONVERSATION_PENDING', 'conversation.pending'],
	['CONVERSATION_PENDING_EXPIRED', 'conversation.pendingExpired'],
	['CONVERSATION_ABANDONED', 'conversation.abandoned'],
	['CONVERSATION_MESSAGE_ADDED', 'conversation.messageAdded'],
	['CONVERSATION_NOTE_ADDED', 'conversation.noteAdded'],
] as const;

it.each(routes)(
	'authenticates %s and dispatches %s through Hub',
	async (type, action) => {
		const { payload, expected } = fixture(type);
		const req = signed(JSON.stringify(payload, null, 2));
		expect(matchWebhook({ ...req, body: req.rawBody })).toBe(true);
		expect(webhookContract.verify(req, secret)).toBe(true);
		expect(webhookContract.eventName(req)).toBe(action);
		expect(dixaWebhookSchemas[action].payload.parse(payload)).toEqual(expected);
		const app = createCorsair({ plugins: [dixa()] });
		expect(
			await processWebhook(app, {}, req.rawBody, undefined, {
				plugin: 'dixa',
				hubVerified: true,
			}),
		).toMatchObject({ plugin: 'dixa', action, response: { success: true } });
	},
);

const { payload } = fixture('CONVERSATION_CREATED');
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
		'X-DIXA-SIGNATURE': req.headers['x-dixa-signature'],
	};
	expect(webhookContract.verify({ ...req, headers: duplicate }, secret)).toBe(
		false,
	);
	expect(
		matchWebhook({
			headers: { 'x-dixa-signature': ['x', 'y'] },
			body: payload,
		}),
	).toBe(false);
	for (const body of ['{', null, { event_fqn: 'constructor' }]) {
		expect(matchWebhook({ headers: req.headers, body })).toBe(false);
	}
});

it('uses the account signing secret and never trusts a flag inside a delivery', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'dixa');
		const app = createCorsair({
			plugins: [dixa()],
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.dixa.keys.issue_new_dek();
		await app.dixa.keys.set_webhook_signature(secret);
		const req = signed(
			JSON.stringify({ ...payload, hubVerified: true }, null, 2),
		);
		expect(await processWebhook(app, req.headers, req.rawBody)).toMatchObject({
			plugin: 'dixa',
			action: 'conversation.created',
			response: { success: true },
		});
		expect(
			(await processWebhook(app, req.headers, req.rawBody + ' ')).response,
		).toMatchObject({ success: false, statusCode: 401 });
		expect(
			(
				await processWebhook(app, {}, req.rawBody, undefined, {
					plugin: 'dixa',
				})
			).response,
		).toMatchObject({ success: false, statusCode: 401 });
		const invalid = signed(
			JSON.stringify({ event_fqn: 'CONVERSATION_CREATED' }),
		);
		expect(
			(await processWebhook(app, invalid.headers, invalid.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 400 });
		expect(
			(
				await processWebhook(app, {}, invalid.rawBody, undefined, {
					plugin: 'dixa',
					hubVerified: true,
				})
			).response,
		).toMatchObject({ success: false, statusCode: 400 });
	} finally {
		cleanup();
	}
});

it('requires fresh signed millisecond timestamps and strict hex secrets', () => {
	const body = JSON.stringify(payload);
	const now = Date.now();
	for (const t of [now - 301000, now + 301000, Math.floor(now / 1000)])
		expect(webhookContract.verify(signed(body, t), secret)).toBe(false);
	const req = signed(body, now);
	for (const bad of [secret + 'f', secret + 'zz'])
		expect(webhookContract.verify(req, bad)).toBe(false);
	for (const malformed of [
		req.headers['x-dixa-signature'] + ',v1=bad',
		req.headers['x-dixa-signature'].replace(String(now), String(now - 2)),
	]) {
		expect(
			webhookContract.verify(
				{ ...req, headers: { 'x-dixa-signature': malformed } },
				secret,
			),
		).toBe(false);
	}
});
it('accepts a UUID conversation reference without a queue or agent', () => {
	const schema = dixaWebhookSchemas['conversation.created'].payload;
	const reference = { csid: '360a5aae-e0f7-406a-bcd8-8181b25f47bc' };
	expect(
		schema.parse({ ...payload, data: { conversation: reference } }).data
			.conversation,
	).toEqual(reference);
});

it('only runs caller hooks for authenticated, validated deliveries', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'dixa');
		const calls: string[] = [];
		const app = createCorsair({
			plugins: [
				dixa({
					webhookHooks: {
						conversation: {
							created: {
								before(context, args) {
									calls.push('before');
									// Hook work may outlast the provider signature window.
									jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 301000);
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
		await app.dixa.keys.issue_new_dek();
		await app.dixa.keys.set_webhook_signature(secret);
		const req = signed(JSON.stringify(payload));
		const forged = Object.fromEntries(
			Object.keys(req.headers).map((name) => [name, 'invalid']),
		);
		const hint = { plugin: 'dixa' } as const;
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
		// A separate replay must not inherit the original verification.
		expect(
			(await processWebhook(app, req.headers, req.rawBody)).response,
		).toMatchObject({ success: false, statusCode: 401 });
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
		jest.restoreAllMocks();
		cleanup();
	}
});

it('validates Hub payload edits when the hook replaces the context key', async () => {
	let edit = 456;
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			dixa({
				webhookHooks: {
					conversation: {
						created: {
							before(ctx, args) {
								args.payload.data.conversation.csid = edit;
								return { ctx: { ...ctx, key: 'hook-key' }, args };
							},
							after,
						},
					},
				},
			}),
		],
	});
	const deliver = () =>
		processWebhook(app, {}, JSON.stringify(payload), undefined, {
			plugin: 'dixa',
			hubVerified: true,
		});
	expect((await deliver()).response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		success: true,
		data: { data: { conversation: { csid: edit } } },
	});
	expect(after).toHaveBeenCalledTimes(1);
	edit = -1;
	expect((await deliver()).response).toMatchObject({
		success: false,
		statusCode: 400,
	});
	expect(after).toHaveBeenCalledTimes(1);
});
