import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { tawkto } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'fixture-secret';
// Payloads from https://developer.tawk.to/webhooks/
const property = { id: '58ca8453b8a7e060cd3b1ecb', name: 'Bobs Burgers' };
const visitor = {
	name: 'V1561719148780935',
	email: 'hello@test.com',
	city: 'jelgava',
	country: 'LV',
};
const chatId = '70fe3290-99ad-11e9-a30a-51567162179f';
const deliveries: [string, object, object][] = [
	[
		'chat.started',
		{
			event: 'chat:start',
			chatId,
			time: '2019-06-28T14:03:04.646Z',
			domain: 'tawk.to',
			referrer: 'https://www.google.com/',
			message: {
				text: 'Sample message',
				type: 'msg',
				sender: { type: 'visitor' },
			},
			visitor,
			property,
		},
		{
			chatId,
			propertyId: property.id,
			message: { text: 'Sample message', type: 'msg', senderType: 'visitor' },
			from: { name: visitor.name, email: visitor.email },
		},
	],
	[
		'chat.ended',
		{
			event: 'chat:end',
			chatId,
			time: '2019-06-28T14:04:08.718Z',
			domain: 'tawk.to',
			visitor,
			property,
		},
		{ chatId, propertyId: property.id },
	],
	[
		'chat.transcriptCreated',
		{
			event: 'chat:transcript_created',
			time: '2024-07-03T01:02:37.780Z',
			chat: {
				id: chatId,
				visitor,
				messages: [
					{
						sender: { t: 'v' },
						type: 'msg',
						msg: 'Tell me more',
						time: '2024-07-03T01:02:48.176Z',
					},
					{
						sender: { t: 'a', n: 'Eugene', id: '666668688fe587223fdf8685' },
						type: 'msg',
						msg: 'msg',
						time: '2024-07-03T01:02:37.780Z',
						attchs: [
							{
								type: 'file',
								content: {
									file: {
										url: 'https://tawkto.link/a/tawky_big.png',
										name: 'tawky_big.png',
										mimeType: 'image/png',
										size: 3797,
										extension: 'png',
									},
								},
							},
						],
					},
				],
			},
			property,
		},
		{
			chatId,
			from: { email: visitor.email },
			messages: [
				{ text: 'Tell me more', senderType: 'v' },
				{
					text: 'msg',
					senderName: 'Eugene',
					files: [{ url: 'https://tawkto.link/a/tawky_big.png' }],
				},
			],
		},
	],
	[
		'ticket.created',
		{
			event: 'ticket:create',
			time: '2019-06-28T14:07:13.512Z',
			property,
			requester: { name: 'Martins', email: 'martins@tawk.to', type: 'agent' },
			ticket: {
				id: '02598050-99ae-11e9-8887-97564881b95b',
				humanId: 3,
				subject: 'Testing',
				message: 'Once more through the breach',
			},
		},
		{
			ticketId: '02598050-99ae-11e9-8887-97564881b95b',
			ticketNumber: 3,
			subject: 'Testing',
			message: { text: 'Once more through the breach' },
		},
	],
];
const headersFor = (rawBody: string) => ({
	'x-hook-event-id': 'evt-1',
	// The vendor's Node.js sample: HMAC-SHA1 of the raw body, as hex.
	'x-tawk-signature': createHmac('sha1', secret).update(rawBody).digest('hex'),
});

it.each(deliveries)('verifies and reads %s', async (name, payload, data) => {
	const [group, action] = name.split('.');
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			tawkto({
				webhookSecret: secret,
				webhookHooks: { [group!]: { [action!]: { before, after } } },
			}),
		],
	});
	const rawBody = JSON.stringify(payload);
	const headers = headersFor(rawBody);
	const request = { headers, rawBody, query: {}, url: 'https://example.org' };
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	expect(
		await contract.verify({ ...request, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(request, 'other')).toBe(false);
	const result = await processWebhook(app, headers, rawBody);
	// The published schema describes exactly what a before hook gets.
	const { payload: got } = before.mock.calls[0]![1];
	expect(webhookSchemas[name!]!.payload.strict().parse(got)).toEqual(got);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { ...data, deliveryId: 'evt-1' },
	});
});

describe('webhook setup', () => {
	const key = JSON.stringify({ key: 'fixture' });
	const target = 'https://example.org/receiver';
	const events = [
		'chat:start',
		'chat:end',
		'chat:transcript_created',
		'ticket:create',
	];
	const name = (url: string) =>
		'Corsair ' + createHash('sha256').update(url).digest('hex').slice(0, 24);
	const mine = {
		hookId: 'h1',
		name: name(target),
		url: target,
		events,
		enabled: true,
		secretKey: secret,
	};
	const other = { ...mine, hookId: 'h9', name: 'CRM', secretKey: 'theirs' };
	const request = { target, secret: 'hub', resource: '' };
	const mock = jest.spyOn(globalThis, 'fetch');
	beforeEach(() => {
		mock.mockReset().mockRejectedValue(new Error('unexpected request'));
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const reply = (data: object) =>
		mock.mockResolvedValueOnce(Response.json({ ok: true, data }));
	const calls = () =>
		mock.mock.calls.map(([url]) => String(url).replace(/.*\/v1\//, ''));

	it('creates the webhook and reads its secret', async () => {
		reply([{ propertyId: 'p1' }]);
		reply({ hooks: [other] });
		reply({ hookId: 'h1' });
		reply({ hooks: [other, mine] });
		expect(await contract.subscribe!({ key }, request)).toEqual({
			vendorId: 'p1:h1',
			secret,
		});
		expect(JSON.parse(String(mock.mock.calls[2]![1]?.body))).toEqual({
			propertyId: 'p1',
			events,
			url: target,
			enabled: true,
			name: name(target),
		});
	});

	it('reuses its own webhook and removes a replaced one afterwards', async () => {
		const old = {
			...mine,
			hookId: 'h0',
			url: 'https://example.org/old',
			name: 'Renamed in tawk.to',
		};
		reply({ hooks: [old, mine, other] });
		mock.mockResolvedValueOnce(Response.json({ ok: true }));
		expect(
			await contract.subscribe!(
				{ key },
				{ ...request, resource: 'p1', current: { vendorId: 'p1:h0' } },
			),
		).toEqual({ vendorId: 'p1:h1', secret });
		expect(calls()).toEqual(['webhooks.list', 'webhooks.delete']);
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
			propertyId: 'p1',
			hookId: 'h0',
		});
	});

	it('removes the replaced webhook of another property too', async () => {
		reply({ hooks: [mine] });
		mock.mockResolvedValueOnce(Response.json({ ok: true }));
		await contract.subscribe!(
			{ key },
			{ ...request, resource: 'p1', current: { vendorId: 'p2:h9' } },
		);
		expect(calls()).toEqual(['webhooks.list', 'webhooks.delete']);
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
			propertyId: 'p2',
			hookId: 'h9',
		});
	});

	it('asks for a property when there are several, and names a missing scope', async () => {
		reply([{ propertyId: 'p1' }, { propertyId: 'p2' }]);
		await expect(contract.subscribe!({ key }, request)).rejects.toMatchObject({
			code: 'not_supported',
		});
		mock.mockResolvedValueOnce(
			Response.json(
				{ ok: false, error: 'forbidden', message: 'insufficient_scope' },
				{ status: 403 },
			),
		);
		await expect(
			contract.subscribe!({ key }, { ...request, resource: 'p1' }),
		).rejects.toMatchObject({ code: 'missing_scope' });
	});

	it('keeps the new webhook when the old one cannot be removed', async () => {
		reply({ hooks: [{ ...mine, hookId: 'h0', secretKey: null }, mine] });
		mock.mockResolvedValueOnce(new Response(null, { status: 503 }));
		expect(
			await contract.subscribe!({ key }, { ...request, resource: 'p1' }),
		).toEqual({ vendorId: 'p1:h1', secret });
	});

	it('takes a new webhook away again when its secret cannot be read', async () => {
		reply({ hooks: [] });
		reply({ hookId: 'h1' });
		mock.mockResolvedValueOnce(new Response(null, { status: 503 }));
		reply({});
		await expect(
			contract.subscribe!({ key }, { ...request, resource: 'p1' }),
		).rejects.toMatchObject({ status: 503 });
		expect(calls().at(-1)).toBe('webhooks.delete');
	});

	it('removes its webhook by ID, and one that is gone counts as removed', async () => {
		mock.mockResolvedValueOnce(
			Response.json({ ok: false, error: 'not_found' }, { status: 404 }),
		);
		await contract.unsubscribe!({ key }, { vendorId: 'p1:h1', resource: '' });
		expect(calls()).toEqual(['webhooks.delete']);
	});
});
