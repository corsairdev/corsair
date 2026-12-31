import { createHmac } from 'node:crypto';
import { slicktext } from './index';

const plugin = slicktext({ key: 'fixture' });
const contract = plugin.webhookContract!;
const secret = 'fixture-secret';
const sign = (body: string, how: 'hex' | 'base64' = 'hex', by = secret) =>
	createHmac('sha256', by).update(body).digest(how);
const delivery = (value: object, signature?: string) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'x-slicktext-signature': signature ?? sign(rawBody),
		},
	};
};
// The deliveries shown in SlickText's documentation.
const envelope = {
	id: '6744a297616039e17200b0d2',
	url: 'https://yourwebsite.com/webhooklistener',
	attempts: 1,
	date: '2024-11-25 16:15:19',
};
const contact = {
	contact_id: 1111111,
	_brand_id: 123456789,
	first_name: 'Web',
	last_name: 'Hook',
	mobile_number: '+17165551212',
	opt_in_status: 'subscribed',
	custom_fields: { custom_date: '2024-12-25' },
};
const campaign = {
	campaign_id: 10000,
	_brand_id: 123456789,
	name: 'Black Friday Sale',
	body: 'Stop by and get 20% off!',
	status: 'sent',
	status_detail: null,
};
const thread = {
	contact_id: 1111111,
	_brand_id: 123456789,
	status: 'open',
	unread: 1,
	_last_message_id: '6744a2ba97274144ab0cc232',
	last_message: 'What time do you open?',
	_assigned_to_user_id: 3333,
	_id: '6744a2ba587c8f2cf4028786',
};
const created = { ...envelope, name: 'contact_created', data: contact };
const handle = async (value: object, path: string, by = secret) => {
	const [group, name] = path.split('.') as [string, string];
	// The tree is read by name here.
	const hook = Reflect.get(Reflect.get(plugin.webhooks!, group), name);
	return hook.handler({ key: by }, { ...delivery(value), payload: value });
};

it.each([
	[
		'contact_created',
		'contact.created',
		contact,
		{ contactId: 1111111, optInStatus: 'subscribed' },
	],
	['contact_updated', 'contact.updated', contact, { contactId: 1111111 }],
	['contact_deleted', 'contact.deleted', contact, { contactId: 1111111 }],
	[
		'campaign_sent',
		'campaign.sent',
		campaign,
		{ campaignId: 10000, status: 'sent' },
	],
	[
		'campaign_failed',
		'campaign.failed',
		{
			...campaign,
			status: 'failed',
			status_detail: 'This campaign has already been attempted.',
		},
		{ campaignId: 10000, status: 'failed' },
	],
	[
		'inbox_message_received',
		'conversation.messageReceived',
		thread,
		{
			conversationId: '6744a2ba587c8f2cf4028786',
			contactId: 1111111,
			unread: 1,
		},
	],
	[
		'inbox_thread_status_changed',
		'conversation.statusChanged',
		thread,
		{ status: 'open' },
	],
	[
		'inbox_thread_assignee_changed',
		'conversation.assigneeChanged',
		{ ...thread, _assigned_to_user_id: 2222 },
		{ assignedUserId: 2222 },
	],
	[
		'inbox_thread_tags_changed',
		'conversation.tagsChanged',
		{ ...thread, _inbox_tag_ids: [4] },
		{ tagIds: [4] },
	],
])('accepts a signed %s', async (name, path, data, expected) => {
	const value = { ...envelope, name, data };
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	const reply = await handle(value, path);
	expect(reply).toMatchObject({
		success: true,
		data: {
			event: name,
			eventId: '6744a297616039e17200b0d2',
			attempt: 1,
			brandId: 123456789,
			...expected,
		},
	});
	// No event hands on a name, a phone number or a text.
	expect(JSON.stringify(reply)).not.toMatch(
		/\+1\d{10}|Hook|Friday|20%|What time/,
	);
	const other =
		path === 'contact.deleted' ? 'contact.created' : 'contact.deleted';
	expect(await handle(value, other)).toMatchObject({
		success: false,
		statusCode: 400,
	});
});

it('reads the signature as hexadecimal and as base64', async () => {
	const { rawBody } = delivery(created);
	for (const how of ['hex', 'base64'] as const)
		expect(
			await contract.verify(delivery(created, sign(rawBody, how)), secret),
		).toBe(true);
});

it('refuses a changed body, another secret, and a missing or doubled signature', async () => {
	const good = delivery(created);
	const signature = good.headers['x-slicktext-signature'];
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[{ ...good, headers: {} }, secret],
		[
			{
				...good,
				headers: { ...good.headers, 'X-Slicktext-Signature': signature },
			},
			secret,
		],
		[delivery(created, signature.slice(2)), secret],
		[delivery(created, 'x'.repeat(43) + '='), secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(
		handle(created, 'contact.created', 'another'),
	).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('keeps an event with an odd field, and names no event it does not know', async () => {
	const odd = { ...created, attempts: 'two', data: null };
	expect(contract.eventName(delivery(odd))).toBe('contact.created');
	const later = delivery({ ...created, name: 'keyword_created' });
	expect(await contract.verify(later, secret)).toBe(true);
	expect(contract.eventName(later)).toBeNull();
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	expect(matches(delivery(created).headers, created)).toBe(true);
	expect(matches({}, created)).toBe(false);
});

it('runs a before hook only on a signed delivery, with the ids', async () => {
	const seen: object[] = [];
	const guarded = slicktext({
		webhookHooks: {
			contact: {
				created: {
					before: (ctx, args) => {
						seen.push(args.payload);
						return { ctx, args, continue: true };
					},
				},
			},
		},
	});
	const before = guarded.webhookHooks!.contact!.created!.before!;
	const args = { ...delivery(created), payload: created };
	await before({ key: secret } as never, args as never);
	await before({ key: 'another' } as never, args as never);
	expect(seen).toHaveLength(1);
	expect(seen[0]).toMatchObject({ contactId: 1111111 });
	expect(JSON.stringify(seen)).not.toMatch(/7165551212|Hook/);
});
