import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { webhookContract, webhookSchemas, webhooks } from './webhooks';

/** The payloads the guide and the help center print, by the name of the event. */
const examples: Record<string, object> = JSON.parse(
	readFileSync(join(__dirname, 'webhooks/examples.json'), 'utf8'),
);

const SECRET = 'a-long-secret-token';
const delivery = (event: string, body: object, secret = SECRET) => {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		body,
		query: {},
		url: 'https://hooks.acme.test/desk',
		headers: {
			'x-desk-event': event,
			'x-desk-delivery': 'f1f1b6c0-7a52-4c8d-9b1e-2d4f6a8c0e12',
			'x-desk-signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('hex'),
		},
	};
};
type Tree = Record<
	string,
	Record<string, (typeof webhooks)['ticket']['created']>
>;
const receive = async (event: string, body: object) => {
	const request = delivery(event, body);
	const path = webhookContract.eventName(request);
	const [group, name] = String(path).split('.');
	const hook = (webhooks as Tree)[group!]![name!]!;
	expect(hook.match(request)).toBe(true);
	// The handler reads only the secret from its context.
	const answer = await hook.handler(
		{ key: SECRET } as never,
		{ ...request, payload: body } as never,
	);
	return { path, answer };
};

const EXPECTED: Record<string, [string, object]> = {
	'ticket.created': ['ticket.created', { ticketId: 14427658, inboxId: 9760 }],
	'ticket.status': [
		'ticket.statusChanged',
		{
			ticketId: 13391250,
			statusId: 3,
			statusName: 'Waiting on customer',
			creatorId: 238860,
		},
	],
	'note.added': ['ticket.noteAdded', { messageKind: 'note' }],
	'thread.edited': ['message.edited', {}],
	'ticket.tag.added': [
		'ticket.tagAdded',
		{ ticketId: 14139547, tagId: 477463, creatorId: 238860 },
	],
	'ticket.happiness.added': [
		'ticket.ratingAdded',
		{ ticketId: 13391506, rating: 'great', creatorId: 999999999 },
	],
	'ticket.deleted': ['ticket.deleted', { ticketId: 1 }],
	'customer.deleted': ['customer.deleted', { customerId: 1 }],
	'thread.deleted': ['message.deleted', { messageId: 1 }],
	'agent.deleted': ['agent.deleted', { agentId: 1 }],
	'inbox.deleted': ['inbox.deleted', { inboxId: 1 }],
	'tag.deleted': ['tag.deleted', { tagId: 1 }],
	'ticket.assigned': [
		'ticket.assigned',
		{ ticketId: 1, agentId: 1, creatorId: 1 },
	],
	'ticket.unassigned': ['ticket.unassigned', { ticketId: 1, creatorId: 1 }],
	'ticket.merged': [
		'ticket.merged',
		{ ticketId: 1, mergedIntoTicketId: 200, creatorId: 1 },
	],
	'ticket.moved': [
		'ticket.moved',
		{ ticketId: 1, inboxId: 2, oldInboxId: 1, creatorId: 1 },
	],
	'ticket.priority': ['ticket.priorityChanged', { ticketId: 1, priorityId: 1 }],
	'inbox.created': ['inbox.created', { inboxId: 1 }],
	'agent.created': ['agent.created', { agentId: 1 }],
	'tag.created': ['tag.created', { tagId: 1, creatorId: 1 }],
	'ticket.agent.reply': [
		'ticket.agentReplied',
		{ ticketId: 1, messageId: 2, agentId: 1, messageKind: 'message' },
	],
	'ticket.customer.reply': [
		'ticket.customerReplied',
		{ ticketId: 1, messageId: 1, customerId: 1 },
	],
	'customer.created': ['customer.created', { customerId: 1 }],
};

test('every payload the vendor prints has an expected result', () => {
	expect(Object.keys(examples).sort()).toEqual(Object.keys(EXPECTED).sort());
});

test.each(Object.entries(examples))(
	'%s gives ids and no texts',
	async (event, body) => {
		const [path, fields] = EXPECTED[event]!;
		const { path: found, answer } = await receive(event, body);
		expect(found).toBe(path);
		expect(answer).toMatchObject({
			success: true,
			data: { ...fields, deliveryId: 'f1f1b6c0-7a52-4c8d-9b1e-2d4f6a8c0e12' },
		});
		const written = JSON.stringify(answer);
		for (const text of ['firstName', '@', 'subject', 'body', 'comment'])
			expect(written).not.toContain(text);
		// Which event it is comes from the case, so the schema is read by name.
		const schema = webhookSchemas[path] as {
			payload: { parse(value: unknown): unknown };
		};
		expect(schema.payload.parse(answer.data)).toEqual(answer.data);
	},
);

test('names an event by its place in the plugin', () => {
	expect(
		webhookContract.eventName(delivery('ticket.customer.reply', { id: 1 })),
	).toBe('ticket.customerReplied');
	expect(webhookContract.eventName(delivery('ticket.note', { id: 1 }))).toBe(
		'ticket.noteAdded',
	);
	// The help center and the newer guide name some events in two ways.
	for (const [group, names, path] of [
		['customer', ['customer.edited', 'customer.updated'], 'customer.updated'],
		['agent', ['agent.created', 'agent.added'], 'agent.created'],
		['tag', ['tag.edited', 'tag.updated'], 'tag.updated'],
		['inbox', ['inbox.edited', 'inbox.updated'], 'inbox.updated'],
	] as const)
		for (const name of names)
			expect(
				webhookContract.eventName(delivery(name, { [group]: { id: 1 } })),
			).toBe(path);
	expect(
		webhookContract.eventName(delivery('constructor', { id: 1 })),
	).toBeNull();
});

test('every event has a place', () => {
	const names = Object.values(webhooks).flatMap((group) => Object.keys(group));
	expect(names).toHaveLength(28);
	expect(Object.keys(webhookSchemas)).toHaveLength(28);
});

test('takes a delivery only with its own signature', () => {
	const body = { id: 1 };
	const good = delivery('ticket.deleted', body);
	expect(webhookContract.verify(good, SECRET)).toBe(true);
	expect(webhookContract.verify(good, ` ${SECRET} `)).toBe(true);
	expect(webhookContract.verify(good, 'another')).toBe(false);
	expect(webhookContract.verify(good, '  ')).toBe(false);
	expect(webhookContract.verify({ ...good, rawBody: '{"id":2}' }, SECRET)).toBe(
		false,
	);
	expect(webhookContract.verify({ ...good, rawBody: '' }, SECRET)).toBe(false);
	for (const digest of [
		'',
		'abc',
		`sha256=${good.headers['x-desk-signature']}`,
	])
		expect(
			webhookContract.verify(
				{ ...good, headers: { ...good.headers, 'x-desk-signature': digest } },
				SECRET,
			),
		).toBe(false);
});

test('a value that is not set does not lose the event', async () => {
	const { answer } = await receive('ticket.priority', {
		id: 5,
		eventCreatorId: 1,
		priority: { id: 0, name: '' },
	});
	expect(answer.data).toEqual({
		event: 'ticket.priority',
		ticketId: 5,
		creatorId: 1,
		deliveryId: expect.any(String),
	});
});

test('the event in the header has to fit the body', () => {
	// The header is not signed, so a body about something else is not taken for a ticket.
	expect(
		webhookContract.eventName(
			delivery('ticket.created', { customer: { id: 1 } }),
		),
	).toBeNull();
	expect(
		webhookContract.eventName(
			delivery('customer.created', { ticket: { id: 1 } }),
		),
	).toBeNull();
	for (const event of ['', 'ticket.exploded', 'constructor', '__proto__'])
		expect(webhookContract.eventName(delivery(event, { id: 1 }))).toBeNull();
});
