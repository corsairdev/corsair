import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { tidio } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'fixture-secret';
// The "content" examples from https://developers.tidio.com/reference/events, by topic.
const examples: Record<string, object> = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
);
const contact = '147ae37d-43bc-42a6-bc7b-c10d1525a2f7';
const deliveries: [string, string, object][] = [
	['contact.created', 'contacts.created', { contactId: contact }],
	['contact.updated', 'contacts.updated', { contactId: contact }],
	[
		'conversation.operator_replied',
		'conversations.operatorReplied',
		{
			contactId: 'b8f4b536-0362-41d6-a692-f25e767835e2',
			message: {
				id: '1001',
				text: 'Hi — I can help with that.',
				authorName: 'Bart',
			},
		},
	],
	[
		'conversation.solved_by_operator',
		'conversations.solvedByOperator',
		{ solvedAt: '2023-01-01T00:00:00+00:00' },
	],
	[
		'conversation.solved_by_lyro',
		'conversations.solvedByLyro',
		{ reason: 'handoff' },
	],
	[
		'conversation.solved_automatically',
		'conversations.solvedAutomatically',
		{},
	],
	[
		'ticket.created',
		'tickets.created',
		{
			ticketId: 10000,
			contactId: contact,
			messages: [
				{ visibility: 'internal' },
				{ visibility: 'public', text: 'It will be delivered 10/03' },
			],
		},
	],
	[
		'ticket.replied',
		'tickets.replied',
		{
			ticketId: 10000,
			message: {
				id: '01HBTFSW6QVSP7F5C1JXKMT17G',
				text: 'Thank you for your message. We will resolve this issue shortly.',
				authorType: 'operator',
				attachments: ['https://example.com'],
			},
		},
	],
	['ticket.status_updated', 'tickets.statusUpdated', { status: 'solved' }],
	[
		'ticket.operator_assigned',
		'tickets.operatorAssigned',
		{ assignedOperatorId: 'b9af081a-8ab5-40fb-8033-f6fae058bad7' },
	],
	[
		'ticket.holder_changed',
		'tickets.holderChanged',
		{ ticketId: 10000, newHolder: 'operator' },
	],
	[
		'customer_satisfaction.rated',
		'ratings.created',
		{
			rating: {
				score: 5,
				source: 'conversations',
				comment: 'Great support!',
				createdAt: '2025-09-29T08:21:25+00:00',
			},
		},
	],
];
const now = () => Math.floor(Date.now() / 1000);
const wrap = (topic: string) =>
	JSON.stringify({
		created_at: 1687177445,
		project_public_key: 'm8ixolegtgfvo6ckzvmuempdq0obbqsy',
		topic,
		version: 1,
		webhook_id: '7307ac4d-2c74-4d32-b7f9-f7d037ed2ebb',
		content: examples[topic],
	});
// The vendor's Node.js sample: HMAC-SHA256 of "{body}_{timestamp}", as hex.
const sign = (body: string, time: number, key = secret) =>
	createHmac('sha256', key).update(`${body}_${time}`).digest('hex');
const request = (rawBody: string, signature: string) => ({
	headers: { 'x-tidio-signature': signature, 'user-agent': 'Tidio Webhook' },
	rawBody,
	query: {},
	url: 'https://example.org',
});

it.each(deliveries)('verifies and reads %s', async (topic, name, data) => {
	const [group, action] = name.split('.');
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			tidio({
				webhookSecret: secret,
				webhookHooks: { [group!]: { [action!]: { before, after } } },
			}),
		],
	});
	const rawBody = wrap(topic);
	const time = now();
	const signed = request(rawBody, `t=${time},s=${sign(rawBody, time)}`);
	expect(await contract.verify(signed, secret)).toBe(true);
	expect(contract.eventName(signed)).toBe(name);
	const result = await processWebhook(app, signed.headers, rawBody);
	// The published schema describes exactly what a before hook gets.
	const { payload: got } = before.mock.calls[0]![1];
	expect(webhookSchemas[name!]!.payload.strict().parse(got)).toEqual(got);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { ...data, deliveryId: '7307ac4d-2c74-4d32-b7f9-f7d037ed2ebb' },
	});
});

it('leaves out an empty item in a list of messages', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			tidio({
				webhookSecret: secret,
				webhookHooks: { tickets: { created: { after } } },
			}),
		],
	});
	const whole = JSON.parse(wrap('ticket.created'));
	const count = whole.content.messages.length;
	whole.content.messages.unshift(null);
	const rawBody = JSON.stringify(whole);
	const time = now();
	const { headers } = request(rawBody, `t=${time},s=${sign(rawBody, time)}`);
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1].data.messages).toHaveLength(count);
});

it('takes either signature after a secret is rotated and refuses anything else', async () => {
	const body = wrap('contact.created');
	const time = now();
	const good = sign(body, time);
	const check = (signature: string, rawBody = body) =>
		contract.verify(request(rawBody, signature), secret);
	expect(await check(`t=${time},s=${sign(body, time, 'old')},s=${good}`)).toBe(
		true,
	);
	expect(await check(`t=${time},s=${good}`, body + ' ')).toBe(false);
	expect(await check(`t=${time + 1},s=${good}`)).toBe(false);
	expect(await check(`t=${time},s=${sign(body, time, 'other')}`)).toBe(false);
	expect(await check(`s=${good}`)).toBe(false);
	const late = time - 5 * 3600;
	expect(await check(`t=${late},s=${sign(body, late)}`)).toBe(true);
	const stale = time - 7 * 3600;
	expect(await check(`t=${stale},s=${sign(body, stale)}`)).toBe(false);
});
