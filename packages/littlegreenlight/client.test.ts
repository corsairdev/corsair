import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import {
	littlegreenlightEndpointInputSchemas as inputs,
	littlegreenlight,
} from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const api = createCorsair({
	plugins: [
		littlegreenlight({ key: 'private-key', permissions: { mode: 'open' } }),
	],
}).littlegreenlight.api;
const sent = () => {
	const [address, init] = mock.mock.calls.at(-1)!;
	return {
		url: new URL(String(address)),
		body: init?.body ? JSON.parse(String(init.body)) : null,
	};
};
const page = {
	api_version: '1.0',
	items_count: 0,
	total_items: 0,
	limit: 5,
	offset: 0,
	items: [],
};
const takes = (id: keyof typeof inputs, value: object) =>
	inputs[id].safeParse(value).success;

test('joins the terms of a search the way the reference prints them', async () => {
	mock.mockImplementation(async () => Response.json(page));
	await api.constituents.search({
		keyword: '12221',
		updated_from: '2016-01-01',
		limit: 5,
	});
	expect(decodeURIComponent(sent().url.search)).toBe(
		'?limit=5&q[]=keyword=12221;updated_from=2016-01-01',
	);
	await api.constituents.search({
		name: 'brady',
		expand: ['relationships', 'email_addresses'],
		sort: 'name!',
	});
	expect([...sent().url.searchParams]).toEqual([
		['expand', 'relationships,email_addresses'],
		['sort', 'name!'],
		['q[]', 'name=brady'],
	]);
	await api.gifts.search({ gift_types: 'in|1,7', gift_amount: 'btw|100|1000' });
	expect(sent().url.searchParams.get('q[]')).toBe(
		'gift_types=in|1,7;gift_amount=btw|100|1000',
	);
});

test('a search looks for something, and a value cannot add a term', () => {
	for (const id of [
		'constituents.search',
		'gifts.search',
		'contactReports.search',
		'volunteerTimes.search',
		'lists.search',
	] as const) {
		expect(takes(id, {})).toBe(false);
		expect(takes(id, { limit: 5 })).toBe(false);
	}
	expect(takes('constituents.search', { name: 'brady;state=WA' })).toBe(false);
	expect(takes('constituents.search', { name: ' ' })).toBe(false);
	for (const [value, good] of [
		['gte|100', true],
		['btw|1|2.5', true],
		['btw|1', false],
		['100', false],
		['gt|x', false],
	] as const)
		expect(takes('gifts.search', { gift_amount: value })).toBe(good);
	for (const [value, good] of [
		['in|1', true],
		['ni|1,2', true],
		['bl', true],
		['1,2', false],
		['in|', false],
	] as const)
		expect(takes('gifts.search', { funds: value })).toBe(good);
	expect(takes('gifts.search', { gift_types: 'bl' })).toBe(false);
	expect(takes('gifts.search', { date_from: '2026-02-30' })).toBe(false);
});

test('an ordinary change of a constituent removes nothing', async () => {
	for (const kind of [
		'email_addresses',
		'phone_numbers',
		'street_addresses',
		'web_addresses',
		'relationships',
		'class_affiliations',
		'groups',
	]) {
		const flag = `remove_previous_${kind}`;
		expect(
			takes('constituents.update', { id: 1, first_name: 'Joe', [flag]: true }),
		).toBe(false);
		expect(takes('constituents.replaceDetails', { id: 1, [flag]: true })).toBe(
			true,
		);
		expect(takes('constituents.replaceDetails', { id: 1, [flag]: false })).toBe(
			false,
		);
	}
	const email_addresses = [{ address: 'joe@example.org' }];
	// Without the flag the list would only be added to, which is not what this operation says.
	expect(takes('constituents.replaceDetails', { id: 1, email_addresses })).toBe(
		false,
	);
	expect(
		takes('constituents.replaceDetails', {
			id: 1,
			remove_previous_groups: true,
			email_addresses,
		}),
	).toBe(false);
	expect(takes('constituents.update', { id: 1 })).toBe(false);
	expect(takes('constituents.update', { id: 1, email_addresses: [] })).toBe(
		false,
	);
	expect(endpointMeta['constituents.replaceDetails']).toMatchObject({
		riskLevel: 'destructive',
	});
	expect(endpointMeta['constituents.update']).toMatchObject({
		riskLevel: 'write',
	});
	// A mark such as "Do not email" is a keyword, so taking keywords off is no ordinary change either.
	const tags = {
		name: 'Communication tags',
		keywords: [{ name: 'Do not email' }],
	};
	expect(takes('constituents.update', { id: 1, categories: [tags] })).toBe(
		true,
	);
	expect(
		takes('constituents.update', {
			id: 1,
			categories: [{ ...tags, remove_previous_keywords: true }],
		}),
	).toBe(false);
	expect(endpointMeta['constituents.removeKeyword'].riskLevel).toBe(
		'destructive',
	);
	expect(endpointMeta['constituents.removeKeyword'].description).toContain(
		'Do not email',
	);
});

test('a gift goes to QuickBooks only when asked', async () => {
	mock.mockImplementation(async () =>
		Response.json({ api_version: '1.0', id: 1 }),
	);
	const gift = {
		constituent_id: 1,
		gift_type_name: 'Gift',
		received_amount: 100,
		received_date: '2026-12-01',
	};
	await api.gifts.create(gift);
	expect(sent().body.auto_sync_to_qbo).toBe(false);
	await api.gifts.create({ ...gift, auto_sync_to_qbo: true });
	expect(sent().body.auto_sync_to_qbo).toBe(true);
	await api.gifts.update({ id: 1, note: 'Thanks' });
	expect(sent().body).toEqual({ note: 'Thanks' });
	const { gift_type_name: _, ...untyped } = gift;
	expect(takes('gifts.create', untyped)).toBe(false);
	expect(takes('gifts.create', { ...untyped, gift_type_id: 1 })).toBe(true);
	expect(takes('gifts.create', { ...gift, gift_type_id: 1 })).toBe(false);
	expect(
		takes('gifts.update', { id: 1, fund_id: 3, fund_name: 'Library' }),
	).toBe(false);
	expect(takes('gifts.create', { ...gift, received_amount: 'much' })).toBe(
		false,
	);
});

test('a keyword goes out of use, or for good', async () => {
	mock.mockImplementation(async () =>
		Response.json({ api_version: '1.0', result: 'success' }),
	);
	await api.keywords.deactivate({ id: 12358 });
	expect(sent().url.search).toBe('');
	await api.keywords.delete({ id: 12358 });
	expect(sent().url.search).toBe('?permanent=1');
	expect(takes('keywords.deactivate', { id: 1, permanent: 1 })).toBe(false);
	expect(takes('keywords.delete', { id: 1, permanent: 0 })).toBe(false);
	for (const id of ['keywords.deactivate', 'keywords.delete'] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

test('a deletion is done only when the answer says so', async () => {
	for (const body of [{}, { result: 'failure' }, { api_version: '1.0' }]) {
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(api.gifts.delete({ id: 1 })).rejects.toThrow(
			'Check the outcome before retrying.',
		);
	}
});

test('a guest comes with someone, and others are constituents', () => {
	const add = (value: object) =>
		takes('invitations.create', { event_id: 1, ...value });
	expect(add({ constituent_id: '959480' })).toBe(true);
	expect(
		add({ parent_invitation_id: 1, is_a_guest: true, guest_first_name: 'Max' }),
	).toBe(true);
	expect(add({})).toBe(false);
	expect(add({ is_a_guest: true, guest_first_name: 'Max' })).toBe(false);
	expect(add({ constituent_id: 1, parent_invitation_id: 1 })).toBe(false);
	expect(add({ constituent_id: 1, rsvp: 5 })).toBe(false);
});

test('a person has a last name and an organization its own', () => {
	expect(takes('constituents.create', { last_name: 'Doe' })).toBe(true);
	expect(
		takes('constituents.create', { is_org: true, org_name: 'Doe Foundation' }),
	).toBe(true);
	expect(takes('constituents.create', { is_org: true, last_name: 'Doe' })).toBe(
		false,
	);
	expect(takes('constituents.create', { first_name: 'Joe' })).toBe(false);
});

test('says which fault it was without repeating the answer', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				api_version: '1.0',
				error: 'Parameter Error',
				description: 'Unknown query parameter: badterm',
			},
			{ status: 400 },
		),
	);
	await expect(api.giftTypes.list({})).rejects.toThrow(
		'(400 Parameter_Error): the request was not accepted. Check badterm.',
	);
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'Email joe@example.org', description: 'private' },
			{ status: 422 },
		),
	);
	const failed = api.notes.create({
		constituent_id: 1,
		text: 'x',
		original_date: '2026-12-01',
	});
	await expect(failed).rejects.toThrow('(422): a value was not accepted.');
	await expect(failed).rejects.not.toThrow(/private|joe/);
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: 'invalid_token',
				error_description: 'The access token provided is expired',
			},
			{ status: 401 },
		),
	);
	await expect(api.giftTypes.list({})).rejects.toMatchObject({ status: 401 });
});

test('a long search term is checked at once', () => {
	const long = 'x'.repeat(200_000);
	// CPU time, because the clock also counts the time other suites take.
	const before = process.cpuUsage();
	expect(takes('constituents.search', { name: long })).toBe(true);
	expect(takes('constituents.search', { name: `${long};` })).toBe(false);
	expect(takes('constituents.search', { name: ' '.repeat(200_000) })).toBe(
		false,
	);
	const { user, system } = process.cpuUsage(before);
	expect(user + system).toBeLessThan(1_000_000);
});

test('a value of a custom field goes by its id or its name', async () => {
	mock.mockImplementation(async () =>
		Response.json({ api_version: '1.0', id: 1 }),
	);
	const custom_fields = [{ id: 1056, values: [{ id: 12252 }, { name: 'v1' }] }];
	await api.gifts.update({ id: 1, custom_fields });
	expect(sent().body).toEqual({ custom_fields });
	for (const value of [{}, { id: 1, name: 'v1' }, { name: '' }])
		expect(
			takes('gifts.update', {
				id: 1,
				custom_fields: [{ id: 1056, values: [value] }],
			}),
		).toBe(false);
});

test('an id and a name for the same thing are never sent together, in lists neither', () => {
	const id = 1;
	for (const [operation, both] of [
		[
			'emailAddresses.create',
			{
				constituent_id: id,
				address: 'joe@example.org',
				email_address_type_id: 1,
				email_type_name: 'Work',
			},
		],
		[
			'phoneNumbers.create',
			{
				constituent_id: id,
				number: '555 0100',
				phone_number_type_id: 1,
				phone_type_name: 'Work',
			},
		],
		[
			'relationships.create',
			{
				constituent_id: id,
				related_constituent_id: 2,
				relationship_type_id: 1,
				name: 'Employer',
			},
		],
		[
			'constituents.update',
			{
				id,
				email_addresses: [
					{
						address: 'joe@example.org',
						email_address_type_id: 1,
						email_type_name: 'Work',
					},
				],
			},
		],
		[
			'constituents.update',
			{ id, groups: [{ group_id: 1, group_name: 'Board' }] },
		],
		[
			'constituents.update',
			{
				id,
				categories: [{ name: 'Tags', keywords: [{ id: 1, name: 'Donor' }] }],
			},
		],
		[
			'gifts.update',
			{
				id,
				custom_fields: [{ id: 1, name: 'Source', values: [{ name: 'Web' }] }],
			},
		],
	] as const)
		expect([operation, takes(operation, both)]).toEqual([operation, false]);
	expect(
		takes('constituents.update', {
			id,
			email_addresses: [
				{ address: 'joe@example.org', email_type_name: 'Work' },
			],
		}),
	).toBe(true);
	expect(takes('constituents.update', { id, groups: [{ group_id: 1 }] })).toBe(
		true,
	);
});

test('what expand adds to a search has its own types', async () => {
	const donor = {
		id: 1,
		email_addresses: [{ id: 2, address: 'joe@example.org' }],
		groups: [{ id: 3, group_name: 'Board' }],
	};
	mock.mockImplementation(async () =>
		Response.json({ ...page, items: [donor] }),
	);
	const { items } = await api.constituents.search({
		name: 'joe',
		expand: ['email_addresses', 'groups'],
	});
	// These lines compile only when the fields are typed.
	const address = items[0]?.email_addresses?.[0]?.address;
	const group = items[0]?.groups?.[0]?.group_name;
	expect([address, group]).toEqual(['joe@example.org', 'Board']);
	mock.mockImplementation(async () =>
		Response.json({
			...page,
			items: [
				{
					id: 5,
					last_name: 'Doe',
					phone_numbers: [{ id: 6, number: '555 0100' }],
				},
			],
		}),
	);
	const gifts = await api.gifts.search({
		gift_types: 'in|1',
		expand: ['last_name', 'phone_numbers'],
	});
	expect([
		gifts.items[0]?.last_name,
		gifts.items[0]?.phone_numbers?.[0]?.number,
	]).toEqual(['Doe', '555 0100']);
});
