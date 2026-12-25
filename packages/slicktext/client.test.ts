import { send } from './client';
import type { routes } from './endpoints/routes';

type Id = keyof typeof routes;
const options = JSON.stringify({ key: 'fixture' });
// Each test checks its own body.
let calls: {
	url: string;
	method?: string;
	auth: string | null;
	body: unknown;
}[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			url: String(url).replace('https://dev.slicktext.com/v1/', ''),
			method: init?.method,
			auth: new Headers(init?.headers).get('Authorization'),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ campaign_id: 5, contact_id: 5 });
	});
});
afterEach(() => jest.restoreAllMocks());

const brand = { brand_id: 7 };
const sent = async (id: Id, args: object) => {
	calls = [];
	await send(options, id, { brand_id: 7, ...args });
	expect(calls).toHaveLength(1);
	return calls[0]!;
};

it('looks up the brand of the key when none is given', async () => {
	replies = [json(brand), json({ data: [] })];
	await send(options, 'contacts.list', { limit: 10 });
	expect(calls.map(({ url, method }) => [method, url])).toEqual([
		['GET', 'brands'],
		['GET', 'brands/7/contacts?limit=10'],
	]);
	expect(calls.every(({ auth }) => auth === 'Bearer fixture')).toBe(true);
	expect((await sent('contacts.list', {})).url).toBe('brands/7/contacts');
});

it('changes nothing when the brand cannot be found', async () => {
	replies = [json({ error: 'Unauthorized' }, 401)];
	await expect(
		send(options, 'contacts.delete', { id: '5' }),
	).rejects.toMatchObject({ status: 401 });
	replies = [json({})];
	await expect(send(options, 'contacts.delete', { id: '5' })).rejects.toThrow(
		'this key has no brand',
	);
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET']);
});

it.each<[Id, object, object]>([
	[
		'campaigns.createDraft',
		{ name: 'Sale' },
		{ name: 'Sale', status: 'draft' },
	],
	[
		'campaigns.createAndSend',
		{ name: 'Sale', contact_list_ids: ['21'], segment_ids: [25] },
		{
			name: 'Sale',
			status: 'send',
			audience: { contact_lists: [21], segments: [25] },
		},
	],
	[
		'campaigns.createAndSchedule',
		{ scheduled: '2027-01-15 10:00:00', segment_ids: ['25'] },
		{
			scheduled: '2027-01-15 10:00:00',
			status: 'scheduled',
			audience: { segments: [25] },
		},
	],
	// An edit leaves the status and the audience alone.
	['campaigns.update', { id: '5', body: 'Hi' }, { body: 'Hi' }],
	['campaigns.moveToDraft', { id: '5' }, { status: 'draft' }],
	[
		'contacts.create',
		{
			mobile_number: '+16155553338',
			custom_fields: { favorite_color: 'blue' },
		},
		{
			mobile_number: '+16155553338',
			favorite_color: 'blue',
			opt_in_status: 'not subscribed',
		},
	],
	[
		'contacts.createSubscribed',
		{ mobile_number: '+16155553338' },
		{ mobile_number: '+16155553338', opt_in_status: 'subscribed' },
	],
	[
		'contacts.createWithOptInText',
		{ mobile_number: '+16155553338' },
		{ mobile_number: '+16155553338', force_double_opt_in: true },
	],
	// An edit never touches the opt-in status.
	['contacts.update', { id: '5', city: '' }, { city: '' }],
	[
		'lists.removeContacts',
		{ contacts: [{ contact_id: '1111', lists: ['1000', 1001] }] },
		[{ contact_id: 1111, lists: [1000, 1001] }],
	],
	[
		'conversations.update',
		{ id: 'a1', _assigned_to_user_id: '3333', _inbox_tag_ids: ['4'] },
		{ _assigned_to_user_id: 3333, _inbox_tag_ids: [4] },
	],
	// An empty list takes off the last tag.
	[
		'conversations.update',
		{ id: 'a1', _inbox_tag_ids: [] },
		{ _inbox_tag_ids: [] },
	],
])('sends the body of %s', async (id, args, body) => {
	expect((await sent(id, args)).body).toEqual(body);
});

it('finds a contact by phone number for a change', async () => {
	const { url } = await sent('contacts.update', {
		id: '+16155553338',
		city: 'X',
	});
	expect(url).toBe('brands/7/contacts/%2B16155553338');
});

it.each([
	'opt_in_status',
	'force_double_opt_in',
	'Mobile_Number',
	'_brand_id',
	'contact_id',
	'brand_id',
	'id',
	'source',
	'',
	'a b',
	'__proto__x',
])('refuses %p among the own fields', async (name) => {
	for (const id of [
		'contacts.create',
		'contacts.update',
		'contacts.list',
	] as const)
		await expect(
			send(options, id, {
				id: '5',
				mobile_number: '+16155553338',
				custom_fields: { [name]: 'subscribed' },
			}),
		).rejects.toThrow('custom_fields only takes your own fields');
	expect(calls).toHaveLength(0);
});

it('takes own fields that hold the id of another system', async () => {
	const custom_fields = { customer_id: 'a1', order_id: 7 };
	const { body } = await sent('contacts.update', { id: '5', custom_fields });
	expect(body).toEqual(custom_fields);
});

it('filters the contacts only, not the brands', async () => {
	replies = [json(brand), json({ data: [] })];
	await send(options, 'contacts.list', {
		custom_fields: { favorite_color: 'blue' },
	});
	expect(calls.map(({ url }) => url)).toEqual([
		'brands',
		'brands/7/contacts?favorite_color=blue',
	]);
});

it.each<[Id, object, object]>([
	['campaigns.send', {}, { status: 'send' }],
	[
		'campaigns.schedule',
		{ scheduled: '2027-01-15 10:00:00' },
		{ scheduled: '2027-01-15 10:00:00', status: 'scheduled' },
	],
])('%s needs an audience', async (id, args, body) => {
	const run = () => send(options, id, { brand_id: 7, id: '5', ...args });
	for (const entry of [
		{ all_contacts: 0, _contact_list_id: 21, _segment_id: null },
		{ all_contacts: '0', _contact_list_id: null, _segment_id: 25 },
		{ all_contacts: 1, _contact_list_id: null, _segment_id: null },
	]) {
		calls = [];
		replies = [json({ campaign_id: 5, audience: [entry] })];
		await run();
		expect(calls).toMatchObject([
			{ method: 'GET', url: 'brands/7/campaigns/5' },
			{ method: 'PUT', url: 'brands/7/campaigns/5', body },
		]);
	}
	calls = [];
	for (const audience of [
		[],
		undefined,
		[{ all_contacts: 0, _contact_list_id: null, _segment_id: null }],
	]) {
		replies = [json({ campaign_id: 5, audience })];
		await expect(run()).rejects.toThrow('has no list or segment');
	}
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET', 'GET']);
});

it('filters on own fields', async () => {
	const { url } = await sent('contacts.list', {
		opt_in_status: 'not subscribed',
		custom_fields: { favorite_color: 'blue & green', member: true },
	});
	expect([...new URL(url, 'https://example.org').searchParams]).toEqual([
		['favorite_color', 'blue & green'],
		['member', 'true'],
		['opt_in_status', 'not subscribed'],
	]);
});

it('hands over one record, also when it comes in a list', async () => {
	const get = () => send(options, 'links.get', { brand_id: 7, id: '3333' });
	replies = [json({ data: [{ link_id: 3333 }] }), json({ link_id: 3333 })];
	await expect(get()).resolves.toEqual({ link_id: 3333 });
	await expect(get()).resolves.toEqual({ link_id: 3333 });
	replies = [json({ data: [] })];
	await expect(get()).rejects.toThrow('there is no such record');
});

it('gives a count as a number', async () => {
	for (const reply of [0, { count: 0 }]) {
		replies = [json(reply)];
		await expect(
			send(options, 'lists.countContacts', { brand_id: 7, id: '5' }),
		).resolves.toBe(0);
	}
});

it('tells what went wrong without repeating the answer', async () => {
	const call = () => send(options, 'contacts.get', { brand_id: 7, id: '5' });
	replies = [json({ error: 'No +16155553338 for fixture' }, 403)];
	await expect(call()).rejects.toThrow(
		/^SlickText contacts.get failed \(403\): this account does not have access to that\.$/,
	);
	// A refusal can come with a good status.
	replies = [json({ error: 'No +16155553338' })];
	await expect(call()).rejects.toThrow(/reports an error\.$/);
	replies = [new Response('<html>', { status: 200 })];
	await expect(
		send(options, 'campaigns.moveToDraft', { brand_id: 7, id: '5' }),
	).rejects.toThrow(
		'accepted campaigns.moveToDraft, but its reply could not be read',
	);
});
