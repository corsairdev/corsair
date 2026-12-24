import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { dotdigital } from './index';
import { webhookContract } from './webhooks';

const secret = 'a-strong-webhook-secret';
// An incoming text message from the reference.
const rawBody =
	'{"eventId":"cb49c4de-ebe4-4958-b4c8-11bceb8b6a85","accountId":1234,"apiSpaceId":"c224cf6e-4352-4b26-a71a-c9032bea7a01","name":"message.inbound","payload":{"from":{"phoneNumber":"447234234234","phoneNumberCountryCode":"GB","profileId":"anon_53bcf4cc-16e7-48c6-a49c-679a30ffcefe"},"channel":"sms","to":{"phoneNumber":"447123123123"},"body":"Thank you","channelData":{"messageId":"1816987461","keyword":"","clientRef":"96ddb2a2-3a7c-4ab2-a6fb-4b7e8705ceae","receivedOn":"2022-06-06T13:36:07.000Z"},"correlation":{"messageId":"96ddbba2-3a7c-4ab2-a6fb-4b7e8705ceae","metadata":{"data":"My correlation data","moreData":"You can hold any structured JSON data!"}},"id":"dc1b9f1f-68f5-489f-95d0-057a0e38f647","receivedOn":"2022-06-06T13:36:08.125Z"},"revision":0,"etag":"\\"2e-AqpTftcX/C1F6+XVnon18EHtZE8\\"","timestamp":"2022-06-06T13:36:08.149Z"}';
// Made with `openssl dgst -sha1 -hmac`, not with our code.
const SIGNATURE = 'be726f5f8b54ff954542a9d0815771f859ed1732';
const request = (body: string, signature: string) => ({
	headers: {
		'X-Comapi-Signature': signature,
		'Content-Type': 'application/json',
	},
	rawBody: body,
	url: 'https://example.org/hook',
	query: {},
});
const sign = (body: string) =>
	createHmac('sha1', secret).update(body).digest('hex');

it('accepts what Dotdigital signs and refuses anything else', async () => {
	const real = request(rawBody, SIGNATURE);
	expect(await webhookContract.verify(real, secret)).toBe(true);
	expect(await webhookContract.verify(real, 'other')).toBe(false);
	expect(await webhookContract.verify(real, '')).toBe(false);
	expect(
		await webhookContract.verify(
			request(rawBody.replace('Thank you', 'No'), SIGNATURE),
			secret,
		),
	).toBe(false);
	expect(await webhookContract.verify(request(rawBody, ''), secret)).toBe(
		false,
	);
	expect(webhookContract.eventName(real)).toBe('message.received');
	expect(
		webhookContract.eventName(request('{"name":"something.new"}', '')),
	).toBeNull();
});

// Shortened from the reference, one for each shape of payload.
it.each([
	[
		'message.delivered',
		{
			name: 'message.delivered',
			payload: {
				id: 'm1',
				details: { channel: 'whatsApp', channelStatus: { recipient_id: '44' } },
			},
		},
		{ id: 'm1', channel: 'whatsApp' },
	],
	[
		'message.failed',
		{
			name: 'message.failed',
			payload: {
				id: 'm1',
				details: { reason: 'Not sent', channelStatus: {} },
			},
		},
		{ id: 'm1', reason: 'Not sent' },
	],
	[
		'message.linkClicked',
		{
			name: 'interaction.click',
			payload: {
				id: 'https://example.org',
				correlation: { channel: 'sms', messageId: 'm1', conversationId: null },
			},
		},
		{ id: 'https://example.org', channel: 'sms', messageId: 'm1' },
	],
	[
		'chat.messageSent',
		{
			name: 'chatMessage.sent',
			payload: {
				id: 'm1',
				context: {
					from: { id: 'alex' },
					chatId: 'c1',
					teamId: 'Support',
					direction: 'inbound',
				},
				parts: [{ name: 'body', type: 'text/plain', data: 'Hi there' }],
			},
		},
		{
			id: 'm1',
			chatId: 'c1',
			teamId: 'Support',
			direction: 'inbound',
			profileId: 'alex',
			message: { parts: [{ data: 'Hi there' }] },
		},
	],
	[
		'chat.teamChanged',
		{ name: 'chat.teamChanged', payload: { id: 'c1', teamId: 'Second_Line' } },
		{ id: 'c1', teamId: 'Second_Line' },
	],
	[
		'conversation.participantAdded',
		{
			name: 'conversation.participantAdded',
			payload: { id: 'v1', profileId: 'alex', role: 'owner' },
		},
		{ id: 'v1', profileId: 'alex', role: 'owner' },
	],
	[
		'presence.away',
		{ name: 'presence.away', profileId: 'alex' },
		{ profileId: 'alex' },
	],
])('reads %s', async (event, body, expected) => {
	const [group = '', action = ''] = event.split('.');
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			dotdigital({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { after } } },
			}),
		],
	});
	const text = JSON.stringify({ eventId: 'e1', ...body });
	const signed = request(text, sign(text));
	expect(webhookContract.eventName(signed)).toBe(event);
	const { response } = await processWebhook(app, signed.headers, text);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { items: [{ eventId: 'e1', ...expected }] },
	});
	// What is known about the recipient stays with the vendor.
	expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toContain(
		'recipient_id',
	);
});

it('keeps every event of a batch, and runs no hook for an unsigned one', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			dotdigital({
				webhookSecret: secret,
				webhookHooks: { message: { received: { after } } },
			}),
		],
	});
	const text = `[${rawBody},{"eventId":"e2","name":"profile.update","payload":{"id":"alex"}}]`;
	await processWebhook(app, request(text, 'f'.repeat(40)).headers, text);
	expect(after.mock.calls.filter(([, r]) => r?.success)).toHaveLength(0);
	after.mockClear();
	await processWebhook(app, request(text, sign(text)).headers, text);
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: {
			event: 'message.inbound',
			items: [
				{
					event: 'message.inbound',
					channel: 'sms',
					message: { body: 'Thank you', from: { phoneNumber: '447234234234' } },
				},
				{ event: 'profile.update', id: 'alex' },
			],
		},
	});
});

describe('setting itself up', () => {
	type Hook = {
		id: string;
		name: string;
		url: string;
		secret?: string;
		batch?: boolean;
		subscriptions?: { type: string }[];
	};
	// A small stand-in for the vendor's webhooks, shared by the calls under test.
	let hooks: Hook[];
	const mock = jest.spyOn(globalThis, 'fetch');
	const ctx = {
		key: JSON.stringify({
			username: 'user',
			password: 'fixture',
			region: 'r1',
		}),
	};
	const target = 'https://example.org/hook';
	beforeEach(() => {
		hooks = [{ id: 'theirs', name: 'CRM', url: 'https://example.org/crm' }];
		let next = 1;
		mock.mockReset().mockImplementation(async (input, init) => {
			const id = new URL(String(input)).pathname.split('/')[3];
			if (id === 'availableevents')
				return Response.json(
					[
						'message.inbound',
						'message.sentRequest',
						'presence.away',
						'chat.create',
						'unknown.event',
					].map((type) => ({ type, filters: [] })),
				);
			const body = init?.body ? JSON.parse(String(init.body)) : {};
			if (init?.method === 'POST') {
				hooks.push({ id: `h${next++}`, ...body });
				return Response.json(hooks.at(-1), { status: 201 });
			}
			const known = hooks.find((row) => row.id === id);
			if (id && !known) return new Response('', { status: 404 });
			if (init?.method === 'PUT')
				return Response.json(Object.assign(known!, body));
			if (init?.method === 'DELETE') {
				hooks = hooks.filter((row) => row.id !== id);
				return new Response(null, { status: 204 });
			}
			return Response.json(hooks);
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});

	it('makes one webhook for offered events, repairs it and moves to a new address', async () => {
		const options = { target, secret: 'first', resource: '' };
		const current = await webhookContract.subscribe!(ctx, options);
		expect(hooks).toHaveLength(2);
		expect(hooks[1]).toMatchObject({
			url: target,
			secret: 'first',
			batch: false,
		});
		expect(hooks[1]?.subscriptions?.map((s) => s.type)).toEqual([
			'message.inbound',
			'chat.create',
		]);
		const again = await webhookContract.subscribe!(ctx, {
			...options,
			secret: 'second',
			current,
		});
		expect(again).toEqual(current);
		expect(hooks).toHaveLength(2);
		expect(hooks[1]?.secret).toBe('second');
		const moved = await webhookContract.subscribe!(ctx, {
			...options,
			target: target + '/new',
			current,
		});
		expect(moved).toEqual(current);
		expect(hooks.map((row) => row.id)).toEqual(['theirs', moved.vendorId]);
		expect(hooks[1]?.url).toBe(target + '/new');
	});

	it('removes the stored webhook, even after someone renamed it', async () => {
		const { vendorId } = await webhookContract.subscribe!(ctx, {
			target,
			secret: 'first',
			resource: '',
		});
		hooks[1]!.name = 'Renamed';
		await webhookContract.unsubscribe!(ctx, { vendorId, resource: '' });
		expect(hooks.map((row) => row.id)).toEqual(['theirs']);
		await webhookContract.unsubscribe!(ctx, { vendorId, resource: '' });
	});

	it('says when the API user may not manage webhooks', async () => {
		mock
			.mockReset()
			.mockImplementation(async () => new Response('', { status: 403 }));
		await expect(
			webhookContract.subscribe!(ctx, {
				target,
				secret: 'first',
				resource: '',
			}),
		).rejects.toMatchObject({ code: 'missing_scope' });
	});
});
