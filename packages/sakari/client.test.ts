import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { send } from './client';
import type { routes } from './endpoints/routes';
import { sakari } from './index';

type Id = keyof typeof routes;
const API = 'https://api.sakari.io';
const mock = jest.spyOn(globalThis, 'fetch');
let account = 0;
let options: string;
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
	// Every sign-in is new, so no test meets the token of another.
	options = JSON.stringify({
		key: 'fixture-secret',
		clientId: `client-${++account}`,
		accountId: 'acc5',
	});
});
afterAll(() => {
	mock.mockRestore();
});

const token = (access_token = 'one') =>
	Response.json({ access_token, token_type: 'Bearer' });
// The rows differ per list.
const page = (data: unknown[], hasNext = false) =>
	Response.json({ success: true, data, pagination: { hasNext } });
// The data differs per operation.
const ok = (data: unknown = {}) => Response.json({ success: true, data });
const reply = (...replies: Response[]) => {
	for (const one of replies) mock.mockResolvedValueOnce(one);
};
const calls = () =>
	mock.mock.calls.map(([url, init]) => ({
		method: init?.method,
		url: String(url).replace(`${API}/`, ''),
		auth: new Headers(init?.headers).get('Authorization'),
		body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
	}));
// Only the failure is looked at, so any reply counts.
const caught = (promise: Promise<unknown>) =>
	promise.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);
const jwt = (exp: number) =>
	`a.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.c`;

describe('sign-in', () => {
	it('happens once for calls that arrive together', async () => {
		reply(token(), ok(), ok(), ok());
		const read = () => send(options, 'accounts.getBalance', {});
		await Promise.all([read(), read()]);
		await read();
		expect(calls()[0]).toEqual({
			method: 'POST',
			url: 'oauth2/token',
			auth: null,
			body: {
				grant_type: 'client_credentials',
				client_id: `client-${account}`,
				client_secret: 'fixture-secret',
			},
		});
		expect(calls().slice(1)).toEqual(
			Array(3).fill({
				method: 'GET',
				url: 'v1/accounts/acc5/balance',
				auth: 'Bearer one',
				body: undefined,
			}),
		);
	});

	it('happens again when a token ran out', async () => {
		const ended = jwt(Date.now() / 1000 + 10);
		reply(token(ended), ok(), token('two'), ok());
		await send(options, 'accounts.getBalance', {});
		await send(options, 'accounts.getBalance', {});
		expect(calls().map(({ auth }) => auth)).toEqual([
			null,
			`Bearer ${ended}`,
			null,
			'Bearer two',
		]);
	});

	it('keeps a token for ten minutes at most', async () => {
		const now = jest.spyOn(Date, 'now');
		const start = Date.now();
		reply(token(jwt(start / 1000 + 86_400)), ok(), token('two'), ok());
		await send(options, 'accounts.getBalance', {});
		now.mockReturnValue(start + 601_000);
		await send(options, 'accounts.getBalance', {});
		now.mockRestore();
		expect(calls()[3]?.auth).toBe('Bearer two');
	});

	it('is repeated once when a kept token is refused, also for a change', async () => {
		const no = () => new Response('Unauthorized', { status: 401 });
		reply(token(), ok());
		await send(options, 'accounts.getBalance', {});
		reply(no(), token('two'), ok());
		await send(options, 'contacts.delete', { contactId: '7' });
		expect(
			calls()
				.slice(2)
				.map(({ method, auth }) => [method, auth]),
		).toEqual([
			['DELETE', 'Bearer one'],
			['POST', null],
			['DELETE', 'Bearer two'],
		]);
		reply(no(), token('three'), no());
		expect(
			await caught(send(options, 'contacts.delete', { contactId: '7' })),
		).toMatchObject({ status: 401 });
		expect(mock).toHaveBeenCalledTimes(8);
	});

	it.each([
		[400, 401],
		[401, 401],
		[403, 401],
		[429, 429],
		[503, 503],
	])('reports %i as %i, and starts afresh next time', async (status, seen) => {
		reply(new Response('fixture-secret', { status }));
		const error = await caught(send(options, 'accounts.getBalance', {}));
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: seen, body: undefined });
		expect(error.message).not.toContain('fixture');
		reply(token(), ok({ balance: 5 }));
		expect(await send(options, 'accounts.getBalance', {})).toMatchObject({
			data: { balance: 5 },
		});
	});

	it('says when there is no answer or no token', async () => {
		expect((await caught(send(options, 'accounts.list', {}))).message).toBe(
			'Sakari sign-in: no answer from the server.',
		);
		reply(Response.json({ token: 'x' }));
		await expect(send(options, 'accounts.list', {})).rejects.toThrow(
			'held no token',
		);
	});
});

describe('account', () => {
	const open = () => JSON.stringify({ key: 's', clientId: `open-${account}` });

	it('is looked up when the credentials reach one', async () => {
		reply(token(), page([{ id: 'a1' }]), ok());
		await send(open(), 'contacts.delete', { contactId: '7' });
		expect(calls().map(({ method, url }) => [method, url])).toEqual([
			['POST', 'oauth2/token'],
			['GET', 'v1/accounts'],
			['DELETE', 'v1/accounts/a1/contacts/7'],
		]);
	});

	it.each([
		[page([{ id: 'a1' }, { id: 'a2' }]), 'several accounts'],
		[page([{ id: 'a1' }], true), 'several accounts'],
		[page([]), 'no account was found'],
	])('is never guessed', async (accounts, words) => {
		reply(token(), accounts);
		await expect(
			send(open(), 'contacts.delete', { contactId: '7' }),
		).rejects.toThrow(words);
		expect(mock).toHaveBeenCalledTimes(2);
	});

	it('given with a call comes first', async () => {
		reply(token(), ok());
		await send(options, 'accounts.getBalance', { accountId: 'b2' });
		expect(calls()[1]?.url).toBe('v1/accounts/b2/balance');
	});

	it('is shown without its API credentials and connected apps', async () => {
		const record = {
			id: 'a1',
			apiCredentials: { id: 'x', secret: 'hidden' },
			integrations: { shop: { token: 'hidden' } },
			options: { apiCredentials: { secret: 'hidden' }, autoLinkShorten: true },
		};
		for (const [id, data] of [
			['accounts.list', [record]],
			['accounts.get', record],
		] as const) {
			reply(...(id === 'accounts.list' ? [token()] : []), ok(data));
			const shown = JSON.stringify(await send(options, id, {}));
			expect(shown).not.toContain('hidden');
			expect(shown).toContain('"options":{"autoLinkShorten":true}');
		}
	});
});

it('confirms the values of automatic top-ups', async () => {
	const args = { amount: 50, below: 10 };
	reply(token(), ok({ amount: 50, below: 10 }));
	await send(options, 'accounts.setAutoTopup', args);
	for (const data of [
		{ amount: 500, below: 10 },
		{ amount: 50, below: 100 },
		{ amount: 50, below: null },
		{},
	]) {
		reply(ok(data));
		await expect(send(options, 'accounts.setAutoTopup', args)).rejects.toThrow(
			'did not confirm these values',
		);
	}
});

describe('webhooks', () => {
	const url = 'https://example.org/hook?token=private';
	it('show only the server of an address', async () => {
		reply(token(), ok([{ id: '1', destination: url }]));
		expect(await send(options, 'webhooks.list', {})).toMatchObject({
			data: [{ id: '1', destination: 'https://example.org/[set]' }],
		});
	});

	it('stop by id, with the address as it was saved', async () => {
		reply(
			token(),
			ok([{ id: '1', destination: url }]),
			new Response(null, { status: 204 }),
		);
		await send(options, 'webhooks.unsubscribe', { webhookId: '1' });
		expect(calls()[2]).toMatchObject({
			method: 'DELETE',
			url: `v1/accounts/acc5/webhooks/${encodeURIComponent(url)}`,
		});
		reply(ok([{ id: '1', destination: url }]));
		await expect(
			send(options, 'webhooks.unsubscribe', { webhookId: '2' }),
		).rejects.toThrow('nothing was changed');
		expect(calls()).toHaveLength(4);
	});

	it('are found by id on a later page', async () => {
		const other = { id: '2', destination: 'https://example.org/other' };
		reply(
			token(),
			page([other, { ...other, id: '3' }], true),
			page([{ id: '1', destination: url }]),
			new Response(null, { status: 204 }),
		);
		await send(options, 'webhooks.unsubscribe', { webhookId: '1' });
		expect(
			calls()
				.map((call) => call.url)
				.slice(2),
		).toEqual([
			'v1/accounts/acc5/webhooks?offset=2',
			`v1/accounts/acc5/webhooks/${encodeURIComponent(url)}`,
		]);
	});

	it('take the whole address only', async () => {
		reply(token(), new Response(null, { status: 204 }));
		expect(await send(options, 'webhooks.unsubscribe', { url })).toBeNull();
		expect(calls()[1]).toMatchObject({
			method: 'DELETE',
			url: `v1/accounts/acc5/webhooks/${encodeURIComponent(url)}`,
		});
		for (const id of ['webhooks.subscribe', 'webhooks.unsubscribe'] as const)
			await expect(
				send(options, id, { url: 'https://example.org/hook?token=[set]' }),
			).rejects.toThrow('does not show');
		for (const login of [
			'https://user:pw@example.org/a',
			'https:user:pw@example.org/a',
		])
			await expect(
				send(options, 'webhooks.subscribe', { url: login }),
			).rejects.toThrow('without a user name and password');
		expect(mock).toHaveBeenCalledTimes(2);
	});
});

it('keeps values of a contact who is already there', async () => {
	const args = { mobile: { number: '+13125550123', country: 'US' } };
	reply(token());
	for (const [given, strategy] of [
		[{}, 'append'],
		[{ mergeStrategy: undefined }, 'append'],
		[{ mergeStrategy: 'core' }, 'core'],
	] as const) {
		reply(ok(), ok());
		await send(options, 'contacts.create', { ...args, ...given });
		await send(options, 'contacts.createInLists', { ...args, ...given });
		for (const { url } of calls().slice(-2))
			expect(url).toBe(`v1/accounts/acc5/contacts?mergeStrategy=${strategy}`);
	}
	reply(ok());
	await send(options, 'contacts.import', {
		body: { base64: 'YQ==', filename: 'a.csv' },
	});
	expect(calls().at(-1)?.url).toBe(
		'v1/accounts/acc5/contacts?mergeStrategy=append',
	);
});

describe('changes of a contact', () => {
	const contact = {
		id: 'c1',
		firstName: 'Chris',
		lastName: 'Thomson',
		email: 'chris@example.org',
		attributes: { color: 'blue', size: 4 },
		mobile: { number: '+13125550123', country: 'US' },
		lists: [{ id: 'l1', optIn: '2026-01-01T00:00:00Z' }],
		optIn: '2026-01-01T00:00:00Z',
		blocked: '2026-02-01T00:00:00Z',
	};
	const {
		id: _id,
		lists: _lists,
		optIn: _in,
		blocked: _blocked,
		...kept
	} = contact;

	it('send along what is not given and leave consent alone', async () => {
		const saved = { ...contact, firstName: 'Bob' };
		reply(token(), ok(contact), ok(saved), ok(saved));
		expect(
			await send(options, 'contacts.update', {
				contactId: 'c1',
				firstName: 'Bob',
				lastName: undefined,
				attributes: { color: 'red' },
			}),
		).toEqual({ success: true, data: saved });
		expect(calls().slice(1)).toMatchObject([
			{ method: 'GET', url: 'v1/accounts/acc5/contacts/c1' },
			{ method: 'PUT', url: 'v1/accounts/acc5/contacts/c1' },
			{ method: 'GET', url: 'v1/accounts/acc5/contacts/c1' },
		]);
		expect(calls()[2]?.body).toEqual({
			...kept,
			firstName: 'Bob',
			attributes: { color: 'red', size: 4 },
		});
		const mobile = { number: '+13125550199', country: 'US' };
		reply(ok(contact), ok(), ok({ ...contact, mobile }));
		await send(options, 'contacts.setMobileNumber', {
			contactId: 'c1',
			mobile,
		});
		expect(calls()[5]?.body).toEqual({ ...kept, mobile });
	});

	it.each(['mobile', 'lists', 'optIn', 'blocked'])(
		'say when Sakari cleared %s',
		async (name) => {
			reply(token(), ok(contact), ok(), ok({ ...contact, [name]: null }));
			await expect(
				send(options, 'contacts.update', { contactId: 'c1', firstName: 'Bob' }),
			).rejects.toThrow(`Sakari also changed ${name} of this record`);
		},
	);

	it('say when the contact cannot be read again', async () => {
		reply(token(), ok(contact), ok(), new Response(null, { status: 404 }));
		await expect(
			send(options, 'contacts.update', { contactId: 'c1', firstName: 'Bob' }),
		).rejects.toThrow('the change was accepted, but the record could not');
	});
});

describe('campaigns', () => {
	const campaign = {
		id: 'c1',
		name: 'Sale',
		template: 'Hi',
		trigger: { code: 'M', name: 'Manual' },
		filters: { tags: [{ tag: 'vip', visible: true }], contacts: ['a'] },
		phoneNumberFilter: { group: { id: 'g1' } },
		reporting: { when: 'NoReport' },
		lastJob: { id: 'j1' },
	};
	const args = { campaignId: 'c1', name: 'Spring', template: 'Hello' };

	it('are saved with the manual type', async () => {
		reply(token(), ok());
		const given = { name: 'a', template: 'b', filters: { tags: ['vip'] } };
		await send(options, 'campaigns.createManual', given);
		expect(calls()[1]?.body).toEqual({ ...given, trigger: { code: 'M' } });
	});

	it('keep their audience and settings', async () => {
		const saved = { ...campaign, name: 'Spring', template: 'Hello' };
		reply(token(), ok(campaign), ok(saved), ok(saved));
		await send(options, 'campaigns.update', args);
		expect(calls()[2]).toMatchObject({
			method: 'PUT',
			url: 'v1/accounts/acc5/campaigns/c1',
		});
		expect(calls()[2]?.body).toEqual({
			name: 'Spring',
			template: 'Hello',
			trigger: { code: 'M' },
			filters: { tags: ['vip'], contacts: ['a'] },
			phoneNumberFilter: { group: { id: 'g1' } },
			reporting: { when: 'NoReport' },
		});
		reply(ok(campaign), ok(), ok({ ...saved, filters: {} }));
		await expect(send(options, 'campaigns.update', args)).rejects.toThrow(
			'Sakari also changed filters',
		);
	});

	it('are left alone when that cannot be done', async () => {
		reply(token());
		for (const other of [
			{ trigger: { code: 'S' } },
			{ trigger: undefined },
			{ filters: { list: { id: 'l1' } } },
			{ filters: { q: 'chris' } },
			{ filters: { attributes: [{ attribute: 'a' }] } },
		]) {
			reply(ok({ ...campaign, ...other }));
			await expect(send(options, 'campaigns.update', args)).rejects.toThrow(
				'nothing was changed',
			);
		}
		expect(calls().some(({ method }) => method === 'PUT')).toBe(false);
	});
});

it('sends back only what can be written', async () => {
	reply(token(), ok(), ok(), ok());
	const delay = { days: 1, hours: 0, minutes: 0 };
	await send(options, 'dripCampaigns.update', {
		dripCampaignId: 'd1',
		name: 'a',
		trigger: {
			type: 'list',
			list: { id: 'l1', name: 'News', doubleOptIn: { enabled: true } },
			groups: [{ id: 'g1', numbers: [] }],
			delay,
		},
		messages: [
			{ id: 'm1', message: 'Hi', delay, media: null, stats: { entered: 4 } },
			{ id: 'm2', message: 'Yo', delay, media: [], stats: null },
		],
		description: null,
	});
	expect(calls()[1]?.body).toEqual({
		name: 'a',
		trigger: {
			type: 'list',
			list: { id: 'l1', name: 'News' },
			groups: [{ id: 'g1' }],
			delay,
		},
		messages: [
			{ id: 'm1', message: 'Hi', delay },
			{ id: 'm2', message: 'Yo', delay, media: [] },
		],
	});
	const steps = { nodes: [], edges: [] };
	const value = { name: 'visits', dataType: 'number' };
	const read = { ...value, created: { at: 'x' } };
	await send(options, 'workflows.updateVersion', {
		workflowId: 'w1',
		versionId: 'v1',
		...steps,
		properties: [read],
	});
	expect(calls()[2]?.body).toEqual({ ...steps, properties: [value] });
	await send(options, 'workflows.create', {
		name: 'a',
		definition: { ...steps, properties: [read] },
	});
	expect(calls()[3]?.body).toEqual({
		name: 'a',
		definition: { ...steps, properties: [value] },
	});
});

it('sends an import as CSV and keeps the rows that failed', async () => {
	const result = {
		contacts: [],
		errors: [{ firstName: 'Chris', error: { code: 'CONT-001' } }],
		submitted: 1,
		inserted: 0,
		updated: 0,
	};
	const app = createCorsair({
		plugins: [
			sakari({ ...JSON.parse(options), permissions: { mode: 'open' } }),
		],
	});
	reply(
		token(),
		Response.json({ success: true, data: result }, { status: 201 }),
	);
	const csv = 'mobile,country\n123,US';
	expect(
		await app.sakari.api.contacts.import({
			mergeStrategy: 'append',
			body: {
				base64: Buffer.from(csv).toString('base64'),
				filename: 'contacts.txt',
				contentType: 'text/plain',
			},
		}),
	).toEqual({ success: true, data: result });
	const [address, init] = mock.mock.calls[1]!;
	expect(String(address)).toBe(
		`${API}/v1/accounts/acc5/contacts?mergeStrategy=append`,
	);
	expect(new Headers(init?.headers).get('Content-Type')).toBe('text/csv');
	expect(Buffer.from(init?.body as Uint8Array).toString()).toBe(csv);
});

describe('records Sakari takes whole', () => {
	const meeting = {
		id: 'm1',
		name: 'Demo',
		start: '2027-01-15T10:00:00Z',
		end: '2027-01-15T10:30:00Z',
		calendar: { connection: { id: 'cal1' } },
		hosts: [{ id: 'u1' }],
		attendees: [{ id: 'c1' }],
		notes: null,
		conferencing: { provider: 'zoom', joinUrl: 'https://example.org/j' },
	};
	const event = {
		id: 'e1',
		slug: 'demo',
		name: 'Demo',
		durations: [30],
		enabled: true,
		calendar: { connection: { id: 'cal1' } },
		hosts: [{ id: 'u1' }],
		availability: { timezone: 'UTC', times: {} },
		notifications: { host: { sms: 10 } },
	};
	const { notes: _, ...kept } = meeting;
	const { id: _id, slug: _slug, ...page } = event;

	it.each<[Id, object, object, string, object]>([
		[
			'meetings.update',
			{ meetingId: 'm1', name: 'Tour', attendees: undefined },
			{ ...meeting, created: { at: 'x' } },
			'meetings/m1',
			{ ...kept, name: 'Tour' },
		],
		[
			'meetingEvents.update',
			{ meetingEventId: 'e1', durations: [15] },
			event,
			'meetingevents/e1',
			{ ...page, durations: [15] },
		],
	])(
		'are read before %s and sent along',
		async (id, args, record, path, body) => {
			reply(token(), ok(record), ok({ id: 'x' }));
			await send(options, id, { ...args });
			const url = `v1/accounts/acc5/${path}`;
			expect(calls().slice(1)).toMatchObject([
				{ method: 'GET', url },
				{ method: 'PUT', url },
			]);
			expect(calls()[2]?.body).toEqual(body);
		},
	);

	it('are left alone when they cannot be read', async () => {
		const args = { meetingId: 'm1', name: 'Tour' };
		reply(token(), new Response(null, { status: 404 }));
		expect(await caught(send(options, 'meetings.update', args))).toMatchObject({
			status: 404,
		});
		reply(Response.json({ success: true }));
		await expect(send(options, 'meetings.update', args)).rejects.toThrow(
			'nothing was changed',
		);
		expect(calls().map(({ method }) => method)).toEqual(['POST', 'GET', 'GET']);
	});
});

it('creates drip campaigns and event types switched off', async () => {
	reply(token(), ok(), ok());
	await send(options, 'dripCampaigns.create', { name: 'a' });
	await send(options, 'meetingEvents.create', { name: 'a' });
	expect(calls()[1]?.body).toEqual({ name: 'a', activate: false });
	expect(calls()[2]?.body).toEqual({ name: 'a', enabled: false });
});

it('explains the codes it knows and never repeats a description', async () => {
	reply(token());
	for (const [code, words] of [
		['CONT-010', '(403 CONT-010): this contact asked not to be texted'],
		['CONT-999', '(403 CONT-999): the credentials do not allow this'],
		['fixture-secret', '(403): the credentials do not allow this'],
	]) {
		reply(
			Response.json(
				{
					success: false,
					error: { code, description: 'private +13125550123' },
				},
				{ status: 403 },
			),
		);
		const { message } = await caught(
			send(options, 'messages.send', { template: 'a' }),
		);
		expect(message).toContain(words);
		expect(message).not.toMatch(/private|555/);
	}
	reply(Response.json({ success: false, error: { code: 'CONT-010' } }));
	expect(
		(await caught(send(options, 'messages.send', { template: 'a' }))).message,
	).toContain('the answer reports an error CONT-010');
});
