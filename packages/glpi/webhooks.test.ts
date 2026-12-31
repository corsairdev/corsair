import { createHmac } from 'node:crypto';
import { glpi } from './index';
import { WANTED } from './subscribe';

const plugin = glpi();
const contract = plugin.webhookContract!;
const secret = 'a made up secret';
const now = () => String(Math.floor(Date.now() / 1000));
const delivery = (value: object, by = secret, time = now()) => {
	const rawBody = JSON.stringify(value);
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'content-type': 'application/json',
			'x-glpi-timestamp': time,
			'x-glpi-signature': createHmac('sha256', by)
				.update(rawBody + time)
				.digest('hex'),
		} as Record<string, string>,
	};
};
// What GLPI 12.0.3 sent.
const samples = {
	'tickets.created': {
		event: 'new',
		type: 'Ticket',
		id: 17,
		status: 1,
		entity: 0,
	},
	'tickets.updated': {
		event: 'update',
		type: 'Ticket',
		id: 17,
		status: 5,
		entity: 0,
	},
	'tickets.deleted': {
		event: 'delete',
		type: 'Ticket',
		id: 17,
		status: 5,
		entity: 0,
	},
	'changes.created': {
		event: 'new',
		type: 'Change',
		id: 6,
		status: 1,
		entity: 0,
	},
	'changes.updated': {
		event: 'update',
		type: 'Change',
		id: 6,
		status: 5,
		entity: 0,
	},
	'changes.deleted': {
		event: 'delete',
		type: 'Change',
		id: 6,
		status: 5,
		entity: 0,
	},
	'problems.created': {
		event: 'new',
		type: 'Problem',
		id: 5,
		status: 1,
		entity: 0,
	},
	'problems.updated': {
		event: 'update',
		type: 'Problem',
		id: 5,
		status: 5,
		entity: 0,
	},
	'problems.deleted': {
		event: 'delete',
		type: 'Problem',
		id: 5,
		status: 5,
		entity: 0,
	},
	'followups.created': {
		event: 'new',
		type: 'ITILFollowup',
		id: 19,
		private: false,
		parent: { type: 'Problem', id: 5 },
	},
	'followups.updated': {
		event: 'update',
		type: 'ITILFollowup',
		id: 19,
		private: false,
		parent: { type: 'Problem', id: 5 },
	},
	'solutions.created': {
		event: 'new',
		type: 'ITILSolution',
		id: 15,
		status: 3,
		parent: { type: 'Problem', id: 5 },
	},
	'solutions.updated': {
		event: 'update',
		type: 'ITILSolution',
		id: 15,
		status: 3,
		parent: { type: 'Problem', id: 5 },
	},
	'ticketTasks.created': {
		event: 'new',
		type: 'TicketTask',
		id: 7,
		state: 1,
		private: true,
		parent: { type: 'Ticket', id: 17 },
	},
	'ticketTasks.updated': {
		event: 'update',
		type: 'TicketTask',
		id: 7,
		state: 2,
		private: true,
		parent: { type: 'Ticket', id: 17 },
	},
	'approvals.created': {
		event: 'new',
		type: 'TicketValidation',
		id: 9,
		status: 2,
		parent: { type: 'Ticket', id: 17 },
	},
	'approvals.updated': {
		event: 'update',
		type: 'TicketValidation',
		id: 9,
		status: 4,
		parent: { type: 'Ticket', id: 17 },
	},
};
const sample = samples['ticketTasks.updated'];
const handle = (value: object, by = secret) =>
	plugin.webhooks!.ticketTasks.updated.handler(
		{ key: secret } as never,
		{ ...delivery(value, by), payload: value } as never,
	);

it.each(Object.entries(samples))('reads %s', async (name, value) => {
	const request = delivery(value);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
});

it('asks GLPI for each event it knows, once', () => {
	expect(
		WANTED.map(({ itemtype, event }) => `${itemtype}.${event}`).sort(),
	).toEqual(
		Object.values(samples)
			.map(({ type, event }) => `${type}.${event}`)
			.sort(),
	);
	expect(Object.keys(samples).sort()).toEqual(
		Object.keys(plugin.webhookSchemas!).sort(),
	);
});

it('hands over ids and states', async () => {
	const reply = await handle(sample);
	expect(reply).toEqual({
		success: true,
		data: {
			event: 'TicketTask.update',
			id: 7,
			state: 2,
			private: true,
			parent: { type: 'Ticket', id: 17 },
		},
	});
	const { payload } = plugin.webhookSchemas!['ticketTasks.updated']!;
	expect(payload!.safeParse(Object(reply).data).success).toBe(true);
});

it('refuses a changed body, another secret, an old delivery, and a missing or doubled header', async () => {
	const good = delivery(sample);
	const { headers } = good;
	const signature = headers['x-glpi-signature']!;
	for (const [request, by] of [
		[{ ...good, rawBody: `${good.rawBody} ` }, secret],
		[good, 'another'],
		[good, ''],
		[delivery(sample, secret, String(Number(now()) - 2 * 86_400)), secret],
		[delivery(sample, secret, ''), secret],
		[
			{
				...good,
				headers: { ...headers, 'x-glpi-timestamp': String(Number(now()) + 60) },
			},
			secret,
		],
		[{ ...good, headers: {} }, secret],
		[
			{ ...good, headers: { ...headers, 'X-GLPI-Signature': signature } },
			secret,
		],
		[
			{
				...good,
				headers: { ...headers, 'x-glpi-signature': `${signature}zz` },
			},
			secret,
		],
		[{ ...good, headers: { ...headers, 'x-glpi-signature': '' } }, secret],
	] as const)
		expect(await contract.verify(request, by)).toBe(false);
	await expect(handle(sample, 'another')).resolves.toMatchObject({
		success: false,
		statusCode: 401,
	});
});

it('leaves alone what is not one of its events', () => {
	for (const other of [
		{ ...sample, type: 'Computer' },
		{ ...sample, event: 'purge' },
		{ event: 'new', type: 'Ticket' },
		{ item: { id: 1 }, event: 'new' },
	])
		expect(contract.eventName(delivery(other))).toBeNull();
	const matches = (headers: object, body: object) =>
		plugin.pluginWebhookMatcher!({ headers, body } as never);
	const { headers } = delivery(sample);
	expect(matches(headers, sample)).toBe(true);
	expect(matches({}, sample)).toBe(false);
	expect(matches(headers, { hello: 'world' })).toBe(false);
});

describe('setting up the webhooks', () => {
	const ctx = {
		key: JSON.stringify({
			baseUrl: 'https://help.example.org',
			clientId: 'id',
			clientSecret: 'secret',
			username: 'hooks',
			key: 'fixture',
		}),
	};
	const target = 'https://hooks.example.org/ours?t=1';
	type Hook = { id: number; url: string; itemtype: string; event: string };
	let there: Hook[];
	// Each test checks the fields it needs.
	type Body = Record<string, unknown>;
	let calls: [method: string, path: string, body?: Body][];
	let status: number;
	beforeEach(() => {
		there = [];
		calls = [];
		status = 200;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const { pathname, searchParams } = new URL(String(url));
			if (pathname === '/api.php/token')
				return Response.json({ access_token: 'fixture', expires_in: 3600 });
			const path = pathname.replace('/api.php/v2.3/Setup/Webhook', '');
			calls.push([
				init!.method!,
				path,
				...((init?.body ? [JSON.parse(String(init.body))] : []) as [Body?]),
			]);
			if (status !== 200) return Response.json({}, { status });
			if (init?.method === 'GET') {
				const start = Number(searchParams.get('start'));
				return Response.json(there.slice(start, start + 1000));
			}
			if (init?.method === 'DELETE' && path === '/404')
				return Response.json({}, { status: 404 });
			return init?.method === 'DELETE'
				? new Response(null, { status: 204 })
				: Response.json({ id: 99 }, { status: 201 });
		});
	});
	afterEach(() => jest.restoreAllMocks());
	const subscribe = (address = target) =>
		contract.subscribe!(ctx, { target: address, secret, resource: '' });
	const ours = (): Hook[] =>
		WANTED.map(({ itemtype, event }, i) => ({
			id: i + 1,
			url: target,
			itemtype,
			event,
		}));
	const foreign: Hook = {
		id: 500,
		url: 'https://example.org/x',
		itemtype: 'Ticket',
		event: 'new',
	};

	it('adds one for each event', async () => {
		there = [foreign];
		await expect(subscribe()).resolves.toEqual({ vendorId: target });
		expect(calls.map(([method]) => method)).toEqual([
			'GET',
			...WANTED.map(() => 'POST'),
		]);
		expect(calls[1]![2]).toEqual({
			name: 'Corsair',
			itemtype: 'Ticket',
			event: 'new',
			url: target,
			secret,
			payload:
				'{"event":"{{ event }}","type":"Ticket","id":{{ item.id }},"status":{{ item.status.id|default(0) }},"entity":{{ item.entity.id|default(0) }}}',
			use_default_payload: false,
			is_active: true,
			is_recursive: true,
			http_method: 'POST',
			sent_try: 3,
			custom_headers: { 'Content-Type': 'application/json' },
			entity: 0,
		});
	});

	it('brings what is there in line, adds what is missing and removes what is double', async () => {
		there = [...ours().slice(1), { ...ours()[3]!, id: 77 }, foreign];
		await subscribe();
		const by = (method: string) => calls.filter(([one]) => one === method);
		expect(
			by('POST').map(([, , body]) => [body!.itemtype, body!.event]),
		).toEqual([['Ticket', 'new']]);
		expect(by('PATCH')).toHaveLength(WANTED.length - 1);
		expect(by('PATCH')[0]).toMatchObject([
			'PATCH',
			'/2',
			{ secret, is_active: true },
		]);
		expect(by('PATCH')[0]![2]).not.toHaveProperty('entity');
		expect(by('DELETE')).toEqual([['DELETE', '/77']]);
	});

	it('removes only its own, also from a later page', async () => {
		there = [...Array(1000).fill(foreign), ...ours().slice(0, 2)];
		await contract.unsubscribe!(ctx, { vendorId: target, resource: '' });
		expect(calls).toEqual([
			['GET', ''],
			['GET', ''],
			['DELETE', '/1'],
			['DELETE', '/2'],
		]);
	});

	it('is done with one that somebody else removed in between', async () => {
		there = [{ ...ours()[0]!, id: 404 }, ...ours().slice(1, 2)];
		await contract.unsubscribe!(ctx, { vendorId: target, resource: '' });
		expect(calls.at(-1)).toEqual(['DELETE', '/2']);
	});

	it('says when the account may not add webhooks', async () => {
		status = 403;
		await expect(subscribe()).rejects.toMatchObject({ code: 'needs_admin' });
	});

	it('refuses an address GLPI would read as a template', async () => {
		await expect(
			subscribe('https://hooks.example.org/{{ x }}'),
		).rejects.toThrow('Invalid webhook address');
		expect(calls).toEqual([]);
	});
});
