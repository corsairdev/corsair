import { BlockList, isIP, SocketAddress } from 'node:net';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { fitsEveryName, isComment, isUnreadable } from './rules';
import type { Loose } from './shapes';
import {
	certificate,
	client,
	dhcp,
	dns,
	filterList,
	given,
	hours,
	isHidden,
	isRecord,
	list,
	open,
	query,
	record,
	schedule,
	settings,
	stats,
	strings,
	tidy,
	Unreadable,
	upstreamAddress,
} from './shapes';
import type { Problem, Raw, Route, Target } from './transport';
import { AdGuardHomeAPIError, fault, run } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/(control(\/.*)?|(login|index|install)\.html)$/, '')
			.replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;

const NO_START = 'the DHCP server could not start';
// AdGuard Home says what is wrong in a sentence, which can repeat an address with its secret. So it is told in our own words.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/url already exists/, 'there is a list with this address already'],
	[
		/Couldn't fetch filter|^Get "|dial tcp/,
		'the server could not read a list at this address. It has to give plain text with one rule on each line',
	],
	[
		/data is (HTML|binary)|non-printable|HTML, not plain text/i,
		'the address gives a web page or a file, not a list of rules',
	],
	[/got status code/, 'the address of the list answers with an error'],
	[
		/is invalid \(maybe|rule list|filter/i,
		'the server could not read rules at this address',
	],
	[/same name/, 'another client has this name'],
	[
		/another client .* uses the same/,
		'another client has one of these addresses or ids',
	],
	[/client already exists/i, 'there is a client with this name already'],
	[
		/setting id|bad ip, cidr, or clientid/,
		'one of the ids is not an IP address, a subnet, a MAC address or a ClientID',
	],
	[/invalid tag/, 'AdGuard Home does not know one of the tags'],
	[
		/invalid upstream servers|upstream servers:|fallback servers:/,
		'one of the upstream servers cannot be read',
	],
	[
		/not a bootstrap|checking bootstrap/,
		'a bootstrap server has to be given by its IP address',
	],
	[
		/unknown blocked-service/,
		'there is no such service. services.list shows them',
	],
	[/weekday|time zone/i, 'the times or the time zone cannot be read'],
	[/duplicated values/, 'something is listed twice'],
	[
		/clients intersect/,
		'a client cannot be allowed and shut out at the same time',
	],
	[
		/recent: /,
		'recent_hours is longer than statistics are kept. stats.getSettings shows for how long',
	],
	[
		/enabling dhcp|starting dhcp server|setting static ip|checking static ip/,
		`the settings were saved, but ${NO_START}`,
	],
	[
		/static lease already exists/,
		'this device or this address is in the list of fixed ones already',
	],
	[
		/does not contain the ip|invalid ip/i,
		'the address is not in the network of the DHCP server',
	],
	[
		/gateway/,
		'the gateway has to be in the same network and outside of the range, and nobody else can have its address',
	],
	[/range is too large|start is greater|range/, 'the range cannot be used'],
	[
		/hostname/,
		'another device has this host name, or it cannot be used as one',
	],
	[
		/ip address: |lease/,
		'another device has this address, or it cannot be used',
	],
	[
		/configuration must be complete|bad dhcpv[46]/,
		'the settings of the DHCP server are not complete',
	],
	[
		/no such network interface/,
		'the server has no such network interface. dhcp.listInterfaces shows them',
	],
];

// The body of a failed reply can be anything.
function problem(status: number, body: Raw): Problem {
	const { message } = Object(body);
	const said =
		typeof body === 'string'
			? body
			: typeof message === 'string'
				? message
				: '';
	return {
		text:
			status === 401
				? 'the user name or the password was refused. After five wrong tries AdGuard Home shuts the caller out for 15 minutes, and then refuses the right ones too'
				: SAYS.find(([says]) => says.test(said))?.[1],
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, username, key } = JSON.parse(resolved);
	const base = server(baseUrl);
	const login = Buffer.from(`${username}:${key}`).toString('base64');
	const target: Target = {
		base,
		headers: { Authorization: `Basic ${login}` },
		secrets: [key, login],
	};
	const tools = new Tools(id, (sent, route) =>
		run(id, { ...routes[id], ...route }, target, sent, problem),
	);
	const work = async () => {
		try {
			return tidy(await perform(id, args, tools));
		} catch (error) {
			throw error instanceof Unreadable ? tools.odd() : error;
		}
	};
	if (routes[id].riskLevel === 'read') return work();
	// Most changes send the settings of their kind back whole.
	return inTurn([JSON.stringify([base, id.split('.')[0]])], work);
}

/** Calls of one operation, and the checks that several of them need. */
class Tools {
	/** Whether something was changed already. From then on, a refusal must not look as if nothing was. */
	private changed = false;
	constructor(
		readonly id: Id,
		private readonly send: (sent: Loose, route: Partial<Route>) => Promise<Raw>,
	) {}

	/** Sends the operation itself, or another request for it. The reply is checked by the output schema after `send`. */
	call = async (sent: Loose, route: Partial<Route> = {}) => {
		try {
			const reply = await this.send(sent, route);
			if ((route.riskLevel ?? routes[this.id].riskLevel) !== 'read')
				this.changed = true;
			return reply;
		} catch (error) {
			if (this.changed && error instanceof ApiError)
				this.unsure(
					`the new values could not be read: ${String(record(error.body).message).replace(/\.$/, '')}`,
				);
			throw error;
		}
	};

	/** Refuses, or says what is wrong when the change went out already. */
	stop(why: string): never {
		if (this.changed) this.unsure(why);
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			400,
			`${why}.${riskLevel === 'read' ? '' : ' Nothing was changed.'}`,
		);
	}

	/** What the server sent cannot be read. */
	odd(): never {
		const { method, riskLevel } = routes[this.id];
		if (this.changed || riskLevel !== 'read')
			this.stop('the current values could not be read');
		throw fault(this.id, method, 502, 'the answer could not be read.');
	}

	/** A reply, or a part of it, with the fields that are always there. */
	fields(value: Raw, ...names: string[]): Loose {
		return isRecord(value) && names.every((name) => name in value)
			? value
			: this.odd();
	}

	/** The change went out, and nobody knows how it ended. */
	unsure(why: string): never {
		throw new AdGuardHomeAPIError(
			this.id,
			`this was accepted, but ${why}. Check the outcome before retrying.`,
		);
	}

	/** Reads something that a change depends on, or that the reply needs. */
	read(path: string) {
		return this.call(
			{},
			{
				method: 'GET',
				path: `/control${path}`,
				body: undefined,
				query: [],
				riskLevel: 'read',
			},
		);
	}

	/** Reads a record, and makes sure that the fields are there that would be sent back. */
	async record(path: string, ...names: string[]) {
		return this.fields(await this.read(path), ...names);
	}

	/** Reads a reply that is a list itself, which is never null. */
	replied(value: Raw) {
		return Array.isArray(value) ? list(value) : this.odd();
	}

	/** Reads a list. The server gives null for an empty one. */
	rows(value: Raw) {
		return value === undefined ? this.odd() : list(value);
	}

	/** Sends a change that the server answers with nothing, or with OK. */
	async done(body: Raw, route: Partial<Route> = {}) {
		const reply = await this.call(
			{ body },
			{ reply: 'text', accept: '*/*', whole: true, ...route },
		);
		if (!/^(OK)?\s*$/.test(String(reply)))
			this.unsure('its reply could not be read');
	}

	/**
	 * Looks first, sends a change only when it is needed, and looks again, because the
	 * server answers most changes with nothing.
	 */
	async settle(
		look: () => Promise<Loose>,
		isSo: (now: Loose) => boolean,
		change: (now: Loose) => Promise<void>,
	): Promise<Loose> {
		const now = await look();
		if (isSo(now)) return { ...now, changed: false };
		await change(now);
		const after = await look();
		if (!isSo(after)) this.unsure('it shows other values than those sent');
		return { ...after, changed: true };
	}
}

/** One value, whatever the order in it. The server leaves an empty one out, or gives null. */
function plain(value: Raw): Raw {
	if (Array.isArray(value))
		return value.map((one) => JSON.stringify(plain(one))).sort();
	if (!value || typeof value !== 'object') return value;
	return Object.entries(value)
		.filter(([, item]) => item !== null && item !== undefined && item !== '')
		.map(([name, item]) => [name, plain(item)])
		.sort(([a], [b]) => (String(a) < String(b) ? -1 : 1));
}
/** Whether the present values are those that were given. */
const holds = (wanted: Loose, now: Loose) =>
	Object.entries(given(wanted)).every(
		([name, value]) =>
			JSON.stringify(plain(value)) ===
			JSON.stringify(plain(now[name] ?? (Array.isArray(value) ? [] : ''))),
	);

const text = (value: Raw) => String(value ?? '').toLowerCase();
/** One page of what was read whole. */
function page<T>(
	all: T[],
	{ contains, offset = 0, limit = 100 }: Loose,
	words: (one: T) => Raw[],
) {
	const found =
		contains === undefined
			? all
			: all.filter((one) =>
					words(one).some((word) => text(word).includes(text(contains))),
				);
	return {
		total: found.length,
		items: found.slice(Number(offset), Number(offset) + Number(limit)),
	};
}

const MODES = { block: 'filters', allow: 'whitelist_filters' } as const;

/** All subscribed lists, each with its side. */
async function subscribed(tools: Tools) {
	const found = await tools.record(
		'/filtering/status',
		'filters',
		'whitelist_filters',
	);
	return Object.entries(MODES).flatMap(([type, name]) =>
		tools.rows(found[name]).map((one) => ({ type, one })),
	);
}

async function changeList(id: Id, args: Loose, tools: Tools) {
	const look = async () => {
		const found = (await subscribed(tools)).find(
			({ one }) => one.id === args.list_id,
		);
		return found ?? tools.stop('there is no such list. lists.list shows them');
	};
	const { type, one } = await look();
	const address = { url: one.url, whitelist: type === 'allow' };
	if (typeof one.url !== 'string')
		tools.stop('the address of the list could not be read');
	if (id === 'lists.delete') {
		const reply = await tools.call(address, { reply: 'text', accept: '*/*' });
		if (!/^OK\b/.test(String(reply)))
			tools.unsure('its reply could not be read');
		if ((await subscribed(tools)).some((left) => left.one.id === args.list_id))
			tools.unsure('the list is still there');
		return null;
	}
	const { list_id, ...wanted } = given(args);
	const { name, url, enabled } = one;
	const {
		one: _,
		type: __,
		changed,
		...after
	} = await tools.settle(
		async () => {
			const now = await look();
			return { ...now, ...now.one };
		},
		(now) => holds(wanted, now),
		() => tools.done({ ...address, data: { name, url, enabled, ...wanted } }),
	);
	return { ...filterList(type, after), changed };
}

async function addList({ type, url, name }: Loose, tools: Tools) {
	const find = async () =>
		(await subscribed(tools)).find(({ one }) => one.url === url);
	const known = await find();
	if (known) {
		if (known.type !== type)
			tools.stop(
				`this address is an ${known.type}list already`.replace(
					'an block',
					'a block',
				),
			);
		if (!known.one.enabled)
			tools.stop(
				`this list is there already and switched off. Use lists.update with list_id ${known.one.id} and enabled true`,
			);
		return { ...filterList(known.type, known.one), changed: false };
	}
	const reply = await tools.call(
		{ url, name: name ?? '', whitelist: type === 'allow' },
		{ reply: 'text', accept: '*/*' },
	);
	if (!/^OK\b/.test(String(reply))) tools.unsure('its reply could not be read');
	const made = await find();
	if (!made) return tools.unsure('the list does not show up');
	return { ...filterList(made.type, made.one), changed: true };
}

async function changeRules(id: Id, args: Loose, tools: Tools) {
	const look = async () => {
		const { user_rules } = await tools.record(
			'/filtering/status',
			'user_rules',
		);
		return strings(user_rules);
	};
	const now = await look();
	const rules = strings(args.rules);
	let wanted: string[];
	if (id === 'rules.add') {
		// The rule itself stays out of the error, as it can hold the address of a person.
		const which = (at: number) =>
			rules.length > 1 ? `rule ${at + 1} of ${rules.length}` : 'the rule';
		const wide = rules.findIndex(fitsEveryName);
		if (wide >= 0)
			tools.stop(
				rules[wide]!.startsWith('@@')
					? `${which(wide)} fits every name, so nothing would be blocked any more. protection.disable does that for a while`
					: `${which(wide)} fits every name, or none, so nobody could open anything. Add a domain, or $client= to keep it to one device`,
			);
		const unread = rules.findIndex(isUnreadable);
		if (unread >= 0)
			tools.stop(
				`${which(unread)} has a space in it, and AdGuard Home would save it without using it. Give one rule for each entry`,
			);
		const fresh = [...new Set(rules)].filter((rule) => !now.includes(rule));
		if (fresh.every(isComment) && !rules.every(isComment))
			return { added: [], total: now.length, changed: false };
		wanted = [...now, ...fresh];
	} else {
		const missing = rules.findIndex((rule) => !now.includes(rule));
		if (missing >= 0)
			tools.stop(
				`rule ${missing + 1} of ${rules.length} is not among your own rules. rules.list shows them`,
			);
		wanted = now.filter((rule) => !rules.includes(rule));
	}
	if (wanted.length === now.length)
		return {
			...(id === 'rules.add' ? { added: [] } : { removed: [] }),
			total: now.length,
			changed: false,
		};
	await tools.done({ rules: wanted });
	const after = await look();
	if (JSON.stringify(after) !== JSON.stringify(wanted))
		tools.unsure('the rules are not as they were sent');
	return {
		...(id === 'rules.add'
			? { added: wanted.slice(now.length) }
			: { removed: [...new Set(rules)] }),
		total: after.length,
		changed: true,
	};
}

async function changeServices(id: Id, args: Loose, tools: Tools) {
	const look = async () => {
		const { ids, schedule } = await tools.record(
			'/blocked_services/get',
			'ids',
			'schedule',
		);
		return { ids: strings(ids), schedule: record(schedule) };
	};
	const chosen = strings(args.services);
	const next = (now: Loose): Loose => {
		const ids = strings(now.ids);
		if (id === 'services.block')
			return { ids: [...new Set([...ids, ...chosen])], schedule: now.schedule };
		if (id === 'services.unblock')
			return {
				ids: ids.filter((one) => !chosen.includes(one)),
				schedule: now.schedule,
			};
		return {
			ids,
			schedule:
				args.schedule === null
					? { time_zone: record(now.schedule).time_zone }
					: schedule(args.schedule),
		};
	};
	const {
		ids,
		schedule: times,
		changed,
	} = await tools.settle(
		look,
		(now) => {
			const wanted = next(now);
			return (
				holds({ ids: wanted.ids }, now) &&
				JSON.stringify(open(wanted.schedule)) ===
					JSON.stringify(open(now.schedule))
			);
		},
		(now) => tools.done(next(now)),
	);
	return { services: ids, schedule: open(times), changed };
}

/** One name can be written with capitals and with a dot at its end. */
const name = (value: Raw) => text(value).replace(/\.$/, '');
const isRewrite = (domain: Raw, answer: Raw) => (one: Loose) =>
	name(one.domain) === name(domain) && text(one.answer) === text(answer);

async function changeRewrite(id: Id, args: Loose, tools: Tools) {
	const { domain, answer } = args;
	const all = async () => tools.replied(await tools.read('/rewrite/list'));
	const now = await all();
	const same = now.filter(isRewrite(domain, answer));
	const [found] = same;
	if (id === 'rewrites.add') {
		const enabled = args.enabled ?? true;
		if (found && found.enabled !== enabled)
			tools.stop(
				'this rewrite is there already. Use rewrites.update to switch it on or off',
			);
		if (found) return { ...found, changed: false };
		await tools.done({ domain: name(domain), answer, enabled });
		const made = (await all()).find(isRewrite(domain, answer));
		return made
			? { ...made, changed: true }
			: tools.unsure('the rewrite does not show up');
	}
	if (!found)
		return tools.stop('there is no such rewrite. rewrites.list shows them');
	const target = { domain: found.domain, answer: found.answer };
	if (id === 'rewrites.delete') {
		await tools.done(target);
		if ((await all()).some(isRewrite(domain, answer)))
			tools.unsure('the rewrite is still there');
		return null;
	}
	if (same.length > 1)
		tools.stop(
			'this rewrite is there more than once. rewrites.delete removes all of them, and rewrites.add makes one again',
		);
	const update = {
		domain:
			args.new_domain === undefined ? found.domain : name(args.new_domain),
		answer: args.new_answer ?? found.answer,
		enabled: args.enabled ?? found.enabled,
	};
	if (holds(update, found)) return { ...found, changed: false };
	const isNew = isRewrite(update.domain, update.answer);
	if (!isNew(found) && now.some(isNew))
		tools.stop('there is a rewrite with this name and answer already');
	await tools.done({ target, update });
	const after = (await all()).find(isNew);
	return after && holds(update, after)
		? { ...after, changed: true }
		: tools.unsure('the rewrite is not as it was sent');
}

/** An address that was read with a hidden part stands for the one that is saved. Everything else goes out as it was given. */
function whole(value: Raw, saved: string[], tools: Tools) {
	return strings(value).map((address, at) => {
		if (!isHidden(address)) return address;
		const [one, ...others] = [
			...new Set(saved.filter((known) => upstreamAddress(known) === address)),
		];
		return one !== undefined && !others.length
			? one
			: tools.stop(
					`address ${at + 1} has [hidden] in it and stands for ${one === undefined ? 'none' : 'more than one'} of the saved ones. Give the whole address`,
				);
	});
}

const TEST = {
	method: 'POST',
	path: '/control/test_upstream_dns',
	body: 'json',
	whole: true,
	riskLevel: 'read',
} as const;
const isNote = (address: string) => address.trim().startsWith('#');

/** Refuses upstream servers that do not answer, because names could then not be resolved any more. */
async function answering(
	addresses: string[],
	known: string[],
	bootstrap: string[],
	tools: Tools,
) {
	const fresh = addresses.filter((one) => !isNote(one) && !known.includes(one));
	if (!fresh.length) return;
	const reply = record(
		await tools.call(
			{ body: { upstream_dns: fresh, bootstrap_dns: bootstrap } },
			TEST,
		),
	);
	const answers = Object.values(reply);
	if (!answers.length && !fresh.every((one) => /\]\s*#\s*$/.test(one)))
		tools.stop(
			'it could not be tested whether the new upstream servers answer',
		);
	const bad = answers.filter((one) => one !== 'OK').length;
	if (bad)
		tools.stop(
			`${bad} of the ${fresh.length} new upstream servers cannot be read or do not answer. dns.testUpstreams tells which`,
		);
}

const HERE = new BlockList();
HERE.addSubnet('127.0.0.0', 8, 'ipv4');
HERE.addAddress('0.0.0.0', 'ipv4');
HERE.addAddress('::1', 'ipv6');
HERE.addAddress('::', 'ipv6');
const within = (net: BlockList, address: string) =>
	isIP(address) > 0 &&
	net.check(address, isIP(address) === 6 ? 'ipv6' : 'ipv4');
/** Addresses of the server itself. One can have the name of its interface at the end, and a port when that is not 53. */
const ownAddresses = (value: Raw) =>
	strings(value).map((one) =>
		idOf(
			one
				.replace(/^\[(.*)\]:\d+$/, '$1')
				.replace(/^([\d.]+):\d+$/, '$1')
				.replace(/%.*/, ''),
		),
	);

/** The setting with the port on which AdGuard Home answers itself, for each kind of address, and the usual port of that kind. */
const LISTENERS: Record<string, [own: string, usual: number]> = {
	udp: ['dns_port', 53],
	tcp: ['dns_port', 53],
	tls: ['port_dns_over_tls', 853],
	quic: ['port_dns_over_quic', 853],
	https: ['port_https', 443],
	h3: ['port_https', 443],
};
/** The servers of one entry, which can begin with the domains that it is for. */
function servers(entry: string) {
	const [, domains, rest = ''] = /^\s*(\[\/[^\]]*\])?(.*)$/s.exec(entry) ?? [];
	return rest
		.split(/\s+/)
		.filter((one) => one && one !== '#')
		.map((address) => {
			const [, scheme = 'udp', name = '', given] = isIP(address)
				? [, , address]
				: (/^(?:([a-z\d+]+):\/\/)?(?:[^/?#]*@)?(\[[^\]]*\]|[^:/?#]*)(?::(\d+))?/i.exec(
						address,
					) ?? []);
			const [own, port] = LISTENERS[scheme.toLowerCase()] ?? [];
			return {
				address,
				host: idOf(name.replace(/^\[|\]$/g, '')).replace(/\.$/, ''),
				port: Number(given ?? port),
				own,
				forAll: !domains,
			};
		});
}

/**
 * Whether a server asks AdGuard Home itself, as many routers do. Names would then go round in a circle. It is
 * asked for a name that nobody has asked for before, so no stored answer can hide the circle, and AdGuard Home has the name in its query log then.
 */
async function asksBack(address: string, at: number, tools: Tools) {
	const fresh = `fresh-${Date.now()}-${at}.example.com`;
	const said = Object.values(
		record(
			await tools.call(
				{ body: { upstream_dns: [fresh], bootstrap_dns: [address] } },
				TEST,
			),
		),
	);
	const { data } = record(
		await tools.call(
			{ search: fresh, limit: 1 },
			{
				method: 'GET',
				path: '/control/querylog',
				body: undefined,
				query: ['search', 'limit'],
				riskLevel: 'read',
			},
		),
	);
	return {
		seen: list(data).length > 0,
		silent: said.some((one) => String(one).includes('resolving hostname')),
	};
}
/** Those that can be asked alone: given by IP address, and for all names. */
const alone = (entries: string[]) =>
	entries
		.flatMap(servers)
		.filter(({ host, forAll }) => forAll && isIP(host))
		.map(({ address }) => address);

/** Refuses AdGuard Home as its own upstream server, directly or through another one, which its own test takes for one that answers. Gives those that answer. */
async function noCircle(entries: string[], tools: Tools) {
	const fresh = entries.filter((one) => !isNote(one));
	if (!fresh.length) return [];
	const [{ dns_addresses, dns_port }, { enabled, server_name, ...encrypted }] =
		await Promise.all([
			tools.record('/status', 'dns_addresses', 'dns_port'),
			tools.record('/tls/status', 'enabled'),
		]);
	const own = ownAddresses(dns_addresses);
	const ports: Loose = { ...(enabled === true && encrypted), dns_port };
	// Another resolver can run on the same machine, on a port of its own. The name in the certificate is the one of AdGuard Home.
	const itself = ({
		host,
		port,
		own: listener = '',
	}: ReturnType<typeof servers>[number]) =>
		(host !== '' && host === name(server_name)) ||
		((host === 'localhost' || within(HERE, host) || own.includes(host)) &&
			port === ports[listener]);
	const circle =
		'so names would go round in a circle and nobody could open anything any more';
	if (fresh.flatMap(servers).some(itself))
		tools.stop(`one of these servers is AdGuard Home itself, ${circle}`);
	const asked = alone(fresh);
	const found = await Promise.all(
		asked.map((one, at) => asksBack(one, at, tools)),
	);
	const at = found.findIndex(({ seen }) => seen);
	if (at >= 0)
		tools.stop(
			`${asked[at]} asks AdGuard Home itself, as a router often does, ${circle}. Give a server on the internet, or set another DNS server in the router first`,
		);
	return asked.filter((_, one) => !found[one]!.silent);
}

const together = (names: string[], wanted: Loose, now: Loose): Loose =>
	names.some((name) => wanted[name] !== undefined)
		? Object.fromEntries(names.map((name) => [name, wanted[name] ?? now[name]]))
		: {};

/** Whether the new servers answer with the new settings too. */
async function stillAnswering(
	added: string[][],
	asked: string[],
	after: Loose,
	tools: Tools,
) {
	const [upstream = [], fallback = [], bootstrap = []] = added;
	const names = [
		...(bootstrap.length ? strings(after.upstream_dns) : upstream),
		...fallback,
	].filter((one) => !isNote(one));
	try {
		const [reply, ...alike] = await Promise.all([
			names.length
				? tools.call(
						{
							body: {
								upstream_dns: names,
								bootstrap_dns: strings(after.bootstrap_dns),
							},
						},
						TEST,
					)
				: {},
			...asked.map((one, at) => asksBack(one, at, tools)),
		]);
		return (
			Object.values(record(reply)).every((one) => one === 'OK') &&
			!alike.some(({ seen, silent }) => seen || silent)
		);
	} catch {
		return false;
	}
}

async function changeDns(args: Loose, tools: Tools) {
	const now = await tools.record(
		'/dns_info',
		'upstream_dns',
		'bootstrap_dns',
		'blocking_mode',
		'cache_ttl_min',
		'cache_ttl_max',
		'cache_size',
	);
	const wanted = given(args);
	const LISTS = [
		'upstream_dns',
		'bootstrap_dns',
		'fallback_dns',
		'local_ptr_upstreams',
	];
	const saved = LISTS.flatMap((name) => strings(now[name]));
	for (const name of LISTS)
		if (wanted[name] !== undefined)
			wanted[name] = whole(wanted[name], saved, tools);
	// A router can be there for the names of devices already, and still make a circle as an upstream server.
	const added = ['upstream_dns', 'fallback_dns', 'bootstrap_dns'].map((name) =>
		strings(wanted[name]).filter((one) => !strings(now[name]).includes(one)),
	);
	const next: Loose = {
		...wanted,
		// The server takes the ones left out of these groups for empty, or checks each of them alone.
		...together(
			['blocking_mode', 'blocking_ipv4', 'blocking_ipv6'],
			wanted,
			now,
		),
		...together(['cache_ttl_min', 'cache_ttl_max'], wanted, now),
		...together(['cache_enabled', 'cache_size'], wanted, now),
		...together(['edns_cs_use_custom', 'edns_cs_custom_ip'], wanted, now),
		...together(
			['use_private_ptr_resolvers', 'local_ptr_upstreams'],
			wanted,
			now,
		),
	};
	const after = { ...now, ...next };
	if (wanted.upstream_dns !== undefined) {
		if (now.upstream_dns_file)
			tools.stop(
				'the upstream servers of this AdGuard Home come from a file on the server, which wins over these',
			);
		if (
			!strings(wanted.upstream_dns).some(
				(one) => !isNote(one) && !one.trim().startsWith('[/'),
			)
		)
			tools.stop(
				'there has to be one upstream server for all names, not only for some domains',
			);
	}
	if (
		after.blocking_mode === 'custom_ip' &&
		!(after.blocking_ipv4 && after.blocking_ipv6)
	)
		tools.stop('blocking_mode custom_ip needs blocking_ipv4 and blocking_ipv6');
	if (
		after.blocking_mode !== 'custom_ip' &&
		(wanted.blocking_ipv4 ?? wanted.blocking_ipv6) !== undefined
	)
		tools.stop(
			'blocking_ipv4 and blocking_ipv6 only count with blocking_mode custom_ip',
		);
	if (
		Number(after.cache_ttl_max) > 0 &&
		Number(after.cache_ttl_min) > Number(after.cache_ttl_max)
	)
		tools.stop(
			`cache_ttl_min ${after.cache_ttl_min} would be above cache_ttl_max ${after.cache_ttl_max}, and the DNS server could not start`,
		);
	if (after.cache_enabled && !(Number(after.cache_size) > 0))
		tools.stop('the cache needs a cache_size');
	if (after.edns_cs_use_custom && !after.edns_cs_custom_ip)
		tools.stop('edns_cs_use_custom needs edns_cs_custom_ip');
	if (wanted.edns_cs_custom_ip !== undefined && !after.edns_cs_use_custom)
		tools.stop('edns_cs_custom_ip only counts with edns_cs_use_custom true');
	const asked = await noCircle(added.flat(), tools);
	await answering(
		[...strings(wanted.upstream_dns), ...strings(wanted.fallback_dns)],
		saved,
		strings(after.bootstrap_dns),
		tools,
	);
	// With a new bootstrap server, those that have a name have to be found through it.
	if (
		wanted.bootstrap_dns !== undefined &&
		!holds({ bootstrap_dns: wanted.bootstrap_dns }, now)
	)
		await answering(
			strings(after.upstream_dns),
			[],
			strings(after.bootstrap_dns),
			tools,
		);
	const before: Loose = Object.fromEntries(
		Object.keys(next).map((name) => [
			name,
			LISTS.includes(name) ? strings(now[name]) : now[name],
		]),
	);
	const back = async (why: string): Promise<never> => {
		const isBack = await tools
			.done(before)
			.then(
				async () =>
					holds(before, await tools.record('/dns_info', 'upstream_dns')) &&
					(await tools.record('/status', 'running')).running === true,
			)
			.catch(() => false);
		return tools.unsure(
			`${why}. The settings from before ${isBack ? 'were put back' : `could not be put back, so NOBODY MAY BE ABLE TO OPEN ANYTHING now. Before: ${upstreamAddress(JSON.stringify(before))}`}`,
		);
	};
	const result = await tools.settle(
		() => tools.record('/dns_info', 'upstream_dns'),
		(present) => holds(wanted, present),
		() =>
			tools.done(next).catch((error) => {
				// The server saves first and starts again then, and a fault in that stops it for the whole network.
				if (error instanceof ApiError && error.status >= 500)
					return back(
						'the server had a fault while it started with these settings',
					);
				throw error;
			}),
	);
	if (result.changed && !(await stillAnswering(added, asked, after, tools)))
		await back(
			'afterwards the new servers did not answer any more, as it happens when one of them asks AdGuard Home itself',
		);
	// The server saves the settings before it starts with them, so they can be there without a DNS server.
	const { running } = await tools.record('/status', 'running');
	if (running !== true)
		tools.stop(
			`${result.changed ? '' : 'the settings are so already, but '}the DNS server is not running now. Look into the log of AdGuard Home`,
		);
	return dns(result);
}

async function testUpstreams(args: Loose, tools: Tools) {
	const now = await tools.record('/dns_info', 'upstream_dns', 'bootstrap_dns');
	const saved = ['upstream_dns', 'fallback_dns', 'local_ptr_upstreams'].flatMap(
		(name) => strings(now[name]),
	);
	const reply = await tools.call(
		{
			body: {
				upstream_dns: whole(args.upstream_dns, saved, tools),
				bootstrap_dns: args.bootstrap_dns ?? strings(now.bootstrap_dns),
			},
		},
		{ whole: true },
	);
	return {
		results: Object.entries(tools.fields(reply)).map(([address, said]) => ({
			address: upstreamAddress(address),
			answers: said === 'OK',
			...(said !== 'OK' && {
				problem: upstreamAddress(String(said)).slice(0, 300),
			}),
		})),
	};
}

const RANKINGS = [
	'top_queried_domains',
	'top_blocked_domains',
	'top_clients',
	'top_upstreams_responses',
	'top_upstreams_avg_time',
];
const OWN = [
	'filtering_enabled',
	'safebrowsing_enabled',
	'parental_enabled',
	'safe_search',
];
const ENGINES = [
	'bing',
	'duckduckgo',
	'ecosia',
	'google',
	'pixabay',
	'yandex',
	'youtube',
];
const every = (value: boolean) =>
	Object.fromEntries(ENGINES.map((engine) => [engine, value]));

/** An id as the server writes it: small letters, MAC addresses with colons, IPv6 addresses in their short form. Versions differ on a MAC address with nothing between the letters: a MAC address, or a ClientID. */
function idOf(value: Raw, bare = false) {
	const [, asked = '', rest = ''] = /^([^/%]*)(.*)$/s.exec(text(value)) ?? [];
	const mac =
		/^([\da-f]{2}[:-]){5,}[\da-f]{2}$|^([\da-f]{4}\.){2,}[\da-f]{4}$/.test(
			asked,
		) ||
		(bare && /^([\da-f]{12}|[\da-f]{16}|[\da-f]{40})$/.test(asked));
	const address = mac
		? asked.replace(/[:.-]/g, '').replace(/..(?=.)/g, '$&:')
		: asked;
	return (
		(isIP(address) === 6
			? new SocketAddress({ address, family: 'ipv6' }).address
			: address) + rest
	);
}
const comparable = ({ ids, ...rest }: Loose, bare = false): Loose => ({
	...rest,
	...(ids !== undefined && {
		ids: [...new Set(strings(ids).map((one) => idOf(one, bare)))],
	}),
});

async function changeClient(id: Id, args: Loose, tools: Tools) {
	const all = async () =>
		tools.rows((await tools.record('/clients', 'clients')).clients);
	const find = async (wanted: Raw) =>
		(await all()).find((one) => one.name === wanted);
	const found = await find(args.name);
	if (id === 'clients.add' && found)
		tools.stop('there is a client with this name already. Use clients.update');
	if (id !== 'clients.add' && !found)
		tools.stop('there is no client with this name. clients.list shows them');
	if (id === 'clients.delete') {
		await tools.done({ name: args.name });
		if (await find(args.name)) tools.unsure('the client is still there');
		return null;
	}
	const {
		new_name,
		blocked_services_schedule,
		safe_search,
		upstreams,
		...rest
	} = given(args);
	const before: Loose = found ?? {
		use_global_settings: true,
		use_global_blocked_services: true,
		filtering_enabled: false,
		safebrowsing_enabled: false,
		parental_enabled: false,
		safe_search: { enabled: false, ...every(true) },
		blocked_services: [],
		blocked_services_schedule: { time_zone: 'Local' },
		upstreams: [],
		tags: [],
		ignore_querylog: false,
		ignore_statistics: false,
		upstreams_cache_enabled: false,
		upstreams_cache_size: 0,
	};
	if (
		found &&
		!['use_global_settings', 'use_global_blocked_services', 'ids'].every(
			(name) => name in found,
		)
	)
		tools.stop('the current values could not be read');
	const saved = strings(before.upstreams);
	const wanted: Loose = {
		...rest,
		...(new_name !== undefined && { name: new_name }),
		...(blocked_services_schedule !== undefined && {
			blocked_services_schedule: schedule(blocked_services_schedule),
		}),
		...(safe_search !== undefined && {
			safe_search: {
				...record(before.safe_search),
				...given(record(safe_search)),
			},
		}),
		...(upstreams !== undefined && {
			upstreams: whole(upstreams, saved, tools),
		}),
	};
	const data: Loose = { ...before, ...wanted };
	if (data.use_global_settings) {
		if (OWN.some((name) => wanted[name] !== undefined))
			tools.stop(`${OWN.join(', ')} only count with use_global_settings false`);
	} else if (
		before.use_global_settings &&
		wanted.filtering_enabled === undefined
	)
		tools.stop(
			'with use_global_settings false, give filtering_enabled too. Without it, no list and no rule would work for this client',
		);
	if (
		data.use_global_blocked_services &&
		(wanted.blocked_services ?? wanted.blocked_services_schedule) !== undefined
	)
		tools.stop(
			'blocked_services and their schedule only count with use_global_blocked_services false',
		);
	if (found && holds(comparable(wanted), comparable(found)))
		return { ...client(found), changed: false };
	if (upstreams !== undefined) {
		const { bootstrap_dns } = await tools.record('/dns_info', 'bootstrap_dns');
		await noCircle(
			strings(wanted.upstreams).filter((one) => !saved.includes(one)),
			tools,
		);
		await answering(
			strings(wanted.upstreams),
			saved,
			strings(bootstrap_dns),
			tools,
		);
	}
	await tools.done(id === 'clients.add' ? data : { name: args.name, data });
	const after = await find(data.name);
	if (!after || !holds(comparable(wanted, true), comparable(after, true)))
		return tools.unsure('the client is not as it was sent');
	return { ...client(after), changed: true };
}

const PRIVATE = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;
/** A net that holds a great part of all addresses, all of a private range, or the server itself, and so the network it serves. */
function isWide(net: string, own: string[]) {
	const [address = '', length] = net.split('/');
	if (length === undefined) return false;
	const bits = Number(length);
	const kind = address.includes(':') ? 'ipv6' : 'ipv4';
	if (bits < (kind === 'ipv6' ? 32 : PRIVATE.test(address) ? 17 : 8))
		return true;
	const inside = new BlockList();
	inside.addSubnet(address, bits, kind);
	return own.some(
		(one) => one.includes(':') === (kind === 'ipv6') && inside.check(one, kind),
	);
}

/** Devices of private networks that AdGuard Home has seen. In a container it knows no address of the network it serves. */
async function devices(own: string[], tools: Tools) {
	const { auto_clients } = await tools.record('/clients', 'auto_clients');
	const { top_clients } = record(await tools.read('/stats'));
	const seen = [
		...list(auto_clients).map(({ ip }) => String(ip)),
		...list(top_clients).flatMap((one) => Object.keys(one)),
	];
	return [...new Set(seen.map((one) => idOf(one)))].filter(
		(one) => (PRIVATE.test(one) || /^f[cd].*:/.test(one)) && !own.includes(one),
	);
}

async function changeAccess({ shut_out_others, ...args }: Loose, tools: Tools) {
	const wanted = given(args);
	const nets = strings(wanted.disallowed_clients).filter((one) =>
		one.includes('/'),
	);
	if (nets.length) {
		const { dns_addresses } = await tools.record('/status', 'dns_addresses');
		const own = ownAddresses(dns_addresses);
		const why =
			'so most devices could not resolve names any more. Give single addresses or a smaller net';
		if (nets.some((one) => isWide(one, own)))
			tools.stop(
				`disallowed_clients has a net that holds a great part of all addresses, or the network of the server itself, ${why}`,
			);
		const seen = await devices(own, tools);
		if (
			seen.filter((one) => nets.some((net) => isWide(net, [one]))).length * 2 >
			seen.length
		)
			tools.stop(
				`disallowed_clients has nets that hold most of the devices that AdGuard Home has seen, ${why}`,
			);
	}
	if (strings(wanted.blocked_hosts).some(fitsEveryName))
		tools.stop(
			'blocked_hosts has a rule that fits every name, so nobody could open anything',
		);
	const names = ['allowed_clients', 'disallowed_clients', 'blocked_hosts'];
	const look = async () => {
		const now = await tools.record('/access/list', ...names);
		return Object.fromEntries(names.map((name) => [name, strings(now[name])]));
	};
	return tools.settle(
		look,
		(now) => holds(wanted, now),
		(now) => {
			if (
				strings(wanted.allowed_clients).length &&
				!strings(now.allowed_clients).length &&
				!shut_out_others
			)
				tools.stop(
					'so far everybody may use the DNS server. With a first entry in allowed_clients ALL OTHERS ARE SHUT OUT. Give shut_out_others true if that is meant',
				);
			return tools.done({ ...now, ...wanted });
		},
	);
}

/** Another DHCP server in the network would give devices other addresses at the same time. */
async function aloneIn(
	interface_name: Raw,
	kinds: ('v4' | 'v6')[],
	tools: Tools,
) {
	const reply = record(
		await tools.call(
			{ interface: interface_name },
			{
				method: 'POST',
				path: '/control/dhcp/find_active_dhcp',
				body: 'json',
				riskLevel: 'read',
			},
		),
	);
	const more = 'With skip_check true it is switched on all the same';
	for (const kind of kinds) {
		const { found } = record(record(reply[kind]).other_server);
		const what = `DHCP server for ${kind === 'v4' ? 'IPv4' : 'IPv6'}`;
		if (found === 'yes')
			tools.stop(
				`another ${what} answers in this network, such as the one in the router. Switch it off first. ${more}`,
			);
		if (found !== 'no')
			tools.stop(
				`it could not be found out whether another ${what} runs in this network${kind === 'v6' ? '. The interface may have no IPv6 address' : ''}. ${more}`,
			);
	}
}

/** Fixed addresses that are not in a network. The server lets go of them without a word. */
function outside(leases: Loose[], { gateway_ip, subnet_mask }: Loose) {
	if (isIP(String(gateway_ip)) !== 4 || isIP(String(subnet_mask)) !== 4)
		return [];
	const net = new BlockList();
	net.addSubnet(
		String(gateway_ip),
		String(subnet_mask)
			.split('.')
			.map((part) => Number(part).toString(2))
			.join('')
			.replaceAll('0', '').length,
		'ipv4',
	);
	return leases.filter(
		({ ip }) => isIP(String(ip)) === 4 && !net.check(String(ip), 'ipv4'),
	);
}

async function changeDhcp(args: Loose, tools: Tools) {
	const now = await tools.record(
		'/dhcp/status',
		'enabled',
		'interface_name',
		'v4',
		'v6',
		'static_leases',
	);
	const { skip_check, drop_static_leases, v4, v6, ...rest } = given(args);
	const wanted: Loose = {
		...rest,
		...(v4 !== undefined && {
			v4: { ...record(now.v4), ...given(record(v4)) },
		}),
		...(v6 !== undefined && {
			v6: { ...record(now.v6), ...given(record(v6)) },
		}),
	};
	const next: Loose = {
		enabled: now.enabled,
		interface_name: now.interface_name,
		v4: now.v4,
		v6: now.v6,
		...wanted,
	};
	if (holds(wanted, now)) return { ...dhcp(now), changed: false };
	// The server refuses a kind that was never set up.
	if (!record(next.v4).range_start && !wanted.v4) next.v4 = undefined;
	if (!record(next.v6).range_start && !wanted.v6) next.v6 = undefined;
	const lost =
		wanted.v4 && !drop_static_leases
			? outside(tools.rows(now.static_leases), record(next.v4))
			: [];
	if (lost.length)
		tools.stop(
			`${lost.length} of the fixed addresses ${lost.length === 1 ? 'is' : 'are'} not in the new network and would be lost for good: ${lost
				.slice(0, 20)
				.map(({ ip, hostname, mac }) => `${ip} (${hostname || mac})`)
				.join(
					', ',
				)}${lost.length > 20 ? ' and more' : ''}. Give drop_static_leases true if that is meant`,
		);
	if (next.enabled) {
		if (!next.interface_name)
			tools.stop(
				'to switch DHCP on, interface_name is needed. dhcp.listInterfaces shows them',
			);
		if (!next.v4 && !next.v6)
			tools.stop(
				'to switch DHCP on, v4 with gateway_ip, subnet_mask, range_start and range_end is needed',
			);
		// What works on this interface already is not looked for, as it would find itself.
		const fresh = !now.enabled || next.interface_name !== now.interface_name;
		const kinds = (['v4', 'v6'] as const).filter(
			(kind) => next[kind] && (fresh || !record(now[kind]).range_start),
		);
		if (!skip_check && kinds.length)
			await aloneIn(next.interface_name, kinds, tools);
	}
	await tools.done(next).catch(async (error) => {
		// The server stops, saves and starts then. So when it cannot start, that is no refusal, although its status says so.
		if (
			!(error instanceof ApiError) ||
			(error.status < 500 && !error.message.includes(NO_START))
		)
			throw error;
		const before = given({
			enabled: now.enabled,
			interface_name: now.interface_name,
			v4: next.v4 && record(now.v4).range_start ? now.v4 : undefined,
			v6: next.v6 && record(now.v6).range_start ? now.v6 : undefined,
		});
		const isBack = await tools
			.done(before)
			.then(async () =>
				holds(before, await tools.record('/dhcp/status', 'enabled')),
			)
			.catch(() => false);
		tools.unsure(
			`the DHCP server could not start with these settings. Those from before ${isBack ? `were put back, and it is ${now.enabled ? 'running again' : 'off as before'}` : `could not be put back, so DEVICES GET NO ADDRESSES NOW. Before: ${JSON.stringify(before)}`}`,
		);
	});
	const after = await tools.record('/dhcp/status', 'enabled');
	if (!holds(wanted, after))
		tools.unsure('dhcp.getStatus shows other values than those sent');
	return { ...dhcp(after), changed: true };
}

async function changeLease(id: Id, args: Loose, tools: Tools) {
	// The server writes them with colons.
	const mac = text(args.mac).replaceAll('-', ':');
	const find = async () => {
		const { static_leases } = await tools.record(
			'/dhcp/status',
			'static_leases',
		);
		return tools.rows(static_leases).find((one) => text(one.mac) === mac);
	};
	const found = await find();
	if (id === 'dhcp.addStaticLease') {
		const lease = { mac, ip: args.ip, hostname: args.hostname ?? '' };
		if (found && holds(lease, found)) return { ...found, changed: false };
		if (found)
			tools.stop(
				'this device has a fixed address already. Use dhcp.updateStaticLease',
			);
		const { v4 } = await tools.record('/dhcp/status', 'v4');
		if (!record(v4).gateway_ip)
			tools.stop(
				'the DHCP server has no range yet. Set it with dhcp.updateSettings first',
			);
		await tools.done(lease);
		const made = await find();
		return made?.ip === args.ip
			? { ...made, changed: true }
			: tools.unsure('the fixed address does not show up');
	}
	if (!found)
		return tools.stop(
			'no fixed address belongs to this MAC address. dhcp.getStatus shows them',
		);
	const present = {
		mac: found.mac,
		ip: found.ip,
		hostname: found.hostname ?? '',
	};
	if (id === 'dhcp.removeStaticLease') {
		await tools.done(present);
		if (await find()) tools.unsure('the fixed address is still there');
		return null;
	}
	const { mac: _, ...wanted } = given(args);
	if (holds(wanted, present)) return { ...present, changed: false };
	await tools.done({ ...present, ...wanted });
	const after = await find();
	return after && holds(wanted, { ...after, hostname: after.hostname ?? '' })
		? { ...after, changed: true }
		: tools.unsure('the fixed address is not as it was sent');
}

/** How long queries or statistics are kept. The server counts in milliseconds, and empties what is left out. */
async function changeKeeping(path: string, args: Loose, tools: Tools) {
	const { interval_hours, ...rest } = given(args);
	const wanted: Loose = {
		...rest,
		...(interval_hours !== undefined && { interval: hours(interval_hours) }),
	};
	const result = await tools.settle(
		() => tools.record(path, 'enabled', 'interval', 'ignored'),
		(now) => holds(wanted, now),
		(now) => {
			const next: Loose = { ...now, ignored: strings(now.ignored), ...wanted };
			if (
				wanted.ignored !== undefined &&
				strings(wanted.ignored).length &&
				next.ignored_enabled !== true
			)
				tools.stop('ignored only counts with ignored_enabled true');
			return tools.done(next);
		},
	);
	return settings(result);
}

async function getStatus(tools: Tools) {
	const { protection_disabled_duration, start_time, language, ...rest } =
		await tools.record('/status', 'protection_enabled');
	const left = Number(protection_disabled_duration);
	return {
		...rest,
		...(left > 0 && { protection_returns_in_seconds: Math.ceil(left / 1000) }),
		...(typeof start_time === 'number' && {
			start_time: new Date(start_time).toISOString(),
		}),
	};
}

const protection = async (tools: Tools) => {
	const { protection_enabled, protection_returns_in_seconds } = record(
		await getStatus(tools),
	);
	return { protection_enabled, protection_returns_in_seconds };
};

async function perform(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { call } = tools;
	switch (id) {
		case 'server.getStatus':
			return getStatus(tools);
		case 'server.checkForUpdate': {
			const { disabled, ...rest } = tools.fields(
				await call({ recheck_now: true }, { body: 'json' }),
				'disabled',
			);
			return { ...rest, updates_from_outside: disabled };
		}
		case 'protection.enable':
			return tools.settle(
				() => protection(tools),
				(now) => now.protection_enabled === true,
				() => tools.done({ enabled: true }, { body: 'json' }),
			);
		case 'protection.disable': {
			const { seconds } = args;
			const isOff = (now: Loose) =>
				now.protection_enabled === false &&
				(seconds !== null) ===
					(now.protection_returns_in_seconds !== undefined);
			// A pause begins again, also when there is one.
			let sent = false;
			return tools.settle(
				() => protection(tools),
				(now) => isOff(now) && (sent || seconds === null),
				() => {
					sent = true;
					return tools.done({
						enabled: false,
						...(seconds !== null && { duration: Number(seconds) * 1000 }),
					});
				},
			);
		}
		case 'filtering.getSettings': {
			const { enabled, interval, filters, whitelist_filters, user_rules } =
				await tools.record(
					'/filtering/status',
					'enabled',
					'interval',
					'filters',
					'whitelist_filters',
					'user_rules',
				);
			return {
				enabled,
				interval_hours: interval,
				blocklists: list(filters).length,
				allowlists: list(whitelist_filters).length,
				rules: strings(user_rules).length,
			};
		}
		case 'filtering.updateSettings': {
			const { enabled, interval_hours: interval } = args;
			const { changed, ...after } = await tools.settle(
				() => tools.record('/filtering/status', 'enabled', 'interval'),
				(now) => holds({ enabled, interval }, now),
				(now) =>
					tools.done({
						enabled: now.enabled,
						interval: now.interval,
						...given({ enabled, interval }),
					}),
			);
			return {
				enabled: after.enabled,
				interval_hours: after.interval,
				changed,
			};
		}
		case 'filtering.checkDomain': {
			const { rules, ...rest } = tools.fields(await call(args), 'reason');
			return { ...rest, ...(list(rules).length && { rules }) };
		}
		case 'lists.list': {
			const found = (await subscribed(tools)).filter(
				({ type }) => args.type === undefined || type === args.type,
			);
			return { lists: found.map(({ type, one }) => filterList(type, one)) };
		}
		case 'lists.add':
			return addList(args, tools);
		case 'lists.update':
		case 'lists.delete':
			return changeList(id, args, tools);
		case 'lists.refresh':
			return call({ whitelist: args.type === 'allow' });
		case 'rules.list': {
			const { user_rules } = await tools.record(
				'/filtering/status',
				'user_rules',
			);
			const { total, items } = page(strings(user_rules), args, (rule) => [
				rule,
			]);
			return { total, rules: items };
		}
		case 'rules.add':
		case 'rules.remove':
			return changeRules(id, args, tools);
		case 'services.list': {
			const { blocked_services } = tools.fields(
				await call({}),
				'blocked_services',
			);
			const { ids } = await tools.record('/blocked_services/get', 'ids');
			const all = tools
				.rows(blocked_services)
				.map((one) => ({
					id: one.id,
					name: one.name,
					group: one.group_id,
					blocked: strings(ids).includes(String(one.id)),
				}))
				.filter(
					({ blocked }) =>
						args.blocked === undefined || blocked === args.blocked,
				);
			const { total, items } = page(
				all,
				{ ...args, limit: all.length },
				(one) => [one.id, one.name, one.group],
			);
			return { total, services: items };
		}
		case 'services.getBlocked': {
			const { ids, schedule } = tools.fields(await call({}), 'ids', 'schedule');
			return { services: strings(ids), schedule: open(schedule) };
		}
		case 'services.block':
		case 'services.unblock':
		case 'services.setSchedule':
			return changeServices(id, args, tools);
		case 'safeSearch.updateSettings':
			return tools.settle(
				() => tools.record('/safesearch/status', 'enabled', ...ENGINES),
				(now) => holds(args, now),
				(now) => {
					const next: Loose = { ...now, ...given(args) };
					if (next.enabled && !ENGINES.some((engine) => next[engine]))
						tools.stop(
							'no search engine is on, so safe search would do nothing',
						);
					return tools.done(next);
				},
			);
		case 'safeBrowsing.setEnabled':
		case 'parental.setEnabled':
			return tools.settle(
				() =>
					tools.record(
						`/${id === 'parental.setEnabled' ? 'parental' : 'safebrowsing'}/status`,
						'enabled',
					),
				(now) => now.enabled === args.enabled,
				async () => {
					const { enabled } = record(
						await call({ enabled: args.enabled }, { empty: true }),
					);
					if (enabled !== undefined && enabled !== args.enabled)
						tools.unsure('its reply says otherwise');
				},
			);
		case 'rewrites.list': {
			const all = tools.replied(await call({}));
			const { enabled } = await tools.record('/rewrite/settings', 'enabled');
			const { total, items } = page(all, args, (one) => [
				one.domain,
				one.answer,
			]);
			return { enabled, total, rewrites: items };
		}
		case 'rewrites.add':
		case 'rewrites.update':
		case 'rewrites.delete':
			return changeRewrite(id, args, tools);
		case 'rewrites.setEnabled':
			return tools.settle(
				() => tools.record('/rewrite/settings', 'enabled'),
				(now) => now.enabled === args.enabled,
				() => tools.done({ enabled: args.enabled }),
			);
		case 'clients.list': {
			const { clients } = tools.fields(await call({}), 'clients');
			const { total, items } = page(tools.rows(clients), args, (one) => [
				one.name,
				...strings(one.ids),
				...strings(one.tags),
			]);
			return { total, clients: items.map(client) };
		}
		case 'clients.listSeen': {
			const { auto_clients } = tools.fields(await call({}), 'auto_clients');
			const { total, items } = page(tools.rows(auto_clients), args, (one) => [
				one.name,
				one.ip,
				one.source,
			]);
			return {
				total,
				clients: items.map(({ whois_info, ...one }) => ({
					...one,
					...(Object.keys(record(whois_info)).length && { whois_info }),
				})),
			};
		}
		case 'clients.find': {
			const ids = strings(args.ids);
			const found = tools
				.replied(await call({ clients: ids.map((one) => ({ id: one })) }))
				.flatMap((one) => Object.entries(one));
			return {
				clients: found.map(([asked, value]) => {
					const one = record(value);
					const { name, whois_info, disallowed, disallowed_rule } = one;
					// Without settings of its own, the server gives empty ones, which would read as switched off.
					return one.safe_search
						? { asked, has_settings: true, ...client(one) }
						: {
								asked,
								has_settings: false,
								name,
								disallowed,
								disallowed_rule,
								...(Object.keys(record(whois_info)).length && { whois_info }),
							};
				}),
				unreadable: ids.filter(
					(one) => !found.some(([asked]) => asked === one),
				),
			};
		}
		case 'clients.add':
		case 'clients.update':
		case 'clients.delete':
			return changeClient(id, args, tools);
		case 'dns.getSettings':
			return dns(
				tools.fields(
					await call({}),
					'upstream_dns',
					'bootstrap_dns',
					'fallback_dns',
					'local_ptr_upstreams',
				),
			);
		case 'dns.updateSettings':
			return changeDns(args, tools);
		case 'dns.testUpstreams':
			return testUpstreams(args, tools);
		case 'dns.clearCache':
		case 'queries.deleteAll':
		case 'stats.deleteAll':
			await tools.done(undefined);
			return null;
		case 'access.updateSettings':
			return changeAccess(args, tools);
		case 'dhcp.getStatus':
			return dhcp(tools.fields(await call({}), 'enabled', 'v4', 'v6'));
		case 'dhcp.listInterfaces':
			return { interfaces: list(Object.values(tools.fields(await call({})))) };
		case 'dhcp.findServers':
			return call({ interface: args.interface_name });
		case 'dhcp.updateSettings':
			return changeDhcp(args, tools);
		case 'dhcp.addStaticLease':
		case 'dhcp.updateStaticLease':
		case 'dhcp.removeStaticLease':
			return changeLease(id, args, tools);
		case 'dhcp.deleteAllLeases': {
			await tools.done(undefined);
			const { static_leases } = await tools.record(
				'/dhcp/status',
				'static_leases',
			);
			if (list(static_leases).length)
				tools.unsure('there are still fixed addresses');
			return null;
		}
		case 'queries.list': {
			const { data, oldest } = tools.fields(
				await call({ limit: 50, ...given(args) }),
				'data',
			);
			return { queries: list(data).map(query), older_than: oldest };
		}
		case 'queries.getSettings':
		case 'stats.getSettings':
			return settings(
				tools.fields(await call({}), 'enabled', 'interval', 'ignored'),
			);
		case 'queries.updateSettings':
			return changeKeeping('/querylog/config', args, tools);
		case 'stats.updateSettings':
			return changeKeeping('/stats/config', args, tools);
		case 'stats.get': {
			const { recent_hours, top = 10 } = args;
			const all = stats(
				tools.fields(
					await call(
						recent_hours === undefined ? {} : { recent: hours(recent_hours) },
						{ query: ['recent'] },
					),
					...RANKINGS,
				),
			);
			return Object.fromEntries(
				Object.entries(all).map(([name, value]) => [
					name,
					name.startsWith('top_') && Array.isArray(value)
						? value.slice(0, Number(top))
						: value,
				]),
			);
		}
		case 'encryption.getStatus':
			return certificate(tools.fields(await call({}), 'enabled'));
		default:
			return call(args);
	}
}
