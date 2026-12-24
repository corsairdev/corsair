import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { lofty } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

// The secret format and signed string come from https://developer.lofty.com/concepts/webhooks
const secret = 'whsec_bG9mdHktc2FtcGxlLXNpZ25pbmctc2VjcmV0LTAwMDE=';
const now = () => String(Math.floor(Date.now() / 1000));
function sign(rawBody: string, time = now(), one = secret) {
	const key = Buffer.from('lofty-sample-signing-secret-0001');
	expect(one.slice(6)).toBe(key.toString('base64'));
	return {
		'lofty-webhook-id': 'msg_1',
		'webhook-id': 'msg_1',
		'webhook-timestamp': time,
		'webhook-signature':
			'v1,bm90IHRoaXMgb25l v1,' +
			createHmac('sha256', key)
				.update('msg_1.' + time + '.' + rawBody)
				.digest('base64'),
	};
}
const req = (rawBody: string, headers: Record<string, string>) => ({
	headers,
	rawBody,
	query: {},
	url: 'https://example.org/hook',
});
it('accepts a signed delivery with any of the stored secrets, and refuses the rest', () => {
	const body = JSON.stringify({
		teamId: 123456,
		listId: 2,
		createdLead: [{ leadId: 456, updateTime: 1736935800000 }],
	});
	const many = 'whsec_' + Buffer.alloc(32, 1).toString('base64') + ' ' + secret;
	expect(contract.verify(req(body, sign(body)), many)).toBe(true);
	expect(contract.verify(req(body + ' ', sign(body)), many)).toBe(false);
	expect(
		contract.verify(req(body, sign(body, String(Number(now()) - 400))), many),
	).toBe(false);
	expect(
		contract.verify(
			req(body, sign(body)),
			'whsec_' + Buffer.alloc(32, 1).toString('base64'),
		),
	).toBe(false);
	expect(contract.eventName(req(body, sign(body)))).toBe('lead.changed');
});
// The documented payloads.
it.each([
	[
		{ teamId: 1, listId: 4, alertId: 789 },
		'listingAlert.changed',
		[{ action: 'alertId', id: 789 }],
	],
	[
		{
			teamId: 1,
			listId: 9,
			createdNote: [{ noteId: 101, leadId: 456, agentId: 789 }],
			updatedNote: { noteId: 102, leadId: 457 },
		},
		'note.changed',
		[
			{ action: 'createdNote', id: 101, leadId: 456, agentId: 789 },
			{ action: 'updatedNote', id: 102, leadId: 457 },
		],
	],
	[
		{
			teamId: 1,
			listId: 6,
			createdCall: [
				{
					callId: 101,
					timelineId: 9876,
					leadId: 456,
					agentId: 789,
					communicationType: 'MANUAL',
				},
			],
		},
		'call.created',
		[{ action: 'createdCall', id: 101, timelineId: 9876, leadId: 456 }],
	],
	[
		{
			teamId: 1,
			listId: 12,
			updatedLeadstage: [
				{
					leadId: 456,
					changeInfo: { oldstage: 'New Lead', newstage: 'Contacted' },
				},
			],
		},
		'lead.stageChanged',
		[
			{
				action: 'updatedLeadstage',
				leadId: 456,
				oldStage: 'New Lead',
				newStage: 'Contacted',
			},
		],
	],
	[
		{
			teamId: 1,
			listId: 13,
			updatedShowing: [
				{
					id: '987654321',
					leadId: '563172647619608',
					status: 'cancelled',
					previousStatus: 'scheduled',
				},
			],
		},
		'showing.changed',
		[
			{
				action: 'updatedShowing',
				id: '987654321',
				status: 'cancelled',
				previousStatus: 'scheduled',
			},
		],
	],
])('delivers %j', async (payload, name, changes) => {
	const after = jest.fn();
	const [group, action] = name.split('.') as [string, string];
	const app = createCorsair({
		plugins: [
			lofty({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { after } } },
			}),
		],
	});
	const body = JSON.stringify(payload);
	const result = await processWebhook(app, sign(body), body);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]![1].data).toMatchObject({
		deliveryId: 'msg_1',
		teamId: 1,
		changes,
	});
});
it('names the changed agent', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			lofty({
				webhookSecret: secret,
				webhookHooks: { agent: { updated: { after } } },
			}),
		],
	});
	const body = JSON.stringify({
		teamId: 1,
		listId: 1,
		updatedAgent: [{ agentUserId: 789, updateTime: 1736935800000 }],
	});
	await processWebhook(app, sign(body), body);
	expect(after.mock.calls[0]![1].data.changes).toMatchObject([
		{ action: 'updatedAgent', agentId: 789 },
	]);
});
it('answers a signed ping with success and runs no hook, and refuses a forged one', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			lofty({
				webhookSecret: secret,
				webhookHooks: { lead: { changed: { after } } },
			}),
		],
	});
	const body = '{"eventType":"ping","webhookId":123456}';
	expect((await processWebhook(app, sign(body), body)).response).toMatchObject({
		success: true,
	});
	expect(
		(
			await processWebhook(
				app,
				{ ...sign(body), 'webhook-signature': 'v1,AAAA' },
				body,
			)
		).response,
	).toMatchObject({ success: false, statusCode: 401 });
	expect(after).not.toHaveBeenCalled();
});
it('describes what a before hook receives, and answers a ping that only has a probe id', async () => {
	const before = jest.fn((ctx: object, args: object) => ({ ctx, args }));
	const app = createCorsair({
		plugins: [
			lofty({
				webhookSecret: secret,
				webhookHooks: { lead: { changed: { before: before as never } } },
			}),
		],
	});
	const body = JSON.stringify({
		teamId: 1,
		listId: 2,
		updatedLead: [{ leadId: 456, updateTime: 1736935800000 }],
	});
	await processWebhook(app, sign(body), body);
	const payload = (before.mock.calls[0]![1] as { payload: object }).payload;
	expect(webhookSchemas['lead.changed']!.payload.parse(payload)).toEqual(
		payload,
	);
	expect(
		webhookSchemas['call.created']!.payload.safeParse(payload).success,
	).toBe(false);
	const ping = '{"eventType":"ping","webhookId":1}',
		{ 'lofty-webhook-id': _, ...rest } = sign(ping);
	const key = Buffer.from('lofty-sample-signing-secret-0001');
	const probe = {
		...rest,
		'webhook-id': 'probe-1',
		'webhook-signature':
			'v1,' +
			createHmac('sha256', key)
				.update('probe-1.' + rest['webhook-timestamp'] + '.' + ping)
				.digest('base64'),
	};
	expect((await processWebhook(app, probe, ping)).response).toMatchObject({
		success: true,
	});
});
it('leaves a ping without an event name', () => {
	const body = '{"eventType":"ping","webhookId":123456}';
	expect(contract.verify(req(body, sign(body)), secret)).toBe(true);
	expect(contract.eventName(req(body, sign(body)))).toBeNull();
	expect(contract.handshake!(req(body, sign(body)), secret)).toMatchObject({
		status: 200,
	});
	expect(
		contract.handshake!(
			req(body, { ...sign(body), 'webhook-signature': 'v1,AAAA' }),
			secret,
		),
	).toMatchObject({ status: 401 });
	const event = '{"teamId":1,"listId":2}';
	expect(contract.handshake!(req(event, sign(event)), secret)).toBeNull();
});
describe('setup', () => {
	const key = JSON.stringify({ token: 'fixture' }),
		target = 'https://example.org/hook';
	const ask = { target, secret: '', resource: '' };
	let store: { subscribeId: number; listId: number; callbackUrl: string }[],
		next: number,
		refuse: number | undefined,
		stuck = false;
	const calls: string[] = [];
	beforeEach(() => {
		store = [
			{
				subscribeId: 1,
				listId: 2,
				callbackUrl: 'https://someone.example.com/',
			},
		];
		next = 10;
		refuse = undefined;
		stuck = false;
		calls.length = 0;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const path = new URL(String(url)).pathname;
			calls.push(init!.method + ' ' + path);
			if (init!.method === 'GET') return Response.json(store);
			if (init!.method === 'DELETE' && stuck)
				return Response.json({ code: 500 }, { status: 500 });
			if (init!.method === 'DELETE') {
				store = store.filter(
					(h) => String(h.subscribeId) !== path.split('/').pop(),
				);
				return new Response(null);
			}
			const b = JSON.parse(String(init!.body));
			if (b.listId === refuse)
				return Response.json({ code: 200100, message: 'no' }, { status: 403 });
			store.push({
				subscribeId: next,
				listId: b.listId,
				callbackUrl: b.callbackUrl,
			});
			return Response.json({
				subscribeId: next++,
				teamId: 1,
				listId: b.listId,
				callbackUrl: b.callbackUrl,
				secret,
			});
		});
	});
	afterEach(() => {
		jest.restoreAllMocks();
	});
	it('subscribes to all 13 types once, keeps them on a repeat and removes only its own', async () => {
		const made = await contract.subscribe!({ key }, ask);
		expect(made.vendorId.split(',')).toHaveLength(13);
		expect(made.secret!.split(' ')).toHaveLength(13);
		calls.length = 0;
		expect(
			await contract.subscribe!(
				{ key },
				{ ...ask, secret: made.secret!, current: made },
			),
		).toEqual({ vendorId: made.vendorId });
		expect(calls).toEqual(['GET /v1.0/webhooks']);
		await contract.unsubscribe!(
			{ key },
			{ vendorId: made.vendorId, resource: '' },
		);
		expect(store.map((h) => h.subscribeId)).toEqual([1]);
	});
	it('clears what a failed try left, before it makes the new set', async () => {
		store.push({ subscribeId: 2, listId: 3, callbackUrl: target });
		await contract.subscribe!({ key }, ask);
		expect(calls.slice(0, 3)).toEqual([
			'GET /v1.0/webhooks',
			'DELETE /v1.0/webhook/2',
			'POST /v1.0/webhook',
		]);
		expect(store.some((h) => h.subscribeId === 1)).toBe(true);
	});
	it('returns the new secrets even when the old set can not be removed', async () => {
		store.push({ subscribeId: 2, listId: 3, callbackUrl: target });
		stuck = true;
		const made = await contract.subscribe!({ key }, ask);
		expect(made.secret!.split(' ')).toHaveLength(13);
		expect(store.some((h) => h.subscribeId === 2)).toBe(true);
		// The next setup removes the leftover and keeps the working set.
		stuck = false;
		expect(
			await contract.subscribe!(
				{ key },
				{ ...ask, secret: made.secret!, current: made },
			),
		).toEqual({ vendorId: made.vendorId });
		expect(store.map((h) => h.subscribeId)).toEqual([
			1,
			...made.vendorId.split(',').map(Number),
		]);
	});
	it('makes only the missing type and keeps the webhooks and secrets that work', async () => {
		const made = await contract.subscribe!({ key }, ask);
		const ids = made.vendorId.split(',');
		store = store.filter((h) => String(h.subscribeId) !== ids[4]);
		calls.length = 0;
		const again = await contract.subscribe!(
			{ key },
			{ ...ask, secret: made.secret!, current: made },
		);
		expect(calls).toEqual(['GET /v1.0/webhooks', 'POST /v1.0/webhook']);
		expect(again.vendorId.split(',')).toEqual([
			...ids.filter((id) => id !== ids[4]),
			String(next - 1),
		]);
		// The secret of the webhook that is gone goes too, and every other one stays.
		const old = made.secret!.split(' ');
		expect(again.secret!.split(' ')).toEqual([
			...old.filter((s) => !s.startsWith(ids[4] + ':')),
			next - 1 + ':' + secret,
		]);
		const body = JSON.stringify({ teamId: 1, listId: 2 });
		expect(contract.verify(req(body, sign(body)), again.secret!)).toBe(true);
	});
	it('says when Lofty allows no more webhooks', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_url, init) =>
				init!.method === 'GET'
					? Response.json([])
					: Response.json(
							{ code: 'WEBHOOK_EXCEED_LIMIT', message: 'no' },
							{ status: 400 },
						),
			);
		await expect(contract.subscribe!({ key }, ask)).rejects.toMatchObject({
			code: 'limit',
		});
	});
	it('does not blame the limit while old webhooks are stuck', async () => {
		store.push({ subscribeId: 2, listId: 3, callbackUrl: target });
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (_url, init) =>
				init!.method === 'GET'
					? Response.json(store)
					: init!.method === 'DELETE'
						? new Response(null, { status: 500 })
						: Response.json(
								{ code: 'WEBHOOK_EXCEED_LIMIT', message: 'no' },
								{ status: 400 },
							),
			);
		const e = await contract.subscribe!({ key }, ask).catch(
			(x: Error & { code?: string }) => x,
		);
		expect(e).not.toHaveProperty('code', 'limit');
		expect(String(e)).toMatch(/Try again later/);
	});
	it('names the missing permission and cleans up a half-made set', async () => {
		refuse = 3;
		await expect(contract.subscribe!({ key }, ask)).rejects.toMatchObject({
			code: 'missing_scope',
		});
		expect(store.map((h) => h.subscribeId)).toEqual([1]);
	});
});
