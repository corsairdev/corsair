import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	adguardhomeEndpointInputSchemas as inputs,
	adguardhomeEndpointOutputSchemas as outputs,
} from './index';
import { listAddress, upstreamAddress } from './shapes';

const ORIGIN = 'https://adguard.example.org';
const options = JSON.stringify({
	baseUrl: ORIGIN,
	username: 'robin',
	key: 'fixture-pass',
});
type Id = keyof typeof routes;
// The stand-in keeps whatever a test or a request puts there, as the server does; what comes out of it goes through the schemas.
type Loose = any;
type State = Record<string, Loose>;

/** A small AdGuard Home: what each GET gives, and what each change does to that. */
let state: State;
let changes: Record<
	string,
	(body: Loose) => Response | string | undefined | void
>;
// Each test checks its own body.
let calls: { at: string; query: string; body: Loose; type: string | null }[];
// A name that nobody has asked for before, which goes to each new server.
const probed = ({ body }: Loose) =>
	/^fresh-\d+-\d+\.example\.com$/.test(body?.upstream_dns?.[0]);
const wrote = () =>
	calls
		.filter((one) => !one.at.startsWith('GET') && !probed(one))
		.map(({ at, body }) => ({ at, body }));
const no = (status: number, text: string) => new Response(text, { status });
const run = async (id: Id, args: object = {}) => {
	const result = await send(options, id, inputs[id].parse(args));
	expect(outputs[id].safeParse(result).error).toBeUndefined();
	return result;
};
const thrown = async (
	id: Id,
	args: object = {},
): Promise<Error & { status?: number; body?: Loose }> =>
	send(options, id, inputs[id].parse(args)).then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(reason) => reason,
	);
const failure = async (id: Id, args: object = {}) =>
	(await thrown(id, args)).message;
const sent = () =>
	wrote().filter(({ at }) => !/test_upstream_dns|find_active_dhcp/.test(at));
/** Refused before anything was changed, and the error says so. */
const refused = async (id: Id, args: object, why: string) => {
	const reason = await thrown(id, args);
	expect(reason.message).toContain(why);
	expect(reason.message).toContain('Nothing was changed');
	expect(reason).toMatchObject({
		status: 400,
		body: { message: expect.stringContaining(why) },
	});
	expect(sent()).toEqual([]);
};
/** The change went out, so the error has no status that says otherwise. */
const unclear = async (id: Id, args: object, why: string) => {
	const reason = await thrown(id, args);
	expect(reason.body.message).toContain(why);
	expect(reason.message).toContain('Check the outcome before retrying');
	expect(reason.status).toBeUndefined();
	expect(sent()).not.toEqual([]);
};
const taken = (id: Id, args: object) => inputs[id].safeParse(args).success;

const LIST = {
	id: 7,
	name: 'Mine',
	url: 'https://sam:pw@example.org/hosts.txt?token=abc',
	enabled: true,
	rules_count: 2,
	last_updated: '2027-01-01T00:00:00Z',
};
const OPEN = {
	id: 9,
	name: 'Mine too',
	url: 'https://example.org/open.txt',
	enabled: false,
	rules_count: 0,
};
const ENGINES = {
	bing: true,
	duckduckgo: true,
	ecosia: true,
	google: true,
	pixabay: true,
	yandex: true,
	youtube: true,
};
const PHONE = {
	name: 'Phone',
	ids: ['10.0.0.11'],
	tags: ['device_phone'],
	use_global_settings: false,
	filtering_enabled: true,
	safebrowsing_enabled: true,
	parental_enabled: false,
	safe_search: { enabled: true, ...ENGINES },
	use_global_blocked_services: false,
	blocked_services: ['tiktok'],
	blocked_services_schedule: {
		time_zone: 'UTC',
		sun: { start: 0, end: 3_600_000 },
	},
	upstreams: ['https://dns.nextdns.io/abc123'],
	upstreams_cache_enabled: true,
	upstreams_cache_size: 4096,
	ignore_querylog: true,
	ignore_statistics: true,
};
const DNS = {
	upstream_dns: ['https://dns.nextdns.io/abc123', '9.9.9.9'],
	upstream_dns_file: '',
	bootstrap_dns: ['9.9.9.10'],
	fallback_dns: [],
	local_ptr_upstreams: [],
	use_private_ptr_resolvers: true,
	upstream_mode: 'load_balance',
	blocking_mode: 'default',
	blocking_ipv4: '',
	blocking_ipv6: '',
	cache_enabled: false,
	cache_size: 4096,
	cache_ttl_min: 0,
	cache_ttl_max: 600,
	edns_cs_use_custom: false,
	edns_cs_custom_ip: '',
	ratelimit: 20,
	protection_disabled_until: null,
};
const DHCP = {
	enabled: false,
	interface_name: 'eth0',
	v4: {
		gateway_ip: '192.168.1.1',
		subnet_mask: '255.255.255.0',
		range_start: '192.168.1.100',
		range_end: '192.168.1.200',
		lease_duration: 3600,
	},
	v6: { range_start: '', lease_duration: 86400 },
	leases: [],
	static_leases: [
		{ mac: '00:20:e0:3b:13:af', ip: '192.168.1.50', hostname: 'laptop' },
	],
};
const SEARCH = {
	v4: { other_server: { found: 'no' }, static_ip: { static: 'yes' } },
	v6: { other_server: { found: 'no' } },
};
const merge = (path: string) => (body: Loose) => {
	state[path] = { ...state[path], ...body };
};

beforeEach(() => {
	calls = [];
	state = {
		'/status': {
			protection_enabled: true,
			protection_disabled_duration: 0,
			start_time: 1_798_409_462_830.97,
			running: true,
			version: 'v1.0.3',
			language: '',
			dns_addresses: ['192.168.1.2', '::1', 'fe80::1%lan0'],
			dns_port: 53,
			http_port: 80,
		},
		'/filtering/status': {
			enabled: true,
			interval: 24,
			filters: [LIST],
			whitelist_filters: null,
			user_rules: ['||ads.example^', '! mine'],
		},
		'/blocked_services/get': {
			ids: ['tiktok'],
			schedule: {
				time_zone: 'UTC',
				mon: { start: 64_800_000, end: 72_000_000 },
			},
		},
		'/blocked_services/all': {
			blocked_services: [
				{
					id: 'tiktok',
					name: 'TikTok',
					group_id: 'social_network',
					icon_svg: 'x',
					rules: ['||tiktok.com^'],
				},
				{
					id: 'steam',
					name: 'Steam',
					group_id: 'gaming',
					icon_svg: 'x',
					rules: [],
				},
			],
			groups: [],
		},
		'/safesearch/status': { enabled: false, ...ENGINES },
		'/safebrowsing/status': { enabled: false },
		'/parental/status': { enabled: false },
		'/rewrite/list': [
			{ domain: 'nas.lan', answer: '192.168.1.5', enabled: false },
			{ domain: 'tv.lan', answer: '192.168.1.6', enabled: true },
		],
		'/rewrite/settings': { enabled: true },
		'/clients': {
			clients: [PHONE],
			auto_clients: [
				{ ip: '10.0.0.12', name: 'tv', source: 'ARP', whois_info: {} },
			],
			supported_tags: [],
		},
		'/dns_info': DNS,
		'/access/list': {
			allowed_clients: null,
			disallowed_clients: ['10.9.0.0/16'],
			blocked_hosts: ['version.bind'],
		},
		'/dhcp/status': DHCP,
		'/querylog/config': {
			enabled: true,
			interval: 7_776_000_000,
			anonymize_client_ip: false,
			ignored: ['*.lan'],
			ignored_enabled: true,
		},
		'/querylog': { data: [], oldest: '' },
		'/stats': { top_clients: [] },
		'/stats/config': {
			enabled: true,
			interval: 86_400_000,
			ignored: [],
			ignored_enabled: false,
		},
		'/tls/status': {
			enabled: true,
			server_name: 'dns.example.org',
			port_https: 443,
			port_dns_over_tls: 853,
			port_dns_over_quic: 853,
			port_dnscrypt: 0,
		},
	};
	const rules = '/filtering/status';
	changes = {
		'POST /protection': ({ enabled, duration = 0 }) =>
			merge('/status')({
				protection_enabled: enabled,
				protection_disabled_duration: duration,
			}),
		'POST /filtering/config': merge(rules),
		'POST /filtering/set_rules': (body) =>
			merge(rules)({ user_rules: body.rules }),
		'POST /filtering/add_url': ({ url, name, whitelist }) => {
			const side = whitelist ? 'whitelist_filters' : 'filters';
			merge(rules)({
				[side]: [
					...(state[rules][side] ?? []),
					{
						id: 11,
						url,
						name: name || 'Its title',
						enabled: true,
						rules_count: 3,
					},
				],
			});
			return 'OK 3 rules\n';
		},
		'POST /filtering/set_url': ({ url, data }) =>
			merge(rules)({
				filters: state[rules].filters.map((one: Loose) =>
					one.url === url ? { ...one, ...data } : one,
				),
			}),
		'POST /filtering/remove_url': ({ url }) => {
			merge(rules)({
				filters: state[rules].filters.filter((one: Loose) => one.url !== url),
			});
			return 'OK 0 rules\n';
		},
		'PUT /blocked_services/update': merge('/blocked_services/get'),
		'PUT /safesearch/settings': (body) => {
			state['/safesearch/status'] = body;
			return 'OK\n';
		},
		'PUT /safebrowsing': (body) => {
			merge('/safebrowsing/status')(body);
			return JSON.stringify(body);
		},
		'POST /rewrite/add': (body) => {
			state['/rewrite/list'].push(body);
		},
		'PUT /rewrite/update': ({ target, update }) => {
			const at = state['/rewrite/list'].findIndex(
				(one: Loose) =>
					one.domain === target.domain && one.answer === target.answer,
			);
			state['/rewrite/list'][at] = update;
		},
		'POST /rewrite/delete': ({ domain, answer }) => {
			state['/rewrite/list'] = state['/rewrite/list'].filter(
				(one: Loose) => one.domain !== domain || one.answer !== answer,
			);
		},
		'POST /clients/add': (body) => {
			state['/clients'].clients = [...state['/clients'].clients, body];
		},
		'POST /clients/update': ({ name, data }) => {
			state['/clients'].clients = state['/clients'].clients.map((one: Loose) =>
				one.name === name ? data : one,
			);
		},
		'POST /clients/delete': ({ name }) => {
			state['/clients'].clients = state['/clients'].clients.filter(
				(one: Loose) => one.name !== name,
			);
		},
		'POST /dns_config': merge('/dns_info'),
		'POST /test_upstream_dns': ({ upstream_dns }) =>
			JSON.stringify(
				Object.fromEntries(
					upstream_dns.map((one: string) => [
						one,
						one.includes('dead') ? `exchanging with ${one}: i/o timeout` : 'OK',
					]),
				),
			),
		'POST /access/set': merge('/access/list'),
		'POST /dhcp/set_config': merge('/dhcp/status'),
		'POST /dhcp/find_active_dhcp': () => JSON.stringify(SEARCH),
		'POST /dhcp/add_static_lease': (body) =>
			merge('/dhcp/status')({
				static_leases: [...state['/dhcp/status'].static_leases, body],
			}),
		'POST /dhcp/update_static_lease': (body) =>
			merge('/dhcp/status')({ static_leases: [body] }),
		'POST /dhcp/remove_static_lease': () =>
			merge('/dhcp/status')({ static_leases: [] }),
		'POST /dhcp/reset_leases': () =>
			merge('/dhcp/status')({ static_leases: [], leases: [] }),
		'PUT /querylog/config/update': merge('/querylog/config'),
		'PUT /stats/config/update': merge('/stats/config'),
		'POST /cache_clear': () => undefined,
	};
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (address, init) => {
		const url = new URL(String(address));
		const path = url.pathname.replace('/control', '');
		const at = `${init?.method} ${path}`;
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(
			`Basic ${Buffer.from('robin:fixture-pass').toString('base64')}`,
		);
		const body =
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined;
		calls.push({
			at,
			query: url.search,
			body,
			type: headers.get('Content-Type'),
		});
		if (at === 'GET /querylog' && url.searchParams.has('search'))
			return Response.json({
				data: state[path].data.filter(
					(one: Loose) => one.question.name === url.searchParams.get('search'),
				),
			});
		if (init?.method === 'GET')
			return state[path] !== undefined
				? Response.json(state[path])
				: no(404, 'none');
		const answer = changes[at]?.(body);
		return answer instanceof Response ? answer : new Response(answer ?? '');
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://adguard.example.org', ORIGIN],
	['adguard.example.org/', ORIGIN],
	['https://adguard.example.org/#dns', ORIGIN],
	['https://adguard.example.org/login.html', ORIGIN],
	['https://adguard.example.org/index.html?x=1#logs', ORIGIN],
	['https://adguard.example.org/control/status', ORIGIN],
	['https://example.org/adguard/', 'https://example.org/adguard'],
	['http://localhost:3000', 'http://localhost:3000'],
])('takes the address %s', (given, wanted) => {
	expect(server(given)).toBe(wanted);
});
test.each([
	'http://adguard.example.org',
	'https://a:b@adguard.example.org',
	'https://adguard.example.org\\@evil.example',
	'ftp://x.example',
	'https://',
])('refuses the address %s', (given) => {
	expect(() => server(given)).toThrow('Invalid server URL');
});

describe('protection', () => {
	it('says how long a pause still lasts', async () => {
		state['/status'].protection_disabled_duration = 4200;
		expect(await run('server.getStatus')).toMatchObject({
			protection_returns_in_seconds: 5,
			start_time: '2026-12-27T22:11:02.830Z',
		});
	});
	it('counts in seconds, and begins a pause again', async () => {
		expect(await run('protection.disable', { seconds: 300 })).toEqual({
			protection_enabled: false,
			protection_returns_in_seconds: 300,
			changed: true,
		});
		expect(await run('protection.disable', { seconds: 60 })).toEqual({
			protection_enabled: false,
			protection_returns_in_seconds: 60,
			changed: true,
		});
		expect(wrote()[0]).toEqual({
			at: 'POST /protection',
			body: { enabled: false, duration: 300_000 },
		});
	});
	it('switches off without an end only when asked to', async () => {
		expect(taken('protection.disable', {})).toBe(false);
		expect(await run('protection.disable', { seconds: null })).toEqual({
			protection_enabled: false,
			changed: true,
		});
		expect(await run('protection.disable', { seconds: null })).toEqual({
			protection_enabled: false,
			changed: false,
		});
		expect(wrote()).toEqual([
			{ at: 'POST /protection', body: { enabled: false } },
		]);
	});
	it('switches on only what is off', async () => {
		expect(await run('protection.enable')).toEqual({
			protection_enabled: true,
			changed: false,
		});
		expect(wrote()).toEqual([]);
	});
	it('does not take a change for done that the server does not show', async () => {
		changes['POST /protection'] = () => 'OK\n';
		await unclear(
			'protection.disable',
			{ seconds: 60 },
			'it shows other values than those sent',
		);
		changes['POST /protection'] = () => 'false';
		await unclear(
			'protection.disable',
			{ seconds: 60 },
			'its reply could not be read',
		);
	});
	it('says so when the new values cannot be read', async () => {
		changes['POST /protection'] = () => {
			state['/status'] = undefined;
		};
		await unclear(
			'protection.disable',
			{ seconds: 60 },
			'this was accepted, but the new values could not be read: ',
		);
	});
});

describe('rules', () => {
	it('adds to the present ones and leaves out those that are there', async () => {
		expect(
			await run('rules.add', {
				rules: [
					'||ads.example^',
					'@@||good.example^',
					'||ads.example^$client=10.0.0.9',
				],
			}),
		).toEqual({
			added: ['@@||good.example^', '||ads.example^$client=10.0.0.9'],
			total: 4,
			changed: true,
		});
		expect(wrote()).toEqual([
			{
				at: 'POST /filtering/set_rules',
				body: {
					rules: [
						'||ads.example^',
						'! mine',
						'@@||good.example^',
						'||ads.example^$client=10.0.0.9',
					],
				},
			},
		]);
	});
	it('sends nothing when all are there, also with a comment to them', async () => {
		expect(
			await run('rules.add', { rules: ['! why', '||ads.example^'] }),
		).toEqual({ added: [], total: 2, changed: false });
		expect(wrote()).toEqual([]);
	});
	it('refuses one that fits every name, and does not repeat it', async () => {
		await refused(
			'rules.add',
			{ rules: ['||x.example^', '||*^'] },
			'rule 2 of 2 fits every name, or none',
		);
		await refused(
			'rules.add',
			{ rules: ['@@||*^'] },
			'nothing would be blocked any more',
		);
		await refused(
			'rules.add',
			{ rules: ['secret name'] },
			'the rule has a space in it',
		);
		expect(
			await run('rules.add', {
				rules: ["||x.example^$client='Tablet of Kim'"],
			}),
		).toMatchObject({ changed: true });
		expect(
			await failure('rules.add', { rules: ['secret name'] }),
		).not.toContain('secret');
	});
	it('stops when the present ones cannot be read, so that they are not lost', async () => {
		for (const broken of [{ enabled: true }, { user_rules: 'x' }, null]) {
			state['/filtering/status'] = broken;
			await refused(
				'rules.add',
				{ rules: ['||x.example^'] },
				'could not be read',
			);
		}
	});
	it('removes only what is there', async () => {
		await refused(
			'rules.remove',
			{ rules: ['||ads.example^', '||none.example^'] },
			'rule 2 of 2 is not among',
		);
		expect(await run('rules.remove', { rules: ['||ads.example^'] })).toEqual({
			removed: ['||ads.example^'],
			total: 1,
			changed: true,
		});
	});
	it('does not lose one of two changes at the same time', async () => {
		await Promise.all(
			['a', 'b', 'c'].map((one) =>
				run('rules.add', { rules: [`||${one}.example^`] }),
			),
		);
		expect(state['/filtering/status'].user_rules).toHaveLength(5);
	});
	it('finds and pages', async () => {
		expect(await run('rules.list', { contains: 'ADS' })).toEqual({
			total: 1,
			rules: ['||ads.example^'],
		});
		expect(await run('rules.list', { offset: 1, limit: 1 })).toEqual({
			total: 2,
			rules: ['! mine'],
		});
	});
});

describe('lists', () => {
	it('hides the login and the values of an address', async () => {
		expect(await run('lists.list')).toEqual({
			lists: [
				{
					list_id: 7,
					type: 'block',
					name: 'Mine',
					url: 'https://[hidden]@example.org/hosts.txt?[hidden]',
					enabled: true,
					rules_count: 2,
					last_updated: LIST.last_updated,
				},
			],
		});
	});
	it('sends back what was left out', async () => {
		expect(
			await run('lists.update', { list_id: 7, enabled: false }),
		).toMatchObject({ name: 'Mine', enabled: false, changed: true });
		expect(wrote()).toEqual([
			{
				at: 'POST /filtering/set_url',
				body: {
					url: LIST.url,
					whitelist: false,
					data: { name: 'Mine', url: LIST.url, enabled: false },
				},
			},
		]);
	});
	it('refuses an address with a hidden part, and one on the server itself', () => {
		for (const url of [
			'https://[hidden]@example.org/x',
			'https://example.org/x?t=%5Bhidden%5D',
			'https://example.org/x?t=%255bhidden]',
			'/etc/passwd',
			'file:///etc/passwd',
		])
			expect(taken('lists.add', { type: 'block', url })).toBe(false);
	});
	it('does not subscribe twice', async () => {
		expect(
			await run('lists.add', { type: 'block', url: LIST.url }),
		).toMatchObject({ list_id: 7, changed: false });
		await refused(
			'lists.add',
			{ type: 'allow', url: LIST.url },
			'this address is a blocklist already',
		);
		state['/filtering/status'].whitelist_filters = [OPEN];
		await refused(
			'lists.add',
			{ type: 'block', url: OPEN.url },
			'this address is an allowlist already',
		);
		await refused(
			'lists.add',
			{ type: 'allow', url: OPEN.url },
			'Use lists.update with list_id 9 and enabled true',
		);
	});
	it('tells why a list was refused, without its address', async () => {
		changes['POST /filtering/add_url'] = ({ url }) =>
			no(
				400,
				`Couldn't fetch filter from URL "${url}": got status code 404, want 200\n`,
			);
		const message = await failure('lists.add', {
			type: 'block',
			url: 'https://example.org/x?token=abc',
		});
		expect(message).toContain(
			'the server could not read a list at this address',
		);
		expect(message).not.toContain('abc');
	});
	it('makes sure that a deleted one is gone', async () => {
		await refused('lists.delete', { list_id: 8 }, 'there is no such list');
		changes['POST /filtering/remove_url'] = () => 'OK 0 rules\n';
		await unclear('lists.delete', { list_id: 7 }, 'the list is still there');
	});
	it('deletes by the address that belongs to the id', async () => {
		expect(await run('lists.delete', { list_id: 7 })).toBeNull();
		expect(wrote()).toEqual([
			{
				at: 'POST /filtering/remove_url',
				body: { url: LIST.url, whitelist: false },
			},
		]);
	});
});

describe('services', () => {
	it('keeps the others and the times', async () => {
		expect(
			await run('services.block', { services: ['steam', 'tiktok'] }),
		).toEqual({
			services: ['tiktok', 'steam'],
			schedule: {
				time_zone: 'UTC',
				open: [{ day: 'mon', start: '18:00', end: '20:00' }],
			},
			changed: true,
		});
		expect(
			await run('services.unblock', { services: ['tiktok'] }),
		).toMatchObject({ services: ['steam'], changed: true });
		expect(
			await run('services.unblock', { services: ['tiktok'] }),
		).toMatchObject({ changed: false });
		expect(wrote()[1]).toEqual({
			at: 'PUT /blocked_services/update',
			body: {
				ids: ['steam'],
				schedule: {
					time_zone: 'UTC',
					mon: { start: 64_800_000, end: 72_000_000 },
				},
			},
		});
	});
	it('takes the times away with null', async () => {
		changes['PUT /blocked_services/update'] = (body) => {
			state['/blocked_services/get'] = body;
		};
		expect(await run('services.setSchedule', { schedule: null })).toEqual({
			services: ['tiktok'],
			schedule: { time_zone: 'UTC', open: [] },
			changed: true,
		});
	});
	it('refuses times that cannot be', () => {
		const one = (open: object[]) =>
			taken('services.setSchedule', { schedule: { time_zone: 'UTC', open } });
		expect(one([{ day: 'mon', start: '18:00', end: '24:00' }])).toBe(true);
		expect(one([{ day: 'mon', start: '18:00', end: '18:00' }])).toBe(false);
		expect(one([{ day: 'mon', start: '24:30', end: '24:00' }])).toBe(false);
		expect(
			one([
				{ day: 'mon', start: '01:00', end: '02:00' },
				{ day: 'mon', start: '03:00', end: '04:00' },
			]),
		).toBe(false);
	});
	it('leaves out pictures and rules', async () => {
		expect(await run('services.list', { blocked: false })).toEqual({
			total: 1,
			services: [
				{ id: 'steam', name: 'Steam', group: 'gaming', blocked: false },
			],
		});
	});
});

describe('safe search and safe browsing', () => {
	it('sends the engines back that were left out', async () => {
		expect(
			await run('safeSearch.updateSettings', { enabled: true, bing: false }),
		).toMatchObject({
			enabled: true,
			bing: false,
			google: true,
			changed: true,
		});
		expect(wrote()[0]?.body).toEqual({
			enabled: true,
			...ENGINES,
			bing: false,
		});
	});
	it('refuses safe search without an engine', async () => {
		state['/safesearch/status'] = {
			enabled: false,
			...Object.fromEntries(Object.keys(ENGINES).map((one) => [one, false])),
		};
		await refused(
			'safeSearch.updateSettings',
			{ enabled: true },
			'would do nothing',
		);
	});
	it('reads the reply of safe browsing', async () => {
		expect(await run('safeBrowsing.setEnabled', { enabled: true })).toEqual({
			enabled: true,
			changed: true,
		});
		changes['PUT /safebrowsing'] = () => '{"enabled":true}';
		await unclear(
			'safeBrowsing.setEnabled',
			{ enabled: false },
			'its reply says otherwise',
		);
	});
});

describe('rewrites', () => {
	it('writes the name as the server keeps it', async () => {
		expect(
			await run('rewrites.add', { domain: 'New.LAN.', answer: '192.168.1.9' }),
		).toEqual({
			domain: 'new.lan',
			answer: '192.168.1.9',
			enabled: true,
			changed: true,
		});
		expect(
			await run('rewrites.add', { domain: 'new.lan', answer: '192.168.1.9' }),
		).toMatchObject({ changed: false });
		await expect(
			failure('rewrites.add', { domain: 'nas.lan', answer: '192.168.1.5' }),
		).resolves.toContain('Use rewrites.update to switch it on or off');
		expect(wrote()).toHaveLength(1);
	});
	it('leaves one that is off switched off', async () => {
		expect(
			await run('rewrites.update', {
				domain: 'nas.lan',
				answer: '192.168.1.5',
				new_answer: '192.168.1.7',
			}),
		).toEqual({
			domain: 'nas.lan',
			answer: '192.168.1.7',
			enabled: false,
			changed: true,
		});
	});
	it('refuses to change what is not there, twice there, or would be twice there', async () => {
		await refused(
			'rewrites.update',
			{ domain: 'x.lan', answer: '192.168.1.5', enabled: true },
			'no such rewrite',
		);
		await refused(
			'rewrites.update',
			{
				domain: 'nas.lan',
				answer: '192.168.1.5',
				new_domain: 'tv.lan',
				new_answer: '192.168.1.6',
			},
			'already',
		);
		state['/rewrite/list'].push(state['/rewrite/list'][0]);
		await refused(
			'rewrites.update',
			{ domain: 'nas.lan', answer: '192.168.1.5', enabled: true },
			'more than once',
		);
		expect(
			await run('rewrites.delete', {
				domain: 'nas.lan',
				answer: '192.168.1.5',
			}),
		).toBeNull();
	});
	it('gives no list that has holes, and changes nothing after one', async () => {
		for (const hole of [null, [], 7]) {
			state['/rewrite/list'] = [hole];
			expect(await thrown('rewrites.list')).toMatchObject({
				status: 502,
				body: { message: 'the answer could not be read.' },
			});
			await refused(
				'rewrites.delete',
				{ domain: 'nas.lan', answer: '192.168.1.5' },
				'the current values could not be read',
			);
		}
	});
	it('refuses names for everything', () => {
		for (const domain of ['*', '', 'a b', '*.*', '*.', 'https://x.lan', '||x^'])
			expect(taken('rewrites.add', { domain, answer: '1.2.3.4' })).toBe(false);
	});
});

describe('clients', () => {
	it('uses the settings of the network unless told otherwise', async () => {
		expect(
			await run('clients.add', { name: 'Tablet', ids: ['10.0.0.9'] }),
		).toMatchObject({
			use_global_settings: true,
			use_global_blocked_services: true,
			safe_search: { enabled: false, google: true },
			changed: true,
		});
	});
	it('refuses settings that would do nothing or switch off all protection by the way', async () => {
		const tablet = { name: 'Tablet', ids: ['10.0.0.9'] };
		await refused(
			'clients.add',
			{ ...tablet, use_global_settings: false },
			'give filtering_enabled too',
		);
		await refused(
			'clients.add',
			{ ...tablet, parental_enabled: true },
			'only count with use_global_settings false',
		);
		await refused(
			'clients.add',
			{ ...tablet, blocked_services: ['steam'] },
			'only count with use_global_blocked_services false',
		);
		await refused(
			'clients.add',
			{ ...tablet, name: 'Phone' },
			'Use clients.update',
		);
	});
	it('makes sure that the ids were saved, however they were written', async () => {
		changes['POST /clients/add'] = (body) => {
			state['/clients'].clients.push({
				...body,
				ids: [
					'10.0.0.9',
					'2001:db8::1',
					'fd00::/64',
					'02:aa:bb:cc:dd:ee',
					'02:aa:bb:cc:dd:ef',
					'kims-phone',
				],
			});
		};
		const ids = [
			'Kims-Phone',
			'02-AA-BB-CC-DD-EE',
			'02aa.bbcc.ddef',
			'2001:0DB8:0::0001',
			'FD00:0::/64',
			'10.0.0.9',
			'10.0.0.9',
		];
		expect(await run('clients.add', { name: 'Tablet', ids })).toMatchObject({
			changed: true,
		});
		calls = [];
		expect(await run('clients.update', { name: 'Tablet', ids })).toMatchObject({
			changed: false,
		});
		// With nothing between the letters it is a ClientID for some versions, and the same MAC address for others.
		const other = ids.map((one) =>
			one === '02-AA-BB-CC-DD-EE' ? '02aabbccddee' : one,
		);
		expect(
			await run('clients.update', { name: 'Tablet', ids: other }),
		).toMatchObject({ changed: true });
		expect(wrote()).toMatchObject([
			{ at: 'POST /clients/update', body: { data: { ids: other } } },
		]);
		changes['POST /clients/update'] = () => {
			state['/clients'].clients.at(-1).ids = [
				'02:aa:bb:cc:dd:ee',
				'02:aa:bb:cc:dd:ee:ff:01',
				'02aabbccdde',
			];
		};
		expect(
			await run('clients.update', {
				name: 'Tablet',
				ids: ['02AABBCCDDEE', '02aabbccddeeff01', '02aabbccdde'],
			}),
		).toMatchObject({ changed: true });
		changes['POST /clients/update'] = () => undefined;
		await unclear(
			'clients.update',
			{ name: 'Tablet', ids: ['10.0.0.10'] },
			'the client is not as it was sent',
		);
	});
	it('sends the whole client back and hides nothing in it from the server', async () => {
		expect(
			await run('clients.update', {
				name: 'Phone',
				new_name: 'Kim',
				safe_search: { youtube: false },
			}),
		).toMatchObject({
			name: 'Kim',
			upstreams: ['https://dns.nextdns.io/[hidden]'],
			blocked_services_schedule: {
				open: [{ day: 'sun', start: '00:00', end: '01:00' }],
			},
			changed: true,
		});
		expect(wrote()).toEqual([
			{
				at: 'POST /clients/update',
				body: {
					name: 'Phone',
					data: {
						...PHONE,
						name: 'Kim',
						safe_search: { enabled: true, ...ENGINES, youtube: false },
					},
				},
			},
		]);
	});
	it('takes a hidden address for the saved one, and tries new servers first', async () => {
		await run('clients.update', {
			name: 'Phone',
			upstreams: ['https://dns.nextdns.io/[hidden]', '1.1.1.1'],
		});
		expect(wrote()).toEqual([
			{
				at: 'POST /test_upstream_dns',
				body: { upstream_dns: ['1.1.1.1'], bootstrap_dns: ['9.9.9.10'] },
			},
			{
				at: 'POST /clients/update',
				body: {
					name: 'Phone',
					data: {
						...PHONE,
						upstreams: ['https://dns.nextdns.io/abc123', '1.1.1.1'],
					},
				},
			},
		]);
	});
	it('refuses a server that does not answer', async () => {
		await refused(
			'clients.update',
			{ name: 'Phone', upstreams: ['dead.example'] },
			'1 of the 1 new upstream servers',
		);
	});
	it('does not show empty settings of a client that has none', async () => {
		changes['POST /clients/search'] = () =>
			JSON.stringify([
				{ '10.0.0.11': PHONE },
				{
					'10.0.0.12': {
						name: 'tv',
						ids: ['10.0.0.12'],
						filtering_enabled: false,
						use_global_settings: false,
						safe_search: null,
						disallowed: true,
						disallowed_rule: '10.0.0.12',
						whois_info: {},
					},
				},
			]);
		expect(
			await run('clients.find', { ids: ['10.0.0.11', '10.0.0.12', 'x!'] }),
		).toMatchObject({
			clients: [
				{ asked: '10.0.0.11', has_settings: true, name: 'Phone' },
				{
					asked: '10.0.0.12',
					has_settings: false,
					name: 'tv',
					disallowed: true,
				},
			],
			unreadable: ['x!'],
		});
	});
	it('forgets one only by its exact name', async () => {
		await refused(
			'clients.delete',
			{ name: 'phone' },
			'no client with this name',
		);
		expect(await run('clients.delete', { name: 'Phone' })).toBeNull();
	});
});

describe('dns', () => {
	it('sends values that belong together, also those left out', async () => {
		await run('dns.updateSettings', { cache_ttl_min: 60 });
		await run('dns.updateSettings', { cache_size: 8192 });
		await run('dns.updateSettings', { blocking_mode: 'nxdomain' });
		expect(wrote().map(({ body }) => body)).toEqual([
			{ cache_ttl_min: 60, cache_ttl_max: 600 },
			{ cache_enabled: false, cache_size: 8192 },
			{ blocking_mode: 'nxdomain', blocking_ipv4: '', blocking_ipv6: '' },
		]);
	});
	it.each([
		[{ cache_ttl_min: 700 }, 'above cache_ttl_max 600'],
		[
			{ blocking_mode: 'custom_ip', blocking_ipv4: '192.168.1.5' },
			'needs blocking_ipv4 and blocking_ipv6',
		],
		[
			{ blocking_ipv4: '192.168.1.5' },
			'only count with blocking_mode custom_ip',
		],
		[{ edns_cs_use_custom: true }, 'needs edns_cs_custom_ip'],
		[{ edns_cs_custom_ip: '192.0.2.1' }, 'only counts with edns_cs_use_custom'],
		[
			{ upstream_dns: ['[/lan/]9.9.9.9', '# a note'] },
			'one upstream server for all names',
		],
		[
			{ upstream_dns: ['9.9.9.9', 'dead.example'] },
			'1 of the 1 new upstream servers',
		],
		[{ fallback_dns: ['dead.example'] }, '1 of the 1 new upstream servers'],
		[
			{ upstream_dns: ['https://other.example/[hidden]'] },
			'address 1 has [hidden] in it and stands for none',
		],
		[
			{ upstream_dns: ['https://dns.nextdns.io/%5Bhidden%5D'] },
			'stands for none',
		],
	])('refuses %j', (args, why) => refused('dns.updateSettings', args, why));
	it('refuses upstream servers when a file on the server wins', async () => {
		state['/dns_info'] = { ...DNS, upstream_dns_file: '/etc/upstream.txt' };
		await refused(
			'dns.updateSettings',
			{ upstream_dns: ['9.9.9.9'] },
			'come from a file',
		);
	});
	it('does not guess between two addresses that look the same', async () => {
		state['/dns_info'] = {
			...DNS,
			upstream_dns: [
				'https://dns.nextdns.io/abc123',
				'https://dns.nextdns.io/def456',
			],
		};
		await refused(
			'dns.updateSettings',
			{ upstream_dns: ['https://dns.nextdns.io/[hidden]'] },
			'more than one',
		);
	});
	it('keeps a hidden address, and shows it hidden', async () => {
		expect(
			await run('dns.updateSettings', {
				upstream_dns: ['https://dns.nextdns.io/[hidden]', '1.1.1.1'],
			}),
		).toMatchObject({
			upstream_dns: ['https://dns.nextdns.io/[hidden]', '1.1.1.1'],
			changed: true,
		});
		expect(state['/dns_info'].upstream_dns).toEqual([
			'https://dns.nextdns.io/abc123',
			'1.1.1.1',
		]);
	});
	it('tries all upstream servers with a new bootstrap server', async () => {
		await run('dns.updateSettings', { bootstrap_dns: ['1.1.1.1'] });
		expect(wrote()[0]).toEqual({
			at: 'POST /test_upstream_dns',
			body: { upstream_dns: DNS.upstream_dns, bootstrap_dns: ['1.1.1.1'] },
		});
	});
	/** A server that gets its answers from AdGuard Home, whose query log has the name then. */
	const asksBack = (asker: string) => {
		const test = changes['POST /test_upstream_dns']!;
		changes['POST /test_upstream_dns'] = (body) => {
			if (probed({ body }) && body.bootstrap_dns[0] === asker)
				state['/querylog'].data.push({
					client: asker,
					question: { name: body.upstream_dns[0] },
				});
			return test(body);
		};
	};
	it.each([
		'192.168.1.2',
		'192.168.1.2:53',
		'udp://192.168.1.2',
		'tcp://127.0.0.1',
		'127.9.9.9',
		'0.0.0.0',
		'::1',
		'[::1]:53',
		'[0:0:0:0:0:0:0:1]',
		'localhost',
		'FE80:0::1',
		'tls://192.168.1.2',
		'https://127.0.0.1/dns-query',
		'h3://[::1]/dns-query',
		'quic://localhost:853',
		'https://dns.example.org/dns-query',
		'tls://DNS.example.org.',
		'udp://dns.example.org:5353',
	])('refuses AdGuard Home as its own server: %s', async (own) => {
		const why = 'one of these servers is AdGuard Home itself';
		await refused(
			'dns.updateSettings',
			{ upstream_dns: ['9.9.9.9', own] },
			why,
		);
		await refused(
			'dns.updateSettings',
			{ upstream_dns: ['9.9.9.9', `[/example.org/]1.1.1.1 ${own}`] },
			why,
		);
		await refused('dns.updateSettings', { fallback_dns: [own] }, why);
		await refused('dns.updateSettings', { bootstrap_dns: [own] }, why);
		await refused('clients.update', { name: 'Phone', upstreams: [own] }, why);
	});
	it('knows itself on another port, and leaves other servers on the same machine alone', async () => {
		Object.assign(state['/status'], {
			dns_addresses: ['192.168.1.2:5353', '[fe80::1%lan0]:5353'],
			dns_port: 5353,
		});
		for (const own of ['192.168.1.2:5353', '[fe80::1]:5353', '127.0.0.1:5353'])
			await refused(
				'dns.updateSettings',
				{ upstream_dns: [own] },
				'AdGuard Home itself',
			);
		expect(
			await run('dns.updateSettings', {
				upstream_dns: ['127.0.0.1:5335', '192.168.1.2'],
			}),
		).toMatchObject({ changed: true });
	});
	it('compares an encrypted server with its own encrypted ports', async () => {
		const tls = state['/tls/status'];
		const other = async (address: string) => {
			state['/dns_info'] = DNS;
			expect(
				await run('dns.updateSettings', { upstream_dns: ['9.9.9.9', address] }),
			).toMatchObject({ changed: true });
		};
		for (const address of [
			'tls://127.0.0.1:8853',
			'https://192.168.1.2:8443/dns-query',
			'quic://localhost:784',
			'tls://other.example.org',
		])
			await other(address);
		state['/dns_info'] = DNS;
		Object.assign(tls, { port_dns_over_tls: 8853, port_https: 8443 });
		calls = [];
		for (const address of [
			'tls://127.0.0.1:8853',
			'https://192.168.1.2:8443/dns-query',
		])
			await refused(
				'dns.updateSettings',
				{ upstream_dns: ['9.9.9.9', address] },
				'is AdGuard Home itself',
			);
		await other('tls://127.0.0.1');
		// It serves nothing encrypted while encryption is off, or while the port is not set.
		tls.port_dns_over_tls = undefined;
		await other('tls://127.0.0.1:8853');
		tls.enabled = false;
		await other('https://192.168.1.2:8443/dns-query');
	});
	it('refuses a router that asks AdGuard Home, also one that is there for the names of devices', async () => {
		asksBack('192.168.1.1');
		state['/dns_info'] = { ...DNS, local_ptr_upstreams: ['192.168.1.1'] };
		const why = '192.168.1.1 asks AdGuard Home itself';
		for (const name of ['upstream_dns', 'fallback_dns', 'bootstrap_dns'])
			await refused(
				'dns.updateSettings',
				{ [name]: ['1.1.1.1', '192.168.1.1'] },
				why,
			);
		await refused(
			'clients.update',
			{ name: 'Phone', upstreams: ['192.168.1.1'] },
			why,
		);
		// For some names alone, it is no circle.
		expect(
			await run('dns.updateSettings', {
				upstream_dns: ['9.9.9.9', '[/lan/]192.168.1.1'],
			}),
		).toMatchObject({ changed: true });
	});
	it.each([
		['it says so', (body: Loose) => !probed({ body })],
		[
			'a stored answer hides it, and only a new name shows it',
			(body: Loose) => probed({ body }),
		],
	])(
		'puts the old servers back when the new ones do not answer afterwards: %s',
		async (_, fails) => {
			const test = changes['POST /test_upstream_dns']!;
			changes['POST /test_upstream_dns'] = (body) =>
				state['/dns_info'].upstream_dns.includes('192.168.1.1') && fails(body)
					? JSON.stringify({
							x: 'dialing "x": resolving hostname: exchanging with 192.168.1.1:53: i/o timeout',
						})
					: test(body);
			await unclear(
				'dns.updateSettings',
				{
					upstream_dns: ['192.168.1.1'],
					fallback_dns: ['1.1.1.1'],
					cache_ttl_min: 60,
				},
				'did not answer any more, as it happens when one of them asks AdGuard Home itself. The settings from before were put back',
			);
			expect(state['/dns_info']).toEqual(DNS);
		},
	);
	it('says that DNS may be down, with the values from before, when the server had a fault', async () => {
		changes['POST /dns_config'] = (body) =>
			body.ratelimit === 30
				? (merge('/dns_info')(body), no(500, 'reconfiguring: x'))
				: merge('/dns_info')(body);
		await unclear(
			'dns.updateSettings',
			{ ratelimit: 30 },
			'the server had a fault while it started with these settings. The settings from before were put back',
		);
		expect(state['/dns_info'].ratelimit).toBe(20);
		changes['POST /dns_config'] = () => no(500, 'reconfiguring: x');
		await unclear(
			'dns.updateSettings',
			{ ratelimit: 30, fallback_dns: ['1.1.1.1'] },
			'could not be put back, so NOBODY MAY BE ABLE TO OPEN ANYTHING now. Before: {"fallback_dns":[],"ratelimit":20}',
		);
		await unclear(
			'dns.updateSettings',
			{ upstream_dns: ['1.1.1.1'] },
			'Before: {"upstream_dns":["https://dns.nextdns.io/[hidden]","9.9.9.9"]}',
		);
	});
	it('has no limit that stops a whole home', () => {
		expect(
			[0, 1, 19, 20, 500].map((ratelimit) =>
				taken('dns.updateSettings', { ratelimit }),
			),
		).toEqual([true, false, false, true, true]);
	});
	it('reads long words in no time, also many times', () => {
		// Each of them took minutes or more.
		const long = [
			'a'.repeat(200_000),
			'a.'.repeat(100_000),
			'a+'.repeat(100_000),
			'a-'.repeat(100_000),
			`tls://${'x.'.repeat(100_000)}dns.nextdns.io`,
			`${'.dns.nextdns.io'.repeat(13_000)}`,
		];
		// CPU time, because the clock also counts the time other suites take.
		const before = process.cpuUsage();
		for (let time = 0; time < 12; time++)
			for (const word of long)
				expect([upstreamAddress(word), listAddress(word)]).toHaveLength(2);
		const { user, system } = process.cpuUsage(before);
		expect(user + system).toBeLessThan(5_000_000);
		expect(upstreamAddress(long[4]!)).toBe('tls://[hidden].dns.nextdns.io');
	});
	it('hides the login also behind other letters', () => {
		expect(
			upstreamAddress(
				'dial x-https://sam:pw@dns.example.org/dns-query?a=1 "kim.dns.nextdns.io": timeout',
			),
		).toBe(
			'dial x-https://[hidden]@dns.example.org/dns-query?[hidden] "[hidden].dns.nextdns.io": timeout',
		);
	});
	it('hides the customer in the name of a server', async () => {
		const upstream_dns = [
			'tls://ab12cd.dns.nextdns.io',
			'quic://Kims--Phone-1a2b.d.adguard-dns.com:853',
			'tls://xyz.dns.controld.com',
			'tls://p2.freedns.controld.com',
			'tls://dns.adguard-dns.com',
			'tls://dns.nextdns.io',
		];
		state['/dns_info'] = { ...DNS, upstream_dns };
		const shown = [
			'tls://[hidden].dns.nextdns.io',
			'quic://[hidden].d.adguard-dns.com:853',
			'tls://[hidden].dns.controld.com',
			...upstream_dns.slice(3),
		];
		expect(await run('dns.getSettings')).toMatchObject({ upstream_dns: shown });
		expect(
			await run('dns.updateSettings', {
				upstream_dns: [...shown.slice(0, 2), '1.1.1.1'],
			}),
		).toMatchObject({ changed: true });
		expect(state['/dns_info'].upstream_dns).toEqual([
			...upstream_dns.slice(0, 2),
			'1.1.1.1',
		]);
		changes['POST /test_upstream_dns'] = () =>
			JSON.stringify({
				'tls://ab12cd.dns.nextdns.io:853':
					'dialing ab12cd.dns.nextdns.io:853 over tcp: timeout',
			});
		expect(
			JSON.stringify(
				await run('dns.testUpstreams', {
					upstream_dns: ['tls://ab12cd.dns.nextdns.io'],
				}),
			),
		).not.toContain('ab12cd');
	});
	it('warns when the DNS server is not running after a change', async () => {
		state['/status'].running = false;
		await unclear(
			'dns.updateSettings',
			{ ratelimit: 30 },
			'the DNS server is not running now',
		);
		// The settings are saved by now, and that alone is no success.
		calls = [];
		await refused(
			'dns.updateSettings',
			{ ratelimit: 30 },
			'the settings are so already, but the DNS server is not running now',
		);
	});
	it('hides addresses in what a test says', async () => {
		changes['POST /test_upstream_dns'] = () =>
			JSON.stringify({
				'https://dns.nextdns.io:443/abc123':
					'Post "https://dns.nextdns.io:443/abc123": timeout',
				'9.9.9.9:53': 'OK',
			});
		expect(
			await run('dns.testUpstreams', {
				upstream_dns: ['https://dns.nextdns.io/[hidden]', '9.9.9.9'],
			}),
		).toEqual({
			results: [
				{
					address: 'https://dns.nextdns.io:443/[hidden]',
					answers: false,
					problem: 'Post "https://dns.nextdns.io:443/[hidden]": timeout',
				},
				{ address: '9.9.9.9:53', answers: true },
			],
		});
		expect(wrote()[0]?.body.upstream_dns[0]).toBe(
			'https://dns.nextdns.io/abc123',
		);
	});
	it('sends no content type without a body, which the server would refuse', async () => {
		expect(await run('dns.clearCache')).toBeNull();
		expect(calls).toEqual([
			{ at: 'POST /cache_clear', query: '', body: undefined, type: null },
		]);
	});
});

describe('access', () => {
	it('sends the lists back that were left out', async () => {
		expect(
			await run('access.updateSettings', {
				blocked_hosts: ['*.secret.example'],
			}),
		).toEqual({
			allowed_clients: [],
			disallowed_clients: ['10.9.0.0/16'],
			blocked_hosts: ['*.secret.example'],
			changed: true,
		});
	});
	it('refuses what shuts everyone out', async () => {
		for (const net of [
			'0.0.0.0/0',
			'128.0.0.0/1',
			'::/0',
			'2000::/3',
			'fd00::/8',
			'192.168.0.0/16',
			'10.0.0.0/8',
			'192.168.1.0/24',
			'192.168.1.77/25',
			'::/127',
		])
			await refused(
				'access.updateSettings',
				{ disallowed_clients: [net] },
				'great part of all addresses',
			);
		await refused(
			'access.updateSettings',
			{ blocked_hosts: ['||*^'] },
			'nobody could open anything',
		);
		expect(
			await run('access.updateSettings', {
				disallowed_clients: [
					'192.168.1.128/25',
					'203.0.113.0/24',
					'fd00:1::/64',
				],
			}),
		).toMatchObject({ changed: true });
	});
	it('needs a yes for the first client that is allowed, which shuts out all others', async () => {
		await refused(
			'access.updateSettings',
			{ allowed_clients: ['192.168.1.20'], disallowed_clients: [] },
			'ALL OTHERS ARE SHUT OUT',
		);
		expect(
			await run('access.updateSettings', {
				allowed_clients: ['192.168.1.20'],
				shut_out_others: true,
			}),
		).toMatchObject({ allowed_clients: ['192.168.1.20'], changed: true });
		expect(sent()[0]!.body).not.toHaveProperty('shut_out_others');
		expect(
			await run('access.updateSettings', {
				allowed_clients: ['192.168.1.20', '192.168.1.21'],
			}),
		).toMatchObject({ changed: true });
		expect(
			await run('access.updateSettings', { allowed_clients: [] }),
		).toMatchObject({ changed: true });
		expect(taken('access.updateSettings', { shut_out_others: true })).toBe(
			false,
		);
	});
	it('knows its own network also with another port', async () => {
		Object.assign(state['/status'], {
			dns_addresses: ['192.168.1.2:5353', '[fd00:7::2]:5353'],
			dns_port: 5353,
		});
		for (const net of ['192.168.1.0/24', 'fd00:7::/64'])
			await refused(
				'access.updateSettings',
				{ disallowed_clients: [net] },
				'the network of the server itself',
			);
	});
	it('does not shut out most devices when it runs in a container', async () => {
		state['/status'].dns_addresses = ['172.17.0.2'];
		state['/stats'] = {
			top_clients: [
				{ '192.168.1.20': 9 },
				{ '192.168.1.21': 5 },
				{ '203.0.113.9': 4 },
				{ '172.17.0.2': 1 },
				{ 'kims-phone': 1 },
			],
		};
		for (const nets of [
			['192.168.1.0/24'],
			['192.168.1.20/31'],
			['192.168.1.20/32', '192.168.1.21/32'],
		])
			await refused(
				'access.updateSettings',
				{ disallowed_clients: nets },
				'most of the devices that AdGuard Home has seen',
			);
		expect(
			await run('access.updateSettings', {
				disallowed_clients: [
					'192.168.1.20/32',
					'192.168.5.0/24',
					'203.0.113.0/24',
				],
			}),
		).toMatchObject({ changed: true });
	});
});

describe('dhcp', () => {
	it('looks for another server before it is switched on', async () => {
		expect(await run('dhcp.updateSettings', { enabled: true })).toMatchObject({
			enabled: true,
			changed: true,
		});
		expect(wrote()).toEqual([
			{ at: 'POST /dhcp/find_active_dhcp', body: { interface: 'eth0' } },
			{
				at: 'POST /dhcp/set_config',
				body: { enabled: true, interface_name: 'eth0', v4: DHCP.v4 },
			},
		]);
	});
	it.each([
		['yes', 'another DHCP server for IPv4 answers'],
		['error', 'could not be found out'],
	])('stops when the search says %s', async (found, why) => {
		changes['POST /dhcp/find_active_dhcp'] = () =>
			JSON.stringify({ ...SEARCH, v4: { other_server: { found } } });
		await refused('dhcp.updateSettings', { enabled: true }, why);
		expect(
			await run('dhcp.updateSettings', { enabled: true, skip_check: true }),
		).toMatchObject({ enabled: true });
	});
	it('looks at IPv6 too when it is switched on, and only then', async () => {
		changes['POST /dhcp/find_active_dhcp'] = () =>
			JSON.stringify({
				v4: {
					other_server: { found: state['/dhcp/status'].enabled ? 'yes' : 'no' },
				},
				v6: { other_server: { found: 'error' } },
			});
		await refused(
			'dhcp.updateSettings',
			{ enabled: true, v6: { range_start: 'fd00::100' } },
			'another DHCP server for IPv6 runs in this network',
		);
		calls = [];
		expect(await run('dhcp.updateSettings', { enabled: true })).toMatchObject({
			enabled: true,
		});
		calls = [];
		await refused(
			'dhcp.updateSettings',
			{ v6: { range_start: 'fd00::100' } },
			'another DHCP server for IPv6 runs in this network',
		);
		expect(
			await run('dhcp.updateSettings', { v4: { range_end: '192.168.1.210' } }),
		).toMatchObject({ changed: true });
		expect(
			await run('dhcp.updateSettings', {
				v6: { range_start: 'fd00::100' },
				skip_check: true,
			}),
		).toMatchObject({ v6: { range_start: 'fd00::100' } });
	});
	it('keeps the values of a range that were left out', async () => {
		expect(
			await run('dhcp.updateSettings', { v4: { range_end: '192.168.1.220' } }),
		).toMatchObject({ v4: { ...DHCP.v4, range_end: '192.168.1.220' } });
	});
	it('needs an interface and a range', async () => {
		state['/dhcp/status'] = {
			...DHCP,
			interface_name: '',
			v4: { gateway_ip: '', range_start: '' },
		};
		await refused(
			'dhcp.updateSettings',
			{ enabled: true },
			'interface_name is needed',
		);
		await refused(
			'dhcp.updateSettings',
			{ enabled: true, interface_name: 'eth0' },
			'v4 with gateway_ip',
		);
		await refused(
			'dhcp.addStaticLease',
			{ mac: '00:20:e0:3b:13:aa', ip: '192.168.1.51' },
			'no range yet',
		);
	});
	it('puts the old settings back when the server does not start with the new ones', async () => {
		state['/dhcp/status'] = { ...DHCP, enabled: true };
		const START = { interface_name: 'eth9', skip_check: true };
		changes['POST /dhcp/set_config'] = (body) => (
			merge('/dhcp/status')(body),
			body.interface_name === 'eth9'
				? no(
						400,
						'enabling dhcp: starting dhcp server: dhcpv4: finding interface eth9 by name',
					)
				: undefined
		);
		await unclear(
			'dhcp.updateSettings',
			START,
			'could not start with these settings. Those from before were put back, and it is running again',
		);
		expect(state['/dhcp/status']).toEqual({ ...DHCP, enabled: true });
		state['/dhcp/status'] = DHCP;
		await unclear(
			'dhcp.updateSettings',
			{ ...START, enabled: true },
			'and it is off as before',
		);
		state['/dhcp/status'] = { ...DHCP, enabled: true };
		changes['POST /dhcp/set_config'] = (body) => (
			merge('/dhcp/status')(body),
			no(500, 'enabling dhcp: checking static ip: x')
		);
		await unclear(
			'dhcp.updateSettings',
			START,
			`could not be put back, so DEVICES GET NO ADDRESSES NOW. Before: ${JSON.stringify({ enabled: true, interface_name: 'eth0', v4: DHCP.v4 })}`,
		);
		// Here it stops before anything is saved.
		changes['POST /dhcp/set_config'] = () =>
			no(400, 'bad dhcpv4 configuration: x');
		state['/dhcp/status'] = DHCP;
		expect(
			await thrown('dhcp.updateSettings', {
				v4: { range_end: '192.168.1.220' },
			}),
		).toMatchObject({ status: 400 });
	});
	it('names the fixed addresses that a new network would lose', async () => {
		const [laptop] = DHCP.static_leases;
		state['/dhcp/status'] = {
			...DHCP,
			static_leases: [
				laptop,
				{ mac: '00:20:e0:3b:13:aa', ip: '192.168.1.140', hostname: '' },
				{ mac: '00:20:e0:3b:13:ab', ip: '192.168.1.141', hostname: 'nas' },
			],
		};
		const v4 = {
			gateway_ip: '192.168.2.1',
			range_start: '192.168.2.100',
			range_end: '192.168.2.200',
		};
		await refused(
			'dhcp.updateSettings',
			{ v4 },
			'3 of the fixed addresses are not in the new network and would be lost for good: 192.168.1.50 (laptop), 192.168.1.140 (00:20:e0:3b:13:aa), 192.168.1.141 (nas). Give drop_static_leases true',
		);
		await refused(
			'dhcp.updateSettings',
			{
				v4: {
					gateway_ip: '192.168.1.129',
					subnet_mask: '255.255.255.128',
					range_start: '192.168.1.200',
				},
			},
			'1 of the fixed addresses is not in the new network and would be lost for good: 192.168.1.50 (laptop).',
		);
		expect(
			await run('dhcp.updateSettings', {
				v4: { subnet_mask: '255.255.254.0' },
			}),
		).toMatchObject({ changed: true });
		expect(
			await run('dhcp.updateSettings', { v4, drop_static_leases: true }),
		).toMatchObject({ changed: true });
		expect(sent().at(-1)!.body).not.toHaveProperty('drop_static_leases');
		expect(taken('dhcp.updateSettings', { drop_static_leases: true })).toBe(
			false,
		);
	});
	it('finds a fixed address by its MAC address, however it is written', async () => {
		expect(
			await run('dhcp.updateStaticLease', {
				mac: '00-20-E0-3B-13-AF',
				ip: '192.168.1.60',
			}),
		).toEqual({
			mac: '00:20:e0:3b:13:af',
			ip: '192.168.1.60',
			hostname: 'laptop',
			changed: true,
		});
		expect(
			await run('dhcp.addStaticLease', {
				mac: '00:20:E0:3B:13:AF',
				ip: '192.168.1.60',
				hostname: 'laptop',
			}),
		).toMatchObject({ changed: false });
		await expect(
			failure('dhcp.addStaticLease', {
				mac: '00:20:e0:3b:13:af',
				ip: '192.168.1.70',
			}),
		).resolves.toContain('Use dhcp.updateStaticLease');
		expect(
			await run('dhcp.removeStaticLease', { mac: '00:20:e0:3b:13:af' }),
		).toBeNull();
	});
});

describe('queries and statistics', () => {
	it('sends the settings back that were left out, in milliseconds', async () => {
		expect(
			await run('queries.updateSettings', { interval_hours: 720 }),
		).toEqual({
			enabled: true,
			interval_hours: 720,
			anonymize_client_ip: false,
			ignored: ['*.lan'],
			ignored_enabled: true,
			changed: true,
		});
		expect(wrote()).toEqual([
			{
				at: 'PUT /querylog/config/update',
				body: {
					enabled: true,
					interval: 2_592_000_000,
					anonymize_client_ip: false,
					ignored: ['*.lan'],
					ignored_enabled: true,
				},
			},
		]);
	});
	it('refuses names to leave out while they do not count', async () => {
		await refused(
			'stats.updateSettings',
			{ ignored: ['*.lan'] },
			'only counts with ignored_enabled true',
		);
	});
	it('gives queries without the parts for the web page, and hides the key of an upstream server', async () => {
		state['/querylog'] = {
			oldest: '2027-01-01T00:00:00Z',
			data: [
				{
					time: '2027-01-01T00:00:00Z',
					client: '10.0.0.11',
					client_info: {
						name: 'Phone',
						whois: {},
						disallowed: false,
						disallowed_rule: 'x',
					},
					question: { class: 'IN', name: 'example.org', type: 'A' },
					elapsedMs: '1.5',
					upstream: 'https://dns.nextdns.io:443/abc123',
					rules: [],
					reason: 'NotFilteredNotFound',
					status: 'NOERROR',
					cached: false,
					answer_dnssec: false,
				},
			],
		};
		expect(
			await run('queries.list', { reason: ['FilteredBlackList', 'Rewrite'] }),
		).toEqual({
			older_than: '2027-01-01T00:00:00Z',
			queries: [
				{
					time: '2027-01-01T00:00:00Z',
					client: '10.0.0.11',
					client_name: 'Phone',
					name: 'example.org',
					type: 'A',
					elapsed_ms: 1.5,
					upstream: 'https://dns.nextdns.io:443/[hidden]',
					reason: 'NotFilteredNotFound',
					status: 'NOERROR',
					cached: false,
					answer_dnssec: false,
				},
			],
		});
		expect(calls[0]?.query).toBe(
			'?reason=FilteredBlackList&reason=Rewrite&limit=50',
		);
	});
	it('ranks with names and numbers', async () => {
		state['/stats'] = {
			num_dns_queries: 3,
			top_queried_domains: [{ 'example.org': 2 }, { 'example.com': 1 }],
			top_clients: [],
			top_blocked_domains: [],
			top_upstreams_responses: [{ 'https://dns.nextdns.io:443/abc123': 3 }],
			top_upstreams_avg_time: [{ 'https://dns.nextdns.io:443/abc123': 0.1 }],
		};
		expect(await run('stats.get', { top: 1, recent_hours: 2 })).toMatchObject({
			top_queried_domains: [{ name: 'example.org', count: 2 }],
			top_upstreams_responses: [
				{ name: 'https://dns.nextdns.io:443/[hidden]', count: 3 },
			],
			top_upstreams_avg_time: [
				{ name: 'https://dns.nextdns.io:443/[hidden]', seconds: 0.1 },
			],
		});
		expect(calls[0]?.query).toBe('?recent=7200000');
	});
});

test('never gives the key of the certificate', async () => {
	state['/tls/status'] = {
		enabled: true,
		server_name: 'dns.example.org',
		private_key: 'SECRET',
		certificate_chain: 'CERT',
		private_key_path: '/etc/key',
		certificate_path: '/etc/cert',
		private_key_saved: true,
		not_before: '0001-01-01T00:00:00Z',
		not_after: '2027-05-01T10:47:32Z',
		valid_cert: true,
		valid_chain: true,
		valid_key: true,
		valid_pair: true,
		force_https: false,
		port_https: 443,
		port_dns_over_tls: 853,
		port_dns_over_quic: 853,
		port_dnscrypt: 0,
		serve_plain_dns: true,
		dns_names: null,
	};
	const reply = await run('encryption.getStatus');
	expect(reply).toMatchObject({
		enabled: true,
		not_after: '2027-05-01T10:47:32Z',
	});
	expect(JSON.stringify(reply)).not.toMatch(/SECRET|CERT|\/etc|0001/);
});

test('tells a refused login from an address that is shut out', async () => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => no(401, ''));
	const message = await failure('server.getStatus');
	expect(message).toContain(
		'the user name or the password was refused. After five wrong tries',
	);
	expect(message).not.toContain('fixture-pass');
});

describe('replies that are not what they should be', () => {
	const READS: [Id, string, object?][] = [
		['server.getStatus', '/status'],
		['server.checkForUpdate', '/version.json'],
		['filtering.getSettings', '/filtering/status'],
		['filtering.checkDomain', '/filtering/check_host', { name: 'example.org' }],
		['lists.list', '/filtering/status'],
		['rules.list', '/filtering/status'],
		['services.list', '/blocked_services/all'],
		['services.getBlocked', '/blocked_services/get'],
		['rewrites.list', '/rewrite/list'],
		['clients.list', '/clients'],
		['clients.listSeen', '/clients'],
		['clients.find', '/clients/search', { ids: ['10.0.0.9'] }],
		['dns.getSettings', '/dns_info'],
		['dhcp.getStatus', '/dhcp/status'],
		['dhcp.listInterfaces', '/dhcp/interfaces'],
		['queries.list', '/querylog'],
		['queries.getSettings', '/querylog/config'],
		['stats.get', '/stats'],
		['stats.getSettings', '/stats/config'],
		['encryption.getStatus', '/tls/status'],
	];
	it.each(READS)(
		'is an error and no empty answer: %s',
		async (id, path, args = {}) => {
			for (const odd of [
				null,
				7,
				'text',
				...(id === 'rewrites.list' || id === 'clients.find'
					? [{}]
					: [[], ...(id === 'dhcp.listInterfaces' ? [{ eth0: null }] : [{}])]),
			]) {
				state[path] = odd;
				changes[`POST ${path}`] = () => JSON.stringify(odd);
				expect(await thrown(id, args)).toMatchObject({
					status: 502,
					body: { message: 'the answer could not be read.' },
				});
			}
		},
	);
	it.each<[Id, string, object]>([
		['dns.getSettings', '/dns_info', { upstream_dns: '9.9.9.9' }],
		['dns.getSettings', '/dns_info', { fallback_dns: [{}] }],
		['stats.get', '/stats', { top_clients: 'x' }],
		['services.getBlocked', '/blocked_services/get', { ids: {} }],
		['services.getBlocked', '/blocked_services/get', { schedule: 'x' }],
		[
			'clients.list',
			'/clients',
			{ clients: [{ ...PHONE, ids: '10.0.0.11', tags: 7 }] },
		],
		['queries.list', '/querylog', { data: [null] }],
		['filtering.getSettings', '/filtering/status', { user_rules: 'x' }],
	])('also in a part of it: %s %s %j', async (id, path, part) => {
		state['/stats'] = {
			top_queried_domains: [],
			top_blocked_domains: [],
			top_clients: [],
			top_upstreams_responses: [],
			top_upstreams_avg_time: [],
		};
		expect(await run(id)).toBeTruthy();
		state[path] = { ...state[path], ...part };
		expect(await thrown(id)).toMatchObject({ status: 502 });
	});
	it('takes null for an empty list, as the server gives it', async () => {
		state['/dns_info'] = {
			...DNS,
			fallback_dns: null,
			local_ptr_upstreams: null,
		};
		expect(await run('dns.getSettings')).toMatchObject({
			fallback_dns: [],
			local_ptr_upstreams: [],
		});
		state['/clients'] = { clients: null, auto_clients: null };
		expect([await run('clients.list'), await run('clients.listSeen')]).toEqual([
			{ total: 0, clients: [] },
			{ total: 0, clients: [] },
		]);
		state['/dhcp/interfaces'] = {};
		expect(await run('dhcp.listInterfaces')).toEqual({ interfaces: [] });
	});
	it('changes nothing when the present values cannot be read, and says when a change went out before', async () => {
		state['/dns_info'] = { ...DNS, upstream_dns: '9.9.9.9' };
		await refused(
			'dns.updateSettings',
			{ upstream_dns: ['1.1.1.1'] },
			'the current values could not be read',
		);
		state['/access/list'] = {
			allowed_clients: null,
			disallowed_clients: null,
			blocked_hosts: [],
		};
		changes['POST /access/set'] = () =>
			void (state['/access/list'] = {
				allowed_clients: 'x',
				disallowed_clients: null,
				blocked_hosts: [],
			});
		await unclear(
			'access.updateSettings',
			{ blocked_hosts: ['version.bind'] },
			'this was accepted, but the current values could not be read',
		);
	});
});

test('declares the names that other operations need', async () => {
	state['/access/list'] = {
		allowed_clients: ['10.0.0.5'],
		disallowed_clients: null,
		blocked_hosts: [],
	};
	const access = outputs['access.getSettings'].parse(
		await run('access.getSettings'),
	);
	const allowed: (string | number)[] | null | undefined =
		access.allowed_clients;
	const name: string | number | null | undefined = outputs[
		'encryption.getStatus'
	].parse(await run('encryption.getStatus')).server_name;
	expect([allowed, name]).toEqual([['10.0.0.5'], 'dns.example.org']);
	expect([
		outputs['access.getSettings'].safeParse({
			...access,
			disallowed_clients: 7,
		}).success,
		outputs['encryption.getStatus'].safeParse({
			enabled: true,
			server_name: {},
		}).success,
	]).toEqual([false, false]);
});
