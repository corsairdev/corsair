import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { fitsAll } from './expressions';
import {
	piholeEndpointInputSchemas as inputs,
	piholeEndpointOutputSchemas as outputs,
} from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://pihole.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
type Call = { method?: string; url: string; body: Raw; sid: string | null };
let calls: Call[];
/** Replies by method and path. A list is used up one by one, and its last one stays. */
type Door = () => Response | Promise<Response>;
let door: Record<string, Door | Door[]>;
// Some replies are broken on purpose.
const json =
	(body: Raw, status = 200) =>
	() =>
		new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const offline = () => {
	throw new Error('offline');
};
const failure = async (call: Promise<Raw>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object = {}) => send(options, id, { ...args });
/** The calls without signing in and out, and without the look whether Pi-hole is back. */
const work = () =>
	calls.filter(({ url }) => url !== '/api/auth' && url !== '/api/dns/blocking');
const wrote = () =>
	work()
		.filter(({ method }) => method !== 'GET')
		.map(({ method, url, body }) => ({ method, url, body }));
const auth = () =>
	calls.filter(({ url }) => url === '/api/auth').map(({ method }) => method);

beforeEach(() => {
	calls = [];
	door = {
		'POST /auth': json({ session: { valid: true, sid: 'fixture-sid' } }),
		'DELETE /auth': done,
		'GET /dns/blocking': json({ blocking: 'enabled', timer: null }),
		'GET /groups': json({
			groups: [
				{ id: 0, name: 'Default', enabled: true, comment: 'All' },
				{ id: 3, name: 'TV/room', enabled: false, comment: 'Bedtime' },
				{ id: 4, name: 'Guests', enabled: true, comment: null },
			],
		}),
	};
	// Waiting for a restart takes no time here.
	const now = globalThis.setTimeout;
	jest
		.spyOn(globalThis, 'setTimeout')
		.mockImplementation((then: () => void) => now(then, 0));
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (address, init) => {
		const url = String(address).replace(ORIGIN, '');
		const text = init?.body;
		calls.push({
			method: init?.method,
			url,
			body: typeof text === 'string' ? JSON.parse(text) : undefined,
			sid: new Headers(init?.headers).get('X-FTL-SID'),
		});
		const name = `${init?.method} ${url.replace('/api', '').split('?')[0]}`;
		const reply = door[name] ?? offline;
		if (!Array.isArray(reply)) return reply();
		return (reply.length > 1 ? reply.shift()! : reply[0]!)();
	});
});
afterEach(() => jest.restoreAllMocks());

const RULE = {
	domain: 'ads.example.com',
	unicode: 'ads.example.com',
	type: 'deny',
	kind: 'exact',
	comment: 'Too many ads',
	groups: [0, 3],
	enabled: false,
	id: 5,
	date_added: 1798197653,
	date_modified: 1798197653,
};
const REGEX = {
	...RULE,
	domain: '^a/b\\d?#%.example$',
	unicode: '^a/b\\d?#%.example$',
	kind: 'regex',
	id: 6,
};
const LIST = {
	id: 4,
	address: 'https://sam:pw@example.org/hosts.txt?token=abc&list=1',
	type: 'block',
	comment: 'Mine',
	groups: [0],
	enabled: false,
	status: 4,
	date_updated: 0,
};

describe('server', () => {
	it.each([
		['pihole.example.org', ORIGIN],
		['https://pihole.example.org/admin/', ORIGIN],
		['https://pihole.example.org/admin/settings/api?x=1', ORIGIN],
		['https://example.org/dns/api', 'https://example.org/dns'],
		['http://127.0.0.1:8080/admin', 'http://127.0.0.1:8080'],
	])('reads %s', (given, wanted) => {
		expect(server(given)).toBe(wanted);
	});
	it.each([
		'http://pihole.example.org',
		'https://a:b@example.org',
		'ftp://example.org',
		'https://',
		'https:\\\\example.org',
	])('refuses %s', (given) => {
		expect(() => server(given)).toThrow('Invalid server URL');
	});
});

describe('sessions', () => {
	it('signs in, calls and signs out', async () => {
		await run('blocking.get');
		expect(calls).toEqual([
			{
				method: 'POST',
				url: '/api/auth',
				body: { password: 'fixture' },
				sid: null,
			},
			{
				method: 'GET',
				url: '/api/dns/blocking',
				body: undefined,
				sid: 'fixture-sid',
			},
			{
				method: 'DELETE',
				url: '/api/auth',
				body: undefined,
				sid: 'fixture-sid',
			},
		]);
	});
	it('shares one session between calls that run together, and ends it after the last', async () => {
		await Promise.all(Array.from({ length: 20 }, () => run('blocking.get')));
		expect(auth()).toEqual(['POST', 'DELETE']);
		expect(calls.at(-1)?.method).toBe('DELETE');
		await run('blocking.get');
		expect(auth()).toEqual(['POST', 'DELETE', 'POST', 'DELETE']);
	});
	it('does not share a session with another password or server', async () => {
		await Promise.all([
			run('blocking.get'),
			send(
				JSON.stringify({ baseUrl: ORIGIN, key: 'other' }),
				'blocking.get',
				{},
			),
		]);
		expect(auth().filter((method) => method === 'POST')).toHaveLength(2);
	});
	it('signs out after a failure too', async () => {
		door['GET /domains'] = json({ error: { key: 'database_error' } }, 500);
		await failure(run('domains.list'));
		expect(auth()).toEqual(['POST', 'DELETE']);
	});
	it('gives the answer when signing out fails', async () => {
		door['DELETE /auth'] = json({}, 401);
		expect(await run('blocking.get')).toEqual({
			blocking: 'enabled',
			timer: null,
		});
	});
	it('works without a session when Pi-hole has no password', async () => {
		door['POST /auth'] = json({ session: { valid: true, sid: null } });
		await run('blocking.get');
		expect(calls.map(({ sid }) => sid)).toEqual([null, null]);
	});
	it.each([
		[401, { session: { valid: false, sid: null } }, 'Check the app password'],
		[200, { session: { valid: false, sid: null } }, 'Check the app password'],
		[200, {}, 'Check the app password'],
		[
			400,
			{
				error: {
					key: 'bad_request',
					message: 'No 2FA token found in JSON payload',
					hint: null,
				},
			},
			'an app password',
		],
		[
			429,
			{ error: { key: 'api_seats_exceeded', message: 'API seats exceeded' } },
			'all sessions of this Pi-hole are in use',
		],
		[
			429,
			{
				error: {
					key: 'rate_limiting',
					message: 'Rate-limiting login attempts',
				},
			},
			'too many sign-ins',
		],
	])('says why signing in failed: %i %j', async (status, body, words) => {
		door['POST /auth'] = json(body, status);
		const error = await failure(run('blocking.get'));
		expect(error.message).toContain(words);
		expect(error.message).not.toContain('fixture');
		expect(calls).toHaveLength(1);
		// The failed session is not kept for the next call.
		door['POST /auth'] = json({ session: { valid: true, sid: 'x' } });
		await run('blocking.get');
	});
	it('waits while Pi-hole restarts, but sends a change only once', async () => {
		door['GET /groups'] = [offline, json({}, 502), json({ groups: [] })];
		expect(await run('groups.list')).toEqual({ groups: [] });
		door['POST /groups'] = offline;
		const error = await failure(run('groups.add', { names: ['Kids'] }));
		expect(error.message).toContain('Check the outcome before retrying');
		expect(wrote()).toHaveLength(1);
	});
	it('gives up on a server that stays away', async () => {
		door['GET /groups'] = offline;
		await failure(run('groups.list'));
		expect(work()).toHaveLength(3);
	});
	it('signs in only once, because a lost reply can have opened a session', async () => {
		door['POST /auth'] = offline;
		await failure(run('blocking.get'));
		expect(auth()).toEqual(['POST']);
	});
});

describe('blocking', () => {
	it.each([
		['blocking.disable', { seconds: 300 }, { blocking: false, timer: 300 }],
		['blocking.disable', { seconds: null }, { blocking: false, timer: null }],
		['blocking.enable', {}, { blocking: true, timer: null }],
	] as const)('%s %j', async (id, args, body) => {
		door['POST /dns/blocking'] = json({
			blocking: body.blocking ? 'enabled' : 'disabled',
			timer: body.timer,
			took: 1,
		});
		expect(await run(id, args)).toEqual({
			blocking: body.blocking ? 'enabled' : 'disabled',
			timer: body.timer,
		});
		expect(calls[1]?.body).toEqual(body);
	});
	it('needs to be told for how long', () => {
		expect(inputs['blocking.disable'].safeParse({}).success).toBe(false);
		expect(inputs['blocking.disable'].safeParse({ seconds: 0 }).success).toBe(
			false,
		);
	});
});

describe('changes to rules, lists, groups and clients', () => {
	beforeEach(() => {
		door['GET /domains'] = json({ domains: [RULE, REGEX] });
		door['GET /lists'] = json({ lists: [LIST] });
		door['GET /clients'] = json({
			clients: [
				{ id: 2, client: '192.168.9.0/24', comment: 'Tablet', groups: [3] },
			],
		});
	});
	it('keeps the comment and the switch of a rule, which Pi-hole would reset', async () => {
		door['PUT /domains/deny/exact/ads.example.com'] = json({
			domains: [{ ...RULE, groups: [3] }],
		});
		const reply = await run('domains.update', {
			type: 'deny',
			kind: 'exact',
			domain: 'ADS.example.com',
			groups: [3],
		});
		expect(wrote()).toEqual([
			{
				method: 'PUT',
				url: '/api/domains/deny/exact/ads.example.com',
				body: {
					type: 'deny',
					kind: 'exact',
					comment: 'Too many ads',
					enabled: false,
					groups: [3],
				},
			},
		]);
		expect(reply).toMatchObject({
			enabled: false,
			groups: [3],
			date_added: '2026-12-25T11:20:53.000Z',
		});
	});
	it('makes a second change of a rule wait for the first', async () => {
		door['PUT /domains/deny/exact/ads.example.com'] = json({ domains: [RULE] });
		const change = (more: object) =>
			run('domains.update', {
				type: 'deny',
				kind: 'exact',
				domain: 'ads.example.com',
				...more,
			});
		await Promise.all([change({ enabled: true }), change({ comment: 'New' })]);
		expect(work().map(({ method }) => method)).toEqual([
			'GET',
			'PUT',
			'GET',
			'PUT',
		]);
		expect(auth()).toEqual(['POST', 'DELETE']);
	});
	it('sends a regular expression as one part of the path', async () => {
		const path = `/domains/deny/regex/${encodeURIComponent(REGEX.domain)}`;
		door[`PUT ${path}`] = json({ domains: [REGEX] });
		await run('domains.update', {
			type: 'deny',
			kind: 'regex',
			domain: REGEX.domain,
			comment: null,
		});
		expect(wrote()).toEqual([
			{
				method: 'PUT',
				url: `/api${path}`,
				body: { type: 'deny', kind: 'regex', comment: null, enabled: false },
			},
		]);
	});
	it('moves a rule with its comment and switch', async () => {
		door['PUT /domains/allow/exact/ads.example.com'] = json({
			domains: [{ ...RULE, type: 'allow' }],
		});
		await run('domains.move', {
			type: 'deny',
			kind: 'exact',
			domain: 'ads.example.com',
			to: 'allow',
		});
		expect(wrote()).toEqual([
			{
				method: 'PUT',
				url: '/api/domains/allow/exact/ads.example.com',
				body: {
					type: 'deny',
					kind: 'exact',
					comment: 'Too many ads',
					enabled: false,
				},
			},
		]);
	});
	it('changes a list by its id, and hides the password in its address', async () => {
		const path = `/lists/${encodeURIComponent(LIST.address)}`;
		door[`PUT ${path}`] = json({ lists: [LIST] });
		const reply = await run('lists.update', { listId: 4, enabled: true });
		expect(wrote()).toEqual([
			{
				method: 'PUT',
				url: `/api${path}?type=block`,
				body: { comment: 'Mine', enabled: true },
			},
		]);
		expect(reply).toEqual({
			id: 4,
			type: 'block',
			comment: 'Mine',
			groups: [0],
			enabled: false,
			address: 'https://[hidden]@example.org/hosts.txt?token=[hidden]&list=1',
			status: 'unavailable, and there is no copy',
		});
	});
	it('hides a token whose name is written with escapes', async () => {
		door['GET /lists'] = json({
			lists: [
				{
					...LIST,
					address: 'https://example.org/a?%74oken=abc&%zz=1&s%69d=def&list=1',
				},
			],
		});
		expect(await run('lists.list')).toMatchObject({
			lists: [
				{
					address:
						'https://example.org/a?%74oken=[hidden]&%zz=1&s%69d=[hidden]&list=1',
				},
			],
		});
	});
	it('renames a group and leaves it off', async () => {
		door['PUT /groups/TV%2Froom'] = json({
			groups: [{ id: 3, name: 'TV', enabled: false }],
		});
		await run('groups.update', { name: 'TV/room', newName: 'TV' });
		expect(wrote()).toEqual([
			{
				method: 'PUT',
				url: '/api/groups/TV%2Froom',
				body: { name: 'TV', comment: 'Bedtime', enabled: false },
			},
		]);
	});
	it('changes a subnet', async () => {
		door['PUT /clients/192.168.9.0%2F24'] = json({
			clients: [
				{
					id: 2,
					client: '192.168.9.0/24',
					comment: 'Tablet',
					groups: [],
					date_added: 1798197653,
					date_modified: 1798197653,
				},
			],
		});
		await run('clients.update', { client: '192.168.9.0/24', groups: [] });
		expect(wrote()).toEqual([
			{
				method: 'PUT',
				url: '/api/clients/192.168.9.0%2F24',
				body: { comment: 'Tablet', groups: [] },
			},
		]);
	});
	it.each([
		[
			'domains.update',
			{
				type: 'allow',
				kind: 'exact',
				domain: 'ads.example.com',
				enabled: true,
			},
			'no such domain',
		],
		[
			'domains.move',
			{ type: 'deny', kind: 'exact', domain: 'other.example', to: 'allow' },
			'no such domain',
		],
		[
			'domains.delete',
			{ type: 'deny', kind: 'exact', domain: 'other.example' },
			'no such domain',
		],
		['lists.update', { listId: 9, enabled: true }, 'no such list'],
		['lists.delete', { listId: 9 }, 'no such list'],
		['groups.update', { name: 'Kids', enabled: true }, 'no such group'],
		['clients.update', { client: '10.0.0.1', groups: [0] }, 'no such client'],
		['groups.delete', { name: 'Default' }, 'Default is the group'],
		[
			'domains.update',
			{
				type: 'deny',
				kind: 'exact',
				domain: 'ads.example.com',
				groups: [0, 9],
			},
			'there is no group 9',
		],
		[
			'clients.update',
			{ client: '192.168.9.0/24', groups: [8] },
			'there is no group 8',
		],
		[
			'domains.add',
			{ type: 'deny', kind: 'exact', domains: ['x.example'], groups: [9] },
			'there is no group 9',
		],
		[
			'lists.add',
			{ type: 'block', addresses: ['https://example.org/a'], groups: [9] },
			'there is no group 9',
		],
		[
			'clients.add',
			{ clients: ['10.0.0.1'], groups: [9] },
			'there is no group 9',
		],
	] as const)('%s %j changes nothing', async (id, args, words) => {
		const error = await failure(run(id, args));
		expect(error.message).toContain(words);
		expect(error.message).toContain('Nothing was changed');
		expect(wrote()).toEqual([]);
	});
	it.each(['domains', 'lists', 'groups', 'clients'] as const)(
		'stops when the present %s cannot be read',
		async (kind) => {
			door[`GET /${kind}`] = json({});
			const args = {
				type: 'deny',
				kind: 'exact',
				domain: 'ads.example.com',
				listId: 4,
				name: 'TV/room',
				client: '10.0.0.1',
				enabled: true,
			};
			const error = await failure(run(`${kind}.update`, args));
			expect(error.message).toContain('could not be read');
			expect(wrote()).toEqual([]);
		},
	);
	it.each([
		[
			'domains',
			{ type: 'deny', kind: 'regex', domain: REGEX.domain },
			{ item: REGEX.domain, type: 'deny', kind: 'regex' },
		],
		['lists', { listId: 4 }, { item: LIST.address, type: 'block' }],
		['groups', { name: 'TV/room' }, { item: 'TV/room' }],
		['clients', { client: '192.168.9.0/24' }, { item: '192.168.9.0/24' }],
	] as const)('deletes exactly one of the %s', async (kind, args, item) => {
		door['GET /clients'] = json({
			clients: [
				{ id: 2, client: '192.168.9.0/24', groups: [0, 3] },
				{ id: 3, client: '10.0.0.7', groups: [] },
			],
		});
		door[`POST /${kind}:batchDelete`] = done;
		expect(await run(`${kind}.delete`, args)).toBeNull();
		expect(wrote()).toEqual([
			{ method: 'POST', url: `/api/${kind}:batchDelete`, body: [item] },
		]);
	});
	it('keeps a group while a client is in this one only', async () => {
		const remove = () => run('groups.delete', { name: 'TV/room' });
		const { message } = await failure(remove());
		expect(message).toContain('1 client would be in no group that is on');
		expect(message).toContain('with group 3');
		expect(message).not.toContain('192.168.9.0');
		expect(message).toContain('Nothing was changed');
		door['GET /clients'] = json({
			clients: Array.from({ length: 7 }, (_, n) => ({
				client: `10.0.0.${n}`,
				groups: [3],
			})),
		});
		expect((await failure(remove())).message).toContain('7 clients would be');
		door['GET /clients'] = json({});
		expect((await failure(remove())).message).toContain('could not be read');
		expect(wrote()).toEqual([]);
	});
	it('does not count a group that is off as another group', async () => {
		door['GET /clients'] = json({
			clients: [{ client: '10.0.0.7', groups: [3, 4] }],
		});
		door['POST /groups:batchDelete'] = done;
		expect(
			(await failure(run('groups.delete', { name: 'Guests' }))).message,
		).toContain('1 client would be in no group that is on');
		expect(wrote()).toEqual([]);
		await run('groups.delete', { name: 'TV/room' });
		expect(wrote()).toHaveLength(1);
	});
	it('looks again at the other groups before a second group goes', async () => {
		let groups = [
			{ id: 0, name: 'Default', enabled: true },
			{ id: 3, name: 'A', enabled: true },
			{ id: 4, name: 'B', enabled: true },
		];
		door['GET /groups'] = () => json({ groups })();
		door['GET /clients'] = () =>
			json({
				clients: [
					{
						client: '10.0.0.7',
						groups: [3, 4].filter((id) =>
							groups.some((group) => group.id === id),
						),
					},
				],
			})();
		door['POST /groups:batchDelete'] = () => {
			groups = groups.filter(({ name }) => name !== 'A');
			return done();
		};
		const [first, second] = await Promise.allSettled([
			run('groups.delete', { name: 'A' }),
			run('groups.delete', { name: 'B' }),
		]);
		expect([first?.status, second?.status]).toEqual(['fulfilled', 'rejected']);
	});
	it.each([
		[
			'domains.add',
			{ type: 'deny', kind: 'exact', domains: ['x.example'], groups: [3] },
			'POST /domains/deny/exact',
		],
		[
			'lists.add',
			{ type: 'block', addresses: ['https://example.org/a'], groups: [3] },
			'POST /lists',
		],
		[
			'domains.update',
			{ type: 'deny', kind: 'exact', domain: 'ads.example.com', groups: [3] },
			'PUT /domains/deny/exact/ads.example.com',
		],
	] as const)(
		'does not let a group go while %s uses it',
		async (id, args, name) => {
			let there = true;
			const kids = { id: 3, name: 'Kids', enabled: true };
			let slow = true;
			door['GET /groups'] = async () => {
				const reply = json({
					groups: [
						{ id: 0, name: 'Default', enabled: true },
						...(there ? [kids] : []),
					],
				})();
				// The answer to the first look is on its way for a while.
				if (slow) {
					slow = false;
					await new Promise((next) => setTimeout(next, 30));
				}
				return reply;
			};
			door['GET /clients'] = json({ clients: [] });
			door['POST /groups:batchDelete'] = () => {
				there = false;
				return done();
			};
			const seen: boolean[] = [];
			door[name] = () => {
				seen.push(there);
				return json({
					domains: [RULE],
					lists: [],
					processed: { success: [{ item: 'x' }], errors: [] },
				})();
			};
			const first = run(id, args);
			while (!work().some(({ url }) => url === '/api/groups'))
				await new Promise((next) => setImmediate(next));
			await Promise.all([first, run('groups.delete', { name: 'Kids' })]);
			expect(seen).toEqual([true]);
			calls = [];
			expect((await failure(run(id, args))).message).toContain(
				'there is no group 3',
			);
			expect(wrote()).toEqual([]);
		},
	);
	it('does not switch the group of everybody off', async () => {
		const { message } = await failure(
			run('groups.update', { name: 'Default', enabled: false }),
		);
		expect(message).toContain(
			'blocking.disable does that for a number of seconds. Nothing was changed',
		);
		expect(wrote()).toEqual([]);
		door['PUT /groups/Default'] = json({
			groups: [{ id: 0, name: 'Default', enabled: true }],
		});
		await run('groups.update', { name: 'Default', comment: 'x' });
		expect(wrote()).toHaveLength(1);
	});
	it('takes both spellings of a domain for one', async () => {
		const rule = {
			...RULE,
			domain: 'xn--bcher-kva.example',
			unicode: 'b\u00fccher.example',
		};
		door['GET /domains'] = json({ domains: [rule] });
		door['PUT /domains/deny/exact/xn--bcher-kva.example'] = json({
			domains: [rule],
		});
		await Promise.all(
			[rule.domain, rule.unicode].map((domain) =>
				run('domains.update', {
					type: 'deny',
					kind: 'exact',
					domain,
					enabled: true,
				}),
			),
		);
		expect(work().map(({ method }) => method)).toEqual([
			'GET',
			'PUT',
			'GET',
			'PUT',
		]);
	});
	it('refuses an expression that fits every name', async () => {
		const everything = { ...REGEX, domain: '.*', unicode: '.*' };
		door['GET /domains'] = json({ domains: [everything] });
		for (const [id, args, words] of [
			[
				'domains.add',
				{ type: 'allow', kind: 'regex', domains: ['^ads', '.*'] },
				'nothing would be blocked any more',
			],
			[
				'domains.add',
				{ type: 'deny', kind: 'regex', domains: ['.'] },
				'nobody could open anything',
			],
			[
				'domains.move',
				{ type: 'deny', kind: 'regex', domain: '.*', to: 'allow' },
				'nothing would be blocked any more',
			],
			[
				'domains.update',
				{ type: 'deny', kind: 'regex', domain: '.*', enabled: true },
				'nobody could open anything',
			],
		] as const)
			expect((await failure(run(id, args))).message).toContain(words);
		expect(wrote()).toEqual([]);
		const { message } = await failure(
			run('domains.add', {
				type: 'deny',
				kind: 'regex',
				domains: ['^ads', '.*|sam@example.org'],
			}),
		);
		expect(message).toContain('expression 2 of 2 fits every name');
		expect(message).not.toContain('sam');
		door['PUT /domains/deny/regex/.*'] = json({ domains: [everything] });
		await run('domains.update', {
			type: 'deny',
			kind: 'regex',
			domain: '.*',
			enabled: false,
		});
		expect(wrote()).toHaveLength(1);
	});
	it.each(['domains', 'lists', 'groups', 'clients'] as const)(
		'does not call %s added when the answer does not say so',
		async (kind) => {
			const args = {
				type: 'deny',
				kind: 'exact',
				domains: ['a.example'],
				addresses: ['https://example.org/a'],
				names: ['a'],
				clients: ['10.0.0.1'],
			};
			for (const body of [
				{},
				{ message: 'Not saved' },
				{ status: 'rejected' },
				['x'],
				{ processed: { success: [], errors: [] } },
			]) {
				door[
					kind === 'domains' ? 'POST /domains/deny/exact' : `POST /${kind}`
				] = json(body, 201);
				expect((await failure(run(`${kind}.add`, args))).message).toContain(
					'does not say what was added',
				);
			}
		},
	);
	it('names what was added and what was not', async () => {
		door['POST /domains/deny/exact'] = json(
			{
				domains: [RULE],
				processed: {
					success: [{ item: 'b.example' }],
					errors: [
						{
							item: 'a.example',
							error: 'UNIQUE constraint failed: domainlist.domain',
						},
						{ item: 'c.example', error: 'disk I/O error' },
					],
				},
			},
			201,
		);
		expect(
			await run('domains.add', {
				type: 'deny',
				kind: 'exact',
				domains: ['a.example', 'b.example', 'c.example'],
				comment: 'x',
				groups: [0],
			}),
		).toEqual({
			added: ['b.example'],
			failed: [
				{ item: 'a.example', reason: 'it is there already' },
				{ item: 'c.example', reason: 'Pi-hole did not take it' },
			],
		});
		expect(wrote()[0]?.body).toEqual({
			domain: ['a.example', 'b.example', 'c.example'],
			comment: 'x',
			groups: [0],
		});
	});
	it('adds lists, groups and clients', async () => {
		const processed = { success: [{ item: 'x' }], errors: [] };
		door['POST /lists'] =
			door['POST /groups'] =
			door['POST /clients'] =
				json({ processed }, 201);
		await run('lists.add', {
			type: 'allow',
			addresses: ['https://example.org/a.txt'],
		});
		await run('groups.add', { names: ['Kids'], enabled: false });
		await run('clients.add', { clients: ['192.168.1.0/24'], groups: [3] });
		expect(wrote()).toEqual([
			{
				method: 'POST',
				url: '/api/lists?type=allow',
				body: { address: ['https://example.org/a.txt'] },
			},
			{
				method: 'POST',
				url: '/api/groups',
				body: { name: ['Kids'], enabled: false },
			},
			{
				method: 'POST',
				url: '/api/clients',
				body: { client: ['192.168.1.0/24'], groups: [3] },
			},
		]);
	});
	it('filters and pages the rules', async () => {
		expect(await run('domains.list', { kind: 'regex' })).toMatchObject({
			total: 1,
			domains: [{ id: 6 }],
		});
		expect(
			await run('domains.list', { contains: 'MANY', limit: 1, offset: 1 }),
		).toMatchObject({ total: 2, domains: [{ id: 6 }] });
		expect(await run('domains.list', { type: 'allow' })).toEqual({
			total: 0,
			domains: [],
		});
		expect(work()[0]?.url).toBe('/api/domains');
		expect(await run('lists.list', { type: 'allow' })).toEqual({ lists: [] });
	});
});

describe('settings', () => {
	const dns = {
		upstreams: ['8.8.8.8', '9.9.9.9#53'],
		hosts: [],
		blocking: { mode: 'NX' },
	};
	beforeEach(() => {
		// Away for a moment, as after a real change.
		const up = json({ blocking: 'enabled', timer: null });
		door['GET /dns/blocking'] = [up, json({}, 502), up];
		door['GET /config/dns'] = json({ config: { dns } });
		door['GET /config/dhcp'] = json({
			config: {
				dhcp: {
					active: false,
					start: '192.168.1.100',
					end: '',
					router: '192.168.1.1',
					hosts: [],
				},
			},
		});
		door['PATCH /config'] = json({
			config: {
				dns,
				dhcp: { active: true },
				misc: { privacylevel: 2, nice: 1 },
			},
		});
	});
	it('puts each setting in its place', async () => {
		expect(
			await run('dns.updateSettings', {
				dnssec: true,
				blockingMode: 'NX',
				rateLimitCount: 5,
				rateLimitInterval: 0,
				cacheSize: 1,
				mozillaCanary: false,
				iCloudPrivateRelay: true,
			}),
		).toEqual(dns);
		expect(wrote()).toEqual([
			{
				method: 'PATCH',
				url: '/api/config',
				body: {
					config: {
						dns: {
							dnssec: true,
							blocking: { mode: 'NX' },
							rateLimit: { count: 5, interval: 0 },
							cache: { size: 1 },
							specialDomains: {
								mozillaCanary: false,
								iCloudPrivateRelay: true,
							},
						},
					},
				},
			},
		]);
	});
	it('returns when Pi-hole is back', async () => {
		const up = json({ blocking: 'enabled', timer: null });
		door['GET /dns/blocking'] = [up, up, offline, offline, offline, up];
		await run('settings.setPrivacyLevel', { level: 2 });
		expect((door['GET /dns/blocking'] as Raw[]).length).toBe(1);
		expect(wrote()[0]?.body).toEqual({ config: { misc: { privacylevel: 2 } } });
		expect(auth()).toEqual(['POST', 'DELETE']);
	});
	it.each([
		['dns.restart', {}, 'POST /action/restartdns'],
		['settings.setPrivacyLevel', { level: 2 }, 'PATCH /config'],
		[
			'dns.addUpstream',
			{ upstream: '9.9.9.9' },
			'PUT /config/dns/upstreams/9.9.9.9',
		],
		[
			'dns.removeUpstream',
			{ entry: '8.8.8.8' },
			'DELETE /config/dns/upstreams/8.8.8.8',
		],
	] as const)(
		'says that %s was accepted when Pi-hole stays away',
		async (id, args, name) => {
			door[name] ??= json({ status: 'success' });
			for (const away of [offline, json({}, 502)]) {
				calls = [];
				door['GET /dns/blocking'] = [
					json({ blocking: 'enabled', timer: null }),
					away,
				];
				const { message } = await failure(run(id, args));
				expect(message).toContain(
					'accepted this and restarted, but has not answered since. Do not send it again',
				);
				expect(wrote()).toHaveLength(1);
			}
		},
	);
	it('says that an entry was accepted when the settings cannot be read after it', async () => {
		door['PUT /config/dns/upstreams/9.9.9.9'] = done;
		door['GET /config/dns'] = json({}, 403);
		const error = await failure(
			run('dns.addUpstream', { upstream: '9.9.9.9' }),
		);
		expect(error).toMatchObject({ name: 'ApiError', status: 403 });
		expect(error.message).toContain(
			'Pi-hole accepted this, but its settings could not be read after that. Check settings.get before retrying',
		);
		expect(wrote()).toHaveLength(1);
	});
	it('looks at the upstreams again before each removal', async () => {
		let upstreams = ['8.8.8.8', '9.9.9.9'];
		door['GET /config/dns'] = () => json({ config: { dns: { upstreams } } })();
		for (const one of upstreams)
			door[`DELETE /config/dns/upstreams/${one}`] = () => {
				upstreams = upstreams.filter((other) => other !== one);
				return done();
			};
		const [first, second] = await Promise.allSettled([
			run('dns.removeUpstream', { entry: '8.8.8.8' }),
			run('dns.removeUpstream', { entry: '9.9.9.9' }),
		]);
		expect([first?.status, second?.status]).toEqual(['fulfilled', 'rejected']);
		expect(upstreams).toEqual(['9.9.9.9']);
	});
	it('changes one setting after the other, because each restarts Pi-hole', async () => {
		const up = json({ blocking: 'enabled', timer: null });
		door['GET /dns/blocking'] = [up, offline, up];
		await Promise.all([
			run('dns.updateSettings', { dnssec: true }),
			run('settings.setPrivacyLevel', { level: 2 }),
		]);
		const order = calls.map(({ method, url }) => `${method} ${url}`);
		const second = order.lastIndexOf('PATCH /api/config');
		expect(
			order.slice(order.indexOf('PATCH /api/config') + 1, second),
		).toContain('GET /api/dns/blocking');
		expect(second).toBeGreaterThan(1);
	});
	it('does not restart Pi-hole while blocking is paused', async () => {
		const up = json({ blocking: 'enabled', timer: null });
		const changes = [
			['dns.restart', {}],
			['dns.updateSettings', { dnssec: true }],
			['settings.setPrivacyLevel', { level: 1 }],
			['dhcp.updateSettings', { leaseTime: '24h' }],
			['dhcp.addStaticLease', { mac: '00:20:e0:3b:13:af', hostname: 'laptop' }],
			['dhcp.removeStaticLease', { entry: '00:20:e0:3b:13:af,laptop' }],
			['dns.addRecord', { ip: '192.168.1.5', hostname: 'nas' }],
			['dns.removeRecord', { entry: '192.168.1.5 nas' }],
			['dns.addCname', { alias: 'a.example', target: 'b.example' }],
			['dns.removeCname', { entry: 'a.example,b.example' }],
			['dns.addUpstream', { upstream: '9.9.9.9' }],
			['dns.removeUpstream', { entry: '9.9.9.9#53' }],
		] as const;
		for (const [id, args] of changes) {
			door['GET /dns/blocking'] = json({ blocking: 'disabled', timer: 199.2 });
			expect((await failure(run(id, args))).message).toContain(
				'blocking is disabled for 200 more seconds',
			);
			door['GET /dns/blocking'] = json({});
			expect((await failure(run(id, args))).message).toContain(
				'could not be read',
			);
		}
		expect(wrote()).toEqual([]);
		// Nor does a pause begin while Pi-hole restarts.
		door['GET /dns/blocking'] = [up, up, offline, up];
		door['POST /dns/blocking'] = json({ blocking: 'disabled', timer: 60 });
		await Promise.all([
			run('dns.updateSettings', { dnssec: true }),
			run('blocking.disable', { seconds: 60 }),
		]);
		const order = calls.map(({ method, url }) => `${method} ${url}`);
		expect(order.indexOf('POST /api/dns/blocking')).toBeGreaterThan(
			order.lastIndexOf('GET /api/dns/blocking'),
		);
	});
	it('switches DHCP on only with a whole range', async () => {
		const error = await failure(run('dhcp.updateSettings', { active: true }));
		expect(error.message).toContain(
			'start, end and router have to be set. Nothing was changed',
		);
		expect(wrote()).toEqual([]);
		await run('dhcp.updateSettings', { active: true, end: '192.168.1.200' });
		expect(wrote()[0]?.body).toEqual({
			config: { dhcp: { active: true, end: '192.168.1.200' } },
		});
	});
	it.each([
		[
			'dns.addRecord',
			{ ip: '192.168.1.5', hostname: 'nas.home.example' },
			'dns/hosts/192.168.1.5%20nas.home.example',
		],
		[
			'dns.addCname',
			{ alias: 'a.example', target: 'b.example' },
			'dns/cnameRecords/a.example%2Cb.example',
		],
		[
			'dns.addCname',
			{ alias: 'a.example', target: 'b.example', ttl: 0 },
			'dns/cnameRecords/a.example%2Cb.example%2C0',
		],
		[
			'dns.addUpstream',
			{ upstream: '127.0.0.1#5335' },
			'dns/upstreams/127.0.0.1%235335',
		],
		[
			'dhcp.addStaticLease',
			{ mac: '00:20:e0:3b:13:af', hostname: 'laptop' },
			'dhcp/hosts/00%3A20%3Ae0%3A3b%3A13%3Aaf%2Claptop',
		],
		[
			'dhcp.addStaticLease',
			{
				mac: '00:20:e0:3b:13:af',
				ip: '192.168.1.50',
				hostname: 'laptop',
				leaseTime: '24h',
			},
			'dhcp/hosts/00%3A20%3Ae0%3A3b%3A13%3Aaf%2C192.168.1.50%2Claptop%2C24h',
		],
	] as const)('%s %j', async (id, args, path) => {
		door[`PUT /config/${path}`] = json({ took: 1 }, 201);
		const [section = '', name = '', entry = ''] = path
			.split('/')
			.map(decodeURIComponent);
		const after = { ...dns, [name]: ['private', entry] };
		door[`GET /config/${section}`] = json({ config: { [section]: after } });
		const reply = await run(id, args);
		expect(wrote()).toEqual([
			{ method: 'PUT', url: `/api/config/${path}`, body: undefined },
		]);
		expect(reply).toHaveProperty('hosts');
	});
	it.each([
		[
			'dns.removeRecord',
			'192.168.1.5 nas.home.example',
			'dns/hosts/192.168.1.5%20nas.home.example',
		],
		[
			'dns.removeCname',
			'a.example,b.example',
			'dns/cnameRecords/a.example%2Cb.example',
		],
		['dns.removeUpstream', '9.9.9.9#53', 'dns/upstreams/9.9.9.9%2353'],
		[
			'dhcp.removeStaticLease',
			'00:20:e0:3b:13:af,laptop',
			'dhcp/hosts/00%3A20%3Ae0%3A3b%3A13%3Aaf%2Claptop',
		],
	] as const)('%s', async (id, entry, path) => {
		door[`DELETE /config/${path}`] = done;
		expect(await run(id, { entry })).toBeNull();
		expect(wrote()).toEqual([
			{ method: 'DELETE', url: `/api/config/${path}`, body: undefined },
		]);
	});
	it('does not call an entry added that the settings do not show', async () => {
		door['PUT /config/dns/hosts/192.168.1.5%20nas'] = json({
			message: 'Not saved',
		});
		const add = () =>
			run('dns.addRecord', { ip: '192.168.1.5', hostname: 'nas' });
		expect((await failure(add())).message).toContain(
			'its settings do not show it',
		);
		door['GET /config/dns'] = json({ config: { dns: null } });
		expect((await failure(add())).message).toContain('before retrying');
	});
	it('sets the privacy level', async () => {
		expect(await run('settings.setPrivacyLevel', { level: 2 })).toMatchObject({
			privacylevel: 2,
		});
		expect(wrote()).toEqual([
			{
				method: 'PATCH',
				url: '/api/config',
				body: { config: { misc: { privacylevel: 2 } } },
			},
		]);
	});
	it('restarts the DNS server', async () => {
		door['POST /action/restartdns'] = json({ status: 'success', took: 0.1 });
		expect(await run('dns.restart')).toBeNull();
		expect(wrote()).toEqual([
			{ method: 'POST', url: '/api/action/restartdns', body: undefined },
		]);
	});
	it('keeps the last upstream', async () => {
		door['GET /config/dns'] = json({
			config: { dns: { upstreams: ['8.8.8.8'] } },
		});
		expect(
			(await failure(run('dns.removeUpstream', { entry: '8.8.8.8' }))).message,
		).toContain('only upstream');
		door['GET /config/dns'] = json({ config: {} });
		expect(
			(await failure(run('dns.removeUpstream', { entry: '8.8.8.8' }))).message,
		).toContain('could not be read');
		expect(wrote()).toEqual([]);
	});
	it.each(['.', '..'])('does not leave the path with %s', async (entry) => {
		const error = await failure(run('dns.removeRecord', { entry }));
		expect(error.message).toBe('Invalid entry');
		expect(wrote()).toEqual([]);
	});
	it('leaves the password hashes out', async () => {
		door['GET /config/webserver'] = json({
			config: {
				webserver: {
					port: '80',
					api: {
						pwhash: '$BALLOON',
						app_pwhash: '$BALLOON',
						password: '********',
						totp_secret: '********',
						app_sudo: true,
					},
				},
			},
		});
		expect(await run('settings.get', { section: 'webserver' })).toEqual({
			port: '80',
			api: { app_sudo: true },
		});
	});
	it.each([
		[
			403,
			{
				key: 'forbidden',
				message: 'Unable to change configuration',
				hint: 'The current app session is not allowed to modify Pi-hole config settings (webserver.api.app_sudo is false)',
			},
			'switch on webserver.api.app_sudo',
		],
		[
			403,
			{
				key: 'forbidden',
				message: 'x',
				hint: 'Check setting webserver.api.allow_destructive',
			},
			'does not allow it',
		],
		[
			400,
			{
				key: 'bad_request',
				message:
					'Config items set via environment variables cannot be changed via the API',
				hint: 'dns.dnssec',
			},
			'environment variable',
		],
		[
			400,
			{ key: 'bad_request', message: 'Item already present', hint: 'private' },
			'it is there already',
		],
		[
			400,
			{ key: 'bad_request', message: 'secret words', hint: 'private' },
			'the request was not accepted',
		],
	])('says why a change failed: %i %j', async (status, error, words) => {
		door['PATCH /config'] = json({ error }, status);
		const { message } = await failure(
			run('dns.updateSettings', { dnssec: true }),
		);
		expect(message).toContain(words);
		expect(message).not.toMatch(/private|secret words/);
	});
});

// Replies of a real Pi-hole, for the last day and for a period, and what comes back.
const STATISTICS: Record<string, [reply: object, result: object][]> = {
	'stats.summary': [
		[
			{
				queries: {
					total: 17,
					blocked: 4,
					percent_blocked: 23.529411,
					unique_domains: 22,
					forwarded: 7,
					cached: 6,
					frequency: 0,
					types: {
						A: 15,
						AAAA: 0,
						ANY: 0,
						SRV: 0,
						SOA: 0,
						PTR: 2,
						TXT: 0,
						NAPTR: 0,
						MX: 0,
						DS: 0,
						RRSIG: 0,
						DNSKEY: 0,
						NS: 0,
						SVCB: 0,
						HTTPS: 0,
						OTHER: 0,
					},
					status: {
						UNKNOWN: 0,
						GRAVITY: 4,
						FORWARDED: 7,
						CACHE: 6,
						REGEX: 0,
						DENYLIST: 0,
						EXTERNAL_BLOCKED_IP: 0,
						EXTERNAL_BLOCKED_NULL: 0,
						EXTERNAL_BLOCKED_NXRA: 0,
						GRAVITY_CNAME: 0,
						REGEX_CNAME: 0,
						DENYLIST_CNAME: 0,
						RETRIED: 0,
						RETRIED_DNSSEC: 0,
						IN_PROGRESS: 0,
						DBBUSY: 0,
						SPECIAL_DOMAIN: 0,
						CACHE_STALE: 0,
						EXTERNAL_BLOCKED_EDE15: 0,
					},
					replies: {
						UNKNOWN: 0,
						NODATA: 0,
						NXDOMAIN: 3,
						CNAME: 0,
						IP: 12,
						DOMAIN: 2,
						RRNAME: 0,
						SERVFAIL: 0,
						REFUSED: 0,
						NOTIMP: 0,
						OTHER: 0,
						DNSSEC: 0,
						NONE: 0,
						BLOB: 0,
					},
				},
				clients: { active: 1, total: 1 },
				gravity: { domains_being_blocked: 91977, last_update: 1798225804 },
				took: 4.9e-5,
			},
			{
				queries: {
					total: 17,
					blocked: 4,
					percent_blocked: 23.529411,
					unique_domains: 22,
					forwarded: 7,
					cached: 6,
					frequency: 0,
					types: { A: 15, PTR: 2 },
					status: { GRAVITY: 4, FORWARDED: 7, CACHE: 6 },
					replies: { NXDOMAIN: 3, IP: 12, DOMAIN: 2 },
				},
				clients: { active: 1, total: 1 },
				gravity: {
					domains_being_blocked: 91977,
					last_update: '2026-12-25T19:10:04.000Z',
				},
			},
		],
		[
			{
				sum_queries: 17,
				sum_blocked: 4,
				percent_blocked: 23.529411,
				total_clients: 2,
				took: 0.000827,
			},
			{
				sum_queries: 17,
				sum_blocked: 4,
				percent_blocked: 23.529411,
				total_clients: 2,
			},
		],
	],
	'stats.topDomains': [
		[
			{
				domains: [
					{ domain: 'doubleclick.net', count: 2 },
					{ domain: 'ads.google.com', count: 1 },
					{ domain: 'adservice.google.com', count: 1 },
				],
				total_queries: 17,
				blocked_queries: 4,
				took: 7.8e-5,
			},
			{
				domains: [
					{ domain: 'doubleclick.net', count: 2 },
					{ domain: 'ads.google.com', count: 1 },
					{ domain: 'adservice.google.com', count: 1 },
				],
				total_queries: 17,
				blocked_queries: 4,
			},
		],
		[
			{
				domains: [
					{ domain: 'doubleclick.net', count: 2 },
					{ domain: 'ads.google.com', count: 1 },
					{ domain: 'adservice.google.com', count: 1 },
				],
				total_queries: 17,
				blocked_queries: 4,
				took: 0.001055,
			},
			{
				domains: [
					{ domain: 'doubleclick.net', count: 2 },
					{ domain: 'ads.google.com', count: 1 },
					{ domain: 'adservice.google.com', count: 1 },
				],
				total_queries: 17,
				blocked_queries: 4,
			},
		],
	],
	'stats.topClients': [
		[
			{
				clients: [{ name: 'localhost', ip: '127.0.0.1', count: 17 }],
				total_queries: 17,
				blocked_queries: 4,
				took: 4.9e-5,
			},
			{
				clients: [{ name: 'localhost', ip: '127.0.0.1', count: 17 }],
				total_queries: 17,
				blocked_queries: 4,
			},
		],
		[
			{
				clients: [
					{ ip: '127.0.0.1', name: 'localhost', count: 12 },
					{ ip: '127.0.0.1', name: '', count: 1 },
				],
				total_queries: 17,
				blocked_queries: 4,
				took: 0.00105,
			},
			{
				clients: [
					{ ip: '127.0.0.1', name: 'localhost', count: 12 },
					{ ip: '127.0.0.1', count: 1 },
				],
				total_queries: 17,
				blocked_queries: 4,
			},
		],
	],
	'stats.upstreams': [
		[
			{
				upstreams: [
					{
						ip: 'blocklist',
						name: 'blocklist',
						port: -1,
						count: 4,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: 'cache',
						name: 'cache',
						port: -1,
						count: 6,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: '8.8.8.8',
						name: 'dns.google',
						port: 53,
						count: 7,
						statistics: { response: 0.022197, variance: 0.008817 },
					},
				],
				total_queries: 17,
				forwarded_queries: 7,
				took: 7.3e-5,
			},
			{
				upstreams: [
					{
						ip: 'blocklist',
						name: 'blocklist',
						port: -1,
						count: 4,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: 'cache',
						name: 'cache',
						port: -1,
						count: 6,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: '8.8.8.8',
						name: 'dns.google',
						port: 53,
						count: 7,
						statistics: { response: 0.022197, variance: 0.008817 },
					},
				],
				total_queries: 17,
				forwarded_queries: 7,
			},
		],
		[
			{
				upstreams: [
					{
						ip: '8.8.8.8',
						name: '',
						port: 53,
						count: 7,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: 'cache',
						name: 'cache',
						port: -1,
						count: 6,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: 'blocklist',
						name: 'blocklist',
						port: -1,
						count: 4,
						statistics: { response: 0, variance: 0 },
					},
				],
				forwarded_queries: 7,
				total_queries: 17,
				took: 0.000934,
			},
			{
				upstreams: [
					{
						ip: '8.8.8.8',
						port: 53,
						count: 7,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: 'cache',
						name: 'cache',
						port: -1,
						count: 6,
						statistics: { response: 0, variance: 0 },
					},
					{
						ip: 'blocklist',
						name: 'blocklist',
						port: -1,
						count: 4,
						statistics: { response: 0, variance: 0 },
					},
				],
				forwarded_queries: 7,
				total_queries: 17,
			},
		],
	],
	'stats.queryTypes': [
		[
			{
				types: {
					A: 15,
					AAAA: 0,
					ANY: 0,
					SRV: 0,
					SOA: 0,
					PTR: 2,
					TXT: 0,
					NAPTR: 0,
					MX: 0,
					DS: 0,
					RRSIG: 0,
					DNSKEY: 0,
					NS: 0,
					SVCB: 0,
					HTTPS: 0,
					OTHER: 0,
				},
				took: 3.5e-5,
			},
			{ types: { A: 15, PTR: 2 } },
		],
		[
			{
				types: {
					A: 15,
					AAAA: 0,
					ANY: 0,
					SRV: 0,
					SOA: 0,
					PTR: 2,
					TXT: 0,
					NAPTR: 0,
					MX: 0,
					DS: 0,
					RRSIG: 0,
					DNSKEY: 0,
					NS: 0,
					SVCB: 0,
					HTTPS: 0,
					OTHER: 0,
				},
				took: 0.000607,
			},
			{ types: { A: 15, PTR: 2 } },
		],
	],
	'history.get': [
		[
			{
				history: [
					{
						timestamp: 1798224900,
						total: 0,
						cached: 0,
						blocked: 0,
						forwarded: 0,
					},
					{
						timestamp: 1798225500,
						total: 0,
						cached: 0,
						blocked: 0,
						forwarded: 0,
					},
					{
						timestamp: 1798226100,
						total: 17,
						cached: 6,
						blocked: 4,
						forwarded: 7,
					},
				],
				took: 0.000199,
			},
			{
				history: [
					{
						timestamp: '2026-12-25T19:15:00.000Z',
						total: 17,
						cached: 6,
						blocked: 4,
						forwarded: 7,
					},
				],
			},
		],
		[
			{
				history: [
					{
						timestamp: 1798225800,
						total: 17,
						cached: 6,
						blocked: 4,
						forwarded: 7,
					},
				],
				took: 0.000633,
			},
			{
				history: [
					{
						timestamp: '2026-12-25T19:10:00.000Z',
						total: 17,
						cached: 6,
						blocked: 4,
						forwarded: 7,
					},
				],
			},
		],
	],
	'history.byClient': [
		[
			{
				history: [
					{ timestamp: 1798224900, data: { '127.0.0.1': 0, others: 0 } },
					{ timestamp: 1798225500, data: { '127.0.0.1': 0, others: 0 } },
					{ timestamp: 1798226100, data: { '127.0.0.1': 17, others: 0 } },
				],
				clients: { '127.0.0.1': { name: 'localhost', total: 17 } },
				took: 0.000147,
			},
			{
				history: [
					{ timestamp: '2026-12-25T19:15:00.000Z', data: { '127.0.0.1': 17 } },
				],
				clients: { '127.0.0.1': { name: 'localhost', total: 17 } },
			},
		],
		[
			{
				history: [{ timestamp: 1798225800, data: { '127.0.0.1': 17 } }],
				clients: { '127.0.0.1': { name: 'localhost', total: 17 } },
				took: 0.000867,
			},
			{
				history: [
					{ timestamp: '2026-12-25T19:10:00.000Z', data: { '127.0.0.1': 17 } },
				],
				clients: { '127.0.0.1': { name: 'localhost', total: 17 } },
			},
		],
	],
};

describe('statistics and logs', () => {
	const span = {
		from: '2027-01-01T00:00:00Z',
		until: '2027-01-08T00:00:00+01:00',
	};
	const seconds = 'from=1798761600&until=1799362800';
	it.each([
		[
			'stats.summary',
			{},
			'/api/stats/summary',
			`/api/stats/database/summary?${seconds}`,
		],
		[
			'stats.topDomains',
			{ blocked: true, count: 5 },
			'/api/stats/top_domains?blocked=true&count=5',
			`/api/stats/database/top_domains?blocked=true&count=5&${seconds}`,
		],
		[
			'stats.topClients',
			{ count: 5 },
			'/api/stats/top_clients?count=5',
			`/api/stats/database/top_clients?count=5&${seconds}`,
		],
		[
			'stats.upstreams',
			{},
			'/api/stats/upstreams',
			`/api/stats/database/upstreams?${seconds}`,
		],
		[
			'stats.queryTypes',
			{},
			'/api/stats/query_types',
			`/api/stats/database/query_types?${seconds}`,
		],
		['history.get', {}, '/api/history', `/api/history/database?${seconds}`],
		[
			'history.byClient',
			{ N: 3 },
			'/api/history/clients?N=3',
			`/api/history/database/clients?${seconds}`,
		],
	] as const)(
		'%s reads the last day or a period',
		async (id, args, day, period) => {
			const [last, during] = STATISTICS[id]!;
			door[`GET ${day.replace('/api', '').split('?')[0]}`] = json(last![0]);
			door[`GET ${period.replace('/api', '').split('?')[0]}`] = json(
				during![0],
			);
			const replies = [
				await run(id, args),
				await run(id, { ...args, ...span }),
			];
			expect(replies).toEqual([last![1], during![1]]);
			for (const reply of replies)
				expect(outputs[id].safeParse(reply).success).toBe(true);
			const sorted = (url: string) => [
				url.split('?')[0],
				...(url.split('?')[1]?.split('&') ?? []).sort(),
			];
			expect(work().map(({ url }) => sorted(url))).toEqual([
				sorted(day),
				sorted(period),
			]);
		},
	);
	it('leaves out what is zero', async () => {
		door['GET /stats/summary'] = json({
			queries: {
				total: 3,
				types: { A: 3, AAAA: 0 },
				status: { GRAVITY: 0 },
				replies: { IP: 3 },
			},
			gravity: { last_update: 0 },
			took: 1,
		});
		expect(await run('stats.summary')).toEqual({
			queries: { total: 3, types: { A: 3 }, status: {}, replies: { IP: 3 } },
			gravity: {},
		});
		door['GET /history/clients'] = json({
			clients: { a: { name: null, total: 2 } },
			history: [
				{ timestamp: 1798197600, data: { a: 0 } },
				{ timestamp: 1798198200, data: { a: 2, b: 0 } },
			],
		});
		expect(await run('history.byClient')).toEqual({
			clients: { a: { total: 2 } },
			history: [{ timestamp: '2026-12-25T11:30:00.000Z', data: { a: 2 } }],
		});
	});
	it('tells a moment from a duration in a query', async () => {
		door['GET /queries'] = json({
			queries: [
				{
					id: 1,
					time: 1798197713.027,
					reply: { type: 'IP', time: 0.011 },
					client: { ip: '192.168.1.20', name: null },
				},
			],
			cursor: 1,
			draw: 0,
		});
		expect(
			await run('queries.list', { from: span.from, domain: '*.example.com' }),
		).toEqual({
			cursor: 1,
			queries: [
				{
					id: 1,
					time: '2026-12-25T11:21:53.027Z',
					reply: { type: 'IP', time: 0.011 },
					client: { ip: '192.168.1.20' },
				},
			],
		});
		expect(work()[0]?.url).toBe(
			'/api/queries?from=1798761600&domain=*.example.com',
		);
	});
	it('says when a lease never ends', async () => {
		door['GET /dhcp/leases'] = json({
			leases: [{ ip: '192.168.1.77', name: 'tv', expires: 0 }],
		});
		expect(await run('dhcp.listLeases')).toEqual({
			leases: [{ ip: '192.168.1.77', name: 'tv', expires: 'never' }],
		});
	});
	it('hides session ids and passwords in a log', async () => {
		door['GET /logs/webserver'] = json({
			log: [
				{
					timestamp: 1798197713,
					message: 'GET /api/x?sid=abc123= from http://sam:pw@example.org/',
				},
			],
			nextID: 1,
		});
		const reply = JSON.stringify(await run('logs.read', { log: 'webserver' }));
		expect(reply).not.toMatch(/abc123|pw@/);
	});
});

describe('actions that answer with a status', () => {
	it.each([
		['network.forgetAll', 'POST /action/flush/network'],
		['logs.flush', 'POST /action/flush/logs'],
		['dns.restart', 'POST /action/restartdns'],
	] as const)('%s', async (id, name) => {
		door[name] = json({ status: 'success', took: 0.1 });
		const reply = await run(id);
		expect(reply).toBeNull();
		expect(outputs[id].safeParse(reply).success).toBe(true);
		for (const body of [{ status: 'rejected' }, {}, [], null]) {
			door[name] = json(body);
			expect((await failure(run(id))).message).toContain(
				'does not say that it is done',
			);
		}
	});
});

describe('gravity', () => {
	it('gives the last lines without the signs for a terminal', async () => {
		door['POST /action/gravity'] = () =>
			new Response(
				`${'  [i] Line\n'.repeat(80)}  [i] Status: Pending...\r\u001b[K  \u001b[32m[✓]\u001b[0m Done.\n`,
			);
		const reply = (await run('gravity.update')) as {
			lines: number;
			log: string[];
		};
		expect(reply.lines).toBe(82);
		expect(reply.log).toHaveLength(60);
		expect(reply.log.at(-1)).toBe('[✓] Done.');
	});
	it('is a failure when the text says so, though the status is good', async () => {
		door['POST /action/gravity'] = () =>
			new Response('[✗] Unable to build gravity tree\nGravity failed\n');
		expect((await failure(run('gravity.update'))).message).toContain(
			'keeps the old one',
		);
	});
	it.each(['Failed', '', '[i] Reading lists...', '{"message":"Not saved"}'])(
		'is not done when the text is %j',
		async (text) => {
			door['POST /action/gravity'] = () => new Response(text);
			await failure(run('gravity.update'));
		},
	);
	it('says when it is running already', async () => {
		door['POST /action/gravity'] = json(
			{ error: { key: 'gravity_running' } },
			409,
		);
		expect((await failure(run('gravity.update'))).message).toContain(
			'being read already',
		);
	});
});

describe('expressions', () => {
	it.each([
		// One alternative alone fits, at the top or in a group.
		'(^.*$|ads)',
		'(ads|^.*$)',
		'^((^.*$|ads)|x)$',
		'(^.*|ads)$',
		'^(ads|(x|.*))$',
		'^(ads|.*\\..*)$',
		'^(.*\\.).*$',
		'^.+\\..+$',
		'(\\d|\\D)',
		'^.+?$',
		'.*',
		'.',
		'.+',
		'^',
		'|',
		'.?',
		'$',
		'^$|.*',
		'^.*$',
		'(.*)',
		'(.*)*',
		'(?:.*)',
		'((.)*)',
		'[a-z]',
		'[a-z]+',
		'[a-z]*',
		'\\.',
		'[.]',
		'[^.]',
		'[^a]',
		'\\w',
		'\\D',
		'^[[:alnum:].-]+$',
		'^[a-z0-9.-]*$',
		'ads|',
		'ads|.*',
		'(ads|.*)',
		'(^|\\.)',
		'\\..+',
		'.\\w',
		'\\w$',
		'[a-z]{2,}',
		'[a-z]{2,}$',
		'(^.*$)',
		'.*\\..*',
		'^.*\\..*$',
		'^.{1,253}$',
		'.{1,12}',
		'^.',
		'a*',
		'(a*){1000000}',
		'.*;reply=NXDOMAIN',
		'.*;querytype=A',
		'.*;querytype=!AAAA',
	])('%s fits every name', (one) => {
		expect(fitsAll(one)).toBe(true);
	});
	it.each([
		// Two alternatives that leave a gap, and what Pi-hole reads in its own way.
		'^(a*|.{40,253})$',
		'^(.{1,3}|.{9,})$',
		'(^a*|ads)$',
		'x(^.*$|ads)',
		'(^.*$)+',
		'^a?$|',
		'.(.\\.)',
		'a+?',
		'\\Qa|.*|b\\E',
		'.{}',
		'.{3,1}',
		'ads',
		'^ads[ .]example$',
		'(\\.|^)example\\.com$',
		'\\.zip$',
		'^a/b\\d?#%.example$',
		'.*;querytype=HTTPS',
		'.*;querytype=!A',
		'^school\\.example$;invert',
		'((',
		'(((a+)+)+)+$',
		'^.{1,12}$',
		'^$',
		'^[a-z]+$',
		'[0-9]',
		'\\d+',
		'[a-y]',
		'^[a-z]',
		'(ads|track)\\.',
		'.*ads.*',
		'^.*\\.example$',
		'[a-z]{40}',
		'.{40}',
		'a\\.',
		'(?=a)',
		'(a*){1000000}Z',
		'[',
		')',
		'\\',
		'a{2,}',
		'[^a-z.]',
		'(^a|b$)c',
		'\\1',
		'(\\.|^)ads*\\.',
		'(^ads)',
		'(ads$)',
		'^\\.',
		'\\.$',
		'[a-z]{3}',
	])('%s does not, or it cannot be told', (one) => {
		expect(fitsAll(one)).toBe(false);
	});
	it('takes no longer for one that is hard to run', () => {
		// Its own time only: what other jobs use on a busy machine doesn't count.
		const before = process.cpuUsage();
		for (const one of [
			'(a*){1000000}Z',
			'(((a+)+)+)+$',
			`${'('.repeat(500)}a${')*'.repeat(500)}`,
			'('.repeat(1024),
			`${'a?'.repeat(500)}Z`,
			'[a-'.repeat(300),
		])
			fitsAll(one);
		for (const [one, times] of [
			['.', 10_000],
			['a|', 5000],
			['.*', 5000],
			['(^.*$|a.?)', 1000],
			['[[:a:]', 1600],
			['a{1,2}', 1600],
			['(', 10_000],
			['[:', 5000],
		] as const)
			fitsAll(one.repeat(times));
		fitsAll(`${'('.repeat(3300)}.*${')*'.repeat(3300)}`);
		expect(process.cpuUsage(before).user).toBeLessThan(1_000_000);
	});
});

describe('inputs', () => {
	const RULES = { type: 'deny', kind: 'exact' };
	it.each([
		['domains.add', { ...RULES, domains: [] }],
		['domains.add', { domains: ['a.example'] }],
		['domains.update', { ...RULES, domain: 'a.example' }],
		['domains.add', { ...RULES, domains: ['a.example', 'b example'] }],
		['domains.delete', { ...RULES, domain: 'b example' }],
		['domains.add', { type: 'deny', kind: 'regex', domains: ['a\nb'] }],
		['domains.move', { ...RULES, domain: 'a.example', to: 'deny' }],
		['lists.add', { type: 'block', addresses: ['file:///etc/passwd'] }],
		[
			'lists.add',
			{ type: 'block', addresses: ['https://example.org/a?token=[hidden]'] },
		],
		['lists.add', { addresses: ['https://example.org/a'] }],
		['groups.update', { name: 'Kids' }],
		['dns.addRecord', { ip: '192.168.1.5', hostname: 'a b' }],
		['dns.addRecord', { ip: '192.168.1.500', hostname: 'a' }],
		['dns.addCname', { alias: 'a.example', target: 'A.example' }],
		['dns.addCname', { alias: 'a.example,b', target: 'c.example' }],
		['dns.addUpstream', { upstream: '9.9.9.9,8.8.8.8' }],
		['dhcp.addStaticLease', { mac: '00:20:e0:3b:13:af' }],
		['dhcp.addStaticLease', { mac: '00:20:e0:3b:13:af', hostname: 'a,b' }],
		['dns.updateSettings', {}],
		['dhcp.updateSettings', {}],
		['stats.summary', { from: '2027-01-01T00:00:00Z' }],
		[
			'history.get',
			{ from: '2027-01-02T00:00:00Z', until: '2027-01-01T00:00:00Z' },
		],
		['settings.setPrivacyLevel', { level: 4 }],
		['settings.get', { section: 'all' }],
	] as const)('%s refuses %j', (id, args) => {
		expect(inputs[id].safeParse(args).success).toBe(false);
	});
	it.each([
		[
			'domains.add',
			{ type: 'deny', kind: 'regex', domains: ['(\\.|^)example\\.com$'] },
		],
		[
			'domains.add',
			{ type: 'deny', kind: 'regex', domains: ['^ad server[0-9]+$'] },
		],
		[
			'domains.delete',
			{ type: 'deny', kind: 'regex', domain: '^ad server[0-9]+$' },
		],
		['dns.addUpstream', { upstream: '2620:fe::fe#53' }],
		['dhcp.updateSettings', { netmask: '', leaseTime: '' }],
		[
			'clients.add',
			{ clients: [':eth0', '192.168.1.0/24', '00:20:e0:3b:13:af'] },
		],
	] as const)('%s takes %j', (id, args) => {
		expect(inputs[id].safeParse(args).success).toBe(true);
	});
});
