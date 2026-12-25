import { createCorsair } from 'corsair/core';
import { routes } from './endpoints/routes';
import {
	swoogoEndpointInputSchemas as INPUTS,
	swoogoEndpointOutputSchemas as OUTPUTS,
} from './endpoints/types';
import { swoogo } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
	jest.useRealTimers();
});
let count = 0;
/** Another key each time, because the plugin keeps the token of a key. */
const connect = (consumerKey = `key-${++count}`) =>
	createCorsair({
		plugins: [
			swoogo({
				consumerKey,
				consumerSecret: 'fixture-secret',
				permissions: { mode: 'open' },
			}),
		],
	}).swoogo.api;
const token = (value = 'granted') =>
	mock.mockResolvedValueOnce(Response.json({ access_token: value }));
const answer = (body: object, init: ResponseInit = {}) =>
	mock.mockResolvedValueOnce(Response.json(body, init));
const last = () => {
	const [address, init] = mock.mock.calls.at(-1)!;
	return {
		url: new URL(String(address)),
		body: String(init?.body),
		headers: new Headers(init?.headers),
	};
};
const failure = (call: Promise<object | true | null>) =>
	call.then(
		() => new Error('no failure'),
		(error: Error & { status?: number }) => error,
	);

it('encodes both parts of the credentials, and signs in once for calls that arrive together', async () => {
	const api = connect('a+key:1');
	mock.mockImplementation(async (address) =>
		String(address).endsWith('/token')
			? Response.json({ access_token: 'granted' })
			: Response.json({ items: [] }),
	);
	await Promise.all([1, 2, 3].map(() => api.events.list({})));
	const signIns = mock.mock.calls.filter(([address]) =>
		String(address).endsWith('/token'),
	);
	expect(signIns).toHaveLength(1);
	expect(new Headers(signIns[0]![1]?.headers).get('Authorization')).toBe(
		`Basic ${Buffer.from('a%2Bkey%3A1:fixture-secret').toString('base64')}`,
	);
});

it('renews a token that Swoogo refuses, also for a change, and only once', async () => {
	const api = connect();
	token('old');
	answer({ name: 'Unauthorized', status: 401 }, { status: 401 });
	token('new');
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.tracks.delete({ track_id: 1 })).toBeNull();
	expect(last().headers.get('Authorization')).toBe('Bearer new');
	answer({}, { status: 401 });
	token();
	answer({}, { status: 401 });
	await expect(api.events.get({ event_id: 1 })).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(7);
});

it('says that the credentials were refused, without repeating them', async () => {
	answer({ message: 'fixture-secret' }, { status: 401 });
	const error = await failure(connect().events.list({}));
	expect(error).toMatchObject({ status: 401 });
	expect(error.message).toContain(
		'consumer key and consumer secret were not accepted',
	);
	expect(error.message).not.toContain('fixture-secret');
	expect(mock).toHaveBeenCalledTimes(1);
});

it('asks for all standard fields unless the caller names some', async () => {
	const api = connect();
	token();
	answer({ items: [] });
	await api.registrants.list({ event_id: 1 });
	const fields = last().url.searchParams.get('fields')!.split(',');
	expect(fields).toEqual(
		expect.arrayContaining([
			'email',
			'registration_status',
			'group_balance_due',
		]),
	);
	expect(fields).not.toContain('secure_id');
	answer({ items: [] });
	await api.registrants.list({
		event_id: 1,
		fields: 'id,c_12345',
		per_page: 5,
	});
	expect(Object.fromEntries(last().url.searchParams)).toEqual({
		event_id: '1',
		fields: 'id,c_12345',
		'per-page': '5',
	});
});

it('keeps the id in a choice of fields, and names what a contact field is', async () => {
	const api = connect();
	token();
	answer({
		id: 1,
		name: 'Symposium',
		custom_fields: { c_1002: [{ id: 123 }] },
	});
	expect(
		await api.sessions.get({ session_id: 1, fields: 'name,event_id' }),
	).toMatchObject({
		custom_fields: { c_1002: [{ id: 123 }] },
	});
	expect(last().url.searchParams.get('fields')).toBe('id,name,event_id');
	answer({ items: [] });
	await api.contactFields.list({});
	expect(last().url.searchParams.get('fields')!.split(',')).toEqual(
		expect.arrayContaining(['id', 'attribute', 'name', 'type']),
	);
});

it('does not take an odd reply for a finished change', async () => {
	const api = connect();
	token();
	for (const [change, reply] of [
		[
			() =>
				api.registrants.createPrefilledLink({
					event_id: 1,
					fields: { email: 'a@example.org' },
				}),
			{ id: [] },
		],
		[
			() => api.contacts.update({ contact_id: 1, first_name: 'Ada' }),
			{ status: 'rejected' },
		],
		[() => api.tracks.delete({ track_id: 1 }), { deleted: false }],
	] as const) {
		answer(reply);
		await expect(change()).rejects.toThrow(
			'Check the outcome before retrying.',
		);
	}
});

it('sends custom fields next to the others, lists by place and yes as 1', async () => {
	const api = connect();
	token();
	answer({ id: 1 });
	await api.registrants.create({
		event_id: 1,
		email: 'sam@example.org',
		send_email: false,
		session_ids: [201, 202],
		custom_fields: { c_12345: 'Vegan' },
	});
	expect([...new URLSearchParams(last().body)].sort()).toEqual([
		['c_12345', 'Vegan'],
		['email', 'sam@example.org'],
		['event_id', '1'],
		['send_email', '0'],
		['session_ids[]', '201'],
		['session_ids[]', '202'],
	]);
	answer({ id: 1 });
	await api.webhookGroups.create({
		name: 'a',
		headers: [
			{ key: 'A', value: '1' },
			{ key: 'B', value: '2' },
		],
	});
	expect([...new URLSearchParams(last().body)]).toEqual([
		['name', 'a'],
		['headers[0][key]', 'A'],
		['headers[0][value]', '1'],
		['headers[1][key]', 'B'],
		['headers[1][value]', '2'],
	]);
});

it('checks a session without adding it', async () => {
	const api = connect();
	token();
	answer({ success: true });
	await api.registrants.checkSession({ registrant_id: 1, session_id: 2 });
	expect(last().url.search).toBe('?validate_only=1');
	answer({ success: true });
	await api.registrants.addSession({
		registrant_id: 1,
		session_id: 2,
		send_email: false,
	});
	expect(last().url.search).toBe('?send_email=0');
});

it('sends a yes or no in the address as 1 or 0', async () => {
	const api = connect();
	token();
	answer({ success: true });
	await api.registrants.addSession({
		registrant_id: 1,
		session_id: 2,
		send_email: true,
		override_capacity_errors: false,
	});
	expect(Object.fromEntries(last().url.searchParams)).toEqual({
		send_email: '1',
		override_capacity_errors: '0',
	});
});

it('takes a payment that is saved as failed for saved', async () => {
	const api = connect();
	token();
	const saved = { id: 9, registrant_id: 1, status: 'failed', amount: 166 };
	answer(saved);
	expect(
		await api.transactions.create({
			event_id: 1,
			registrant_id: 1,
			type: 'wire_transfer_payment',
			status: 'failed',
			amount: 166,
		}),
	).toEqual(saved);
});

it('reads a refusal in the form Swoogo gives it, whatever the status', async () => {
	const api = connect();
	token();
	const refusal = { name: 'Error', message: 'private', code: 0, status: 422 };
	for (const change of [
		() =>
			api.registrants.sendEmail({
				registrant_id: 1,
				email_type: 'registration_created',
			}),
		() =>
			api.registrants.create({
				event_id: 1,
				email: 'a@example.org',
				send_email: false,
			}),
		() => api.tracks.delete({ track_id: 1 }),
	]) {
		answer(refusal);
		const error = await failure(change());
		expect(error.message).toContain('the answer reports an error');
		expect(error.message).not.toContain('private');
	}
});

it('names the parts a copy leaves out, and the event of a scan', async () => {
	const api = connect();
	token();
	answer({ id: 2 });
	await api.events.clone({
		event_id: 1,
		clone_options: { automation: false, emails: false },
	});
	expect([...new URLSearchParams(last().body)].sort()).toEqual([
		['clone_options[automation]', '0'],
		['clone_options[emails]', '0'],
	]);
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api.scans.delete({ registrant_id: 1, session_id: 2, event_id: 3 });
	expect(last().body).toBe('event_id=3');
});

it('asks for all fields of a speaker that the reference names', async () => {
	const api = connect();
	token();
	answer({ items: [] });
	await api.speakers.list({ event_id: 1 });
	expect(last().url.searchParams.get('fields')!.split(',')).toEqual(
		expect.arrayContaining(['id', 'first_name', 'company', 'email', 'bio']),
	);
});

it('reads yes and no as true, as 1 and in a changed session', async () => {
	const api = connect();
	const names = [
		'use_event_timezone',
		'prevent_session_conflicts',
		'locked_when_saved',
		'selected_by_default',
	];
	token();
	for (const value of [true, false, 1, 0]) {
		const session = {
			id: 5,
			name: 'Opening',
			...Object.fromEntries(names.map((name) => [name, value])),
		};
		answer(session);
		expect(await api.sessions.get({ session_id: 5 })).toEqual(session);
		answer({ items: [session] });
		expect(await api.sessions.list({ event_id: 1 })).toEqual({
			items: [session],
		});
		answer(session);
		expect(
			await api.sessions.update({ session_id: 5, name: 'Opening' }),
		).toEqual(session);
		answer({ id: 6, apply_to_all: value });
		expect(await api.discounts.get({ discount_id: 6 })).toEqual({
			id: 6,
			apply_to_all: value,
		});
	}
});

it('takes the related records of a session where expand puts them', async () => {
	const api = connect();
	token();
	const plain = { id: 5, name: 'Opening', track: null, location: 'Hall 1' };
	const expanded = {
		id: 5,
		name: 'Opening',
		track_id: 7,
		track: { id: 7, name: 'Design', event_id: 1 },
		location_id: 8,
		location: { id: 8, name: 'Hall 1', address: null },
		speakers: [{ id: 9, first_name: 'Ada' }],
	};
	for (const session of [plain, expanded]) {
		answer(session);
		expect(
			await api.sessions.get({
				session_id: 5,
				expand: 'track,location,speakers',
			}),
		).toEqual(session);
		expect(last().url.searchParams.get('expand')).toBe(
			'track,location,speakers',
		);
		answer({ items: [session] });
		expect(
			await api.sessions.list({
				event_id: 1,
				expand: 'track,location,speakers',
			}),
		).toEqual({ items: [session] });
	}
	answer({ id: 5, track: { id: 7, name: ['Design'] } });
	await expect(api.sessions.get({ session_id: 5 })).rejects.toThrow(
		'sessions.get',
	);
});

it('declares every field a call asks for in its reply', () => {
	const asking = Object.entries(routes).filter(
		([, route]) => 'standard' in route,
	);
	expect(asking.length).toBeGreaterThan(60);
	for (const [id, route] of asking) {
		const { shape } = Object(OUTPUTS[id as keyof typeof OUTPUTS]);
		const record = shape.items ? shape.items.element.shape : shape;
		expect([
			id,
			String(Object(route).standard)
				.split(',')
				.filter((name) => !(name in record)),
		]).toEqual([id, []]);
	}
});

it('gives registrants with their fields, and choices as a word or a record', async () => {
	const api = connect();
	token();
	const person = {
		id: 7,
		email: 'sam@example.org',
		registration_status: 'confirmed',
		payment_status: { id: '1', value: 'Paid' },
		session_ids: [1, 2],
		c_12: ['Vegan'],
	};
	answer({ items: [person], _meta: { totalCount: 1 } });
	const { items } = await api.registrants.list({ event_id: 1 });
	expect(items).toEqual([person]);
	const email: string | number | null | undefined = items[0]?.email;
	expect(email).toBe('sam@example.org');
});

it('keeps the asterisks of a search in its description', () => {
	for (const list of [
		INPUTS['registrants.list'],
		INPUTS['contacts.list'],
		INPUTS['scans.list'],
	])
		expect(list.shape.search.description).toContain(
			'`last_name=*beginswith*Sm`',
		);
});

it('hides codes that open a registration, and what webhooks send along', async () => {
	const api = connect();
	token();
	answer({
		id: 1,
		ext_token: 'private',
		secure_id: 'private',
		bio: 'ext_token: kept',
	});
	expect(await api.registrants.get({ registrant_id: 1 })).toEqual({
		id: 1,
		bio: 'ext_token: kept',
	});
	const hook = {
		id: 1,
		name: 'a',
		url: 'https://example.org/hook?key=private',
		headers: [{ key: 'X-Key', value: 'private' }],
	};
	answer(hook);
	expect(await api.webhooks.get({ webhook_id: 1 })).toEqual({
		...hook,
		url: 'https://example.org/[set]',
		headers: [{ key: 'X-Key', value: '[set]' }],
	});
	answer({ id: 2, name: 'b', webhooks: [hook] });
	expect(
		JSON.stringify(await api.webhookGroups.get({ webhook_group_id: 2 })),
	).not.toContain('private');
	for (const change of [
		{ url: 'https://example.org/[set]' },
		{ headers: [{ key: 'X-Key', value: '[set]' }] },
	])
		await expect(
			api.webhooks.update({
				webhook_id: 1,
				name: 'a',
				url: 'https://example.org/a',
				trigger_object: 'registrant',
				...change,
			}),
		).rejects.toThrow('stands for a value');
	expect(mock).toHaveBeenCalledTimes(4);
});

it('names the refused fields and waits as told', async () => {
	const api = connect();
	token();
	answer([{ field: 'email', message: 'ann@example.com is taken' }], {
		status: 422,
	});
	const error = await failure(
		api.contacts.create({ email: 'ann@example.com' }),
	);
	expect(error.message).toContain('Check email.');
	expect(error.message).not.toContain('ann@');
	answer({}, { status: 429, headers: { 'X-Rate-Limit-Reset': '120' } });
	expect(await failure(api.events.list({}))).toMatchObject({
		status: 429,
		retryAfter: 120_000,
	});
});

// The calls are wrong on purpose, so the typed inputs are left aside.
type Loose = Record<string, Record<string, (args: object) => Promise<object>>>;
it.each([
	['registrants.create', { event_id: 1, email: 'a@example.org' }],
	['registrants.addSession', { registrant_id: 1, session_id: 2 }],
	[
		'registrants.checkSession',
		{ registrant_id: 1, session_id: 2, send_email: true },
	],
	[
		'registrants.update',
		{ registrant_id: 1, registration_status: 'cancelled' },
	],
	['registrants.update', { registrant_id: 1, email: 'a@example.org' }],
	[
		'registrants.update',
		{ registrant_id: 1, custom_fields: { registration_status: 'cancelled' } },
	],
	['registrants.update', { registrant_id: 1 }],
	['registrants.update', { registrant_id: 1, custom_fields: { c_1: null } }],
	['registrants.setRegistration', { registrant_id: 1, session_ids: [] }],
	[
		'webhookGroups.update',
		{ webhook_group_id: 1, name: 'a', notification_emails: [] },
	],
	['events.update', { event_id: 1, start_date: '2027-06-01' }],
	['events.setDates', { event_id: 1, start_date: '2027-02-30' }],
	['sessions.update', { session_id: 1, capacity: 5 }],
	['sessions.setSchedule', { session_id: 1, start_time: '25:00:00' }],
	[
		'transactions.create',
		{ event_id: 1, registrant_id: 1, type: 'check_payment' },
	],
	[
		'attendance.create',
		{ session_id: 1, registrant_id: 1, check_in_date: '2027-06-01T10:00:00Z' },
	],
	[
		'webhooks.create',
		{
			name: 'a',
			url: 'http://example.org',
			trigger_object: 'event',
			enabled: true,
		},
	],
	['discounts.clone', { discount_id: 1 }],
	[
		'discounts.create',
		{ event_id: 1, code: 'A', type: 'percentage', percentage_discount: 10 },
	],
	[
		'discounts.create',
		{ event_id: 1, code: 'A', type: 'percentage', apply_to_all: true },
	],
	[
		'discounts.create',
		{ event_id: 1, code: 'A', type: 'absolute', apply_to_all: true },
	],
	['events.clone', { event_id: 1, clone_options: { automations: false } }],
	[
		'events.clone',
		{ event_id: 1, clone_options: { sessions: false, session_surveys: true } },
	],
	[
		'registrants.setRegistration',
		{ registrant_id: 1, registration_status: 'canceled' },
	],
	[
		'registrants.create',
		{
			event_id: 1,
			email: 'a@example.org',
			send_email: false,
			registration_status: 'canceled',
		},
	],
	[
		'transactions.create',
		{ event_id: 1, registrant_id: 1, type: 'credit_card_payment', amount: 1 },
	],
	['scans.delete', { registrant_id: 1, session_id: 2 }],
	['contacts.forget', { contact_id: 1 }],
	['events.list', { per_page: 5000 }],
])('%s refuses %j', async (id, args) => {
	const [group, verb] = id.split('.');
	const api = connect() as unknown as Loose;
	await expect(api[group!]![verb!]!(args)).rejects.toThrow('Invalid Swoogo');
	expect(mock).not.toHaveBeenCalled();
});
