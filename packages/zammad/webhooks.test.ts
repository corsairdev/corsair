import { createHmac } from 'node:crypto';
import { zammad } from './index';

const plugin = zammad();
const contract = plugin.webhookContract!;
const secret = 'a-long-random-secret';
const sign = (body: string, by = secret) =>
	`sha256=${createHmac('sha256', by).update(body).digest('hex')}`;
const delivery = (value: object, by = secret) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json; charset=utf-8',
			'user-agent': 'Zammad User Agent',
			'x-zammad-trigger': 'Orders',
			'x-zammad-delivery': 'd3b1c1f2-5f0e-4c43-8f1a-8c1b8f3a2a10',
			'x-hub-signature-256': sign(rawBody, by),
		} as Record<string, string>,
	};
};
// The example in the administrator guide, with the people shortened.
const sample = {
	ticket: {
		article_count: 1,
		created_at: '2020-11-13T14:34:35.282Z',
		customer_id: 8,
		group_id: 3,
		id: 81,
		number: '10081',
		organization_id: 3,
		owner_id: 5,
		priority_id: 2,
		state: 'open',
		state_id: 2,
		title: 'Webhook-Test',
		updated_at: '2020-11-13T14:34:35.333Z',
		customer: {
			email: 'emily@example.com',
			firstname: 'Emily',
		},
	},
	article: {
		body: 'This is a simple Webhook Test.',
		from: 'Emily Adams <emily@example.com>',
		id: 104,
		internal: false,
		sender: 'Customer',
		ticket_id: 81,
		type: 'phone',
	},
};
const handle = (value: object, by = secret) =>
	plugin.webhooks!.ticket.triggered.handler(
		{ key: secret } as never,
		{ ...delivery(value, by), payload: value } as never,
	);

it('accepts a signed delivery and hands over ids', async () => {
	const request = delivery(sample);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('ticket.triggered');
	const reply = await handle(sample);
	expect(reply).toEqual({
		success: true,
		data: {
			event: 'ticket',
			ticketId: 81,
			number: '10081',
			state: 'open',
			stateId: 2,
			priorityId: 2,
			groupId: 3,
			ownerId: 5,
			customerId: 8,
			organizationId: 3,
			articleCount: 1,
			createdAt: '2020-11-13T14:34:35.282Z',
			updatedAt: '2020-11-13T14:34:35.333Z',
			articleId: 104,
			articleType: 'phone',
			articleSender: 'Customer',
			articleInternal: false,
		},
	});
	const { payload } = plugin.webhookSchemas!['ticket.triggered']!;
	expect(payload!.safeParse(Object(reply).data).success).toBe(true);
});

it('takes a ticket without an entry, and odd fields', async () => {
	const { id } = sample.ticket;
	await expect(handle({ ticket: { id } })).resolves.toMatchObject({
		data: { ticketId: id },
	});
	await expect(
		handle({ ticket: { id, state: { name: 'open' } }, article: 'x' }),
	).resolves.toMatchObject({ success: true, data: { ticketId: id } });
});

it('refuses a changed body, another secret, and a missing or doubled signature', async () => {
	const good = delivery(sample);
	const signature = good.headers['x-hub-signature-256']!;
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: { ...good.headers, 'X-Hub-Signature-256': signature },
			},
			secret,
		],
		[
			{ ...good, headers: { 'x-hub-signature-256': signature.slice(7) } },
			secret,
		],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(handle(sample, 'another')).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('leaves alone what is not a ticket from Zammad', async () => {
	const other = delivery({ repository: { id: 1 } });
	expect(await contract.verify(other, secret)).toBe(true);
	expect(contract.eventName(other)).toBeNull();
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const { headers } = delivery(sample);
	expect(matches(headers, sample)).toBe(true);
	const { 'x-zammad-delivery': _, ...foreign } = headers;
	expect(matches(foreign, sample)).toBe(false);
	expect(matches(headers, { repository: { id: 1 } })).toBe(false);
});

it('runs a before hook only on a signed delivery, with the ids', async () => {
	const seen: object[] = [];
	const guarded = zammad({
		webhookHooks: {
			ticket: {
				triggered: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.ticket!.triggered!.before!;
	const args = { ...delivery(sample), payload: sample };
	await before({ key: secret } as never, args as never);
	await before({ key: 'another' } as never, args as never);
	expect(seen).toHaveLength(1);
	expect(seen[0]).toMatchObject({ ticketId: 81 });
	expect(JSON.stringify(seen)).not.toMatch(/emily|Webhook Test/i);
});
