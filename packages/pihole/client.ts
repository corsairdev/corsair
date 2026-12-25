import { routes } from './endpoints/routes';
import type { Loose } from './shapes';
import { list, record, shape } from './shapes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';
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
		url.pathname.replace(/\/(admin|api)(\/.*)?$/, '').replace(/\/+$/, '')
	);
}

export type Id = keyof typeof routes;

// Pi-hole gives each fault a key, and says the rest in a sentence.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/api_seats_exceeded/,
		'all sessions of this Pi-hole are in use. Try again in a few minutes',
	],
	[/rate_limiting/, 'too many sign-ins at once. Try again in a second'],
	[/2FA/, 'this password needs a 2FA code. Connect with an app password'],
	[
		/app_sudo/,
		'this app password may not change settings. In Pi-hole, switch on webserver.api.app_sudo under Settings > All settings',
	],
	[
		/allow_destructive/,
		'this Pi-hole does not allow it. See webserver.api.allow_destructive in its settings',
	],
	[/read-?only/i, 'the settings of this Pi-hole are read-only'],
	[
		/environment variable/i,
		'this setting is fixed by an environment variable of the server',
	],
	[/gravity_running/, 'the lists are being read already. Try again later'],
	[/already present|UNIQUE/i, 'it is there already'],
	[/regex_error/, 'the regular expression is not valid'],
];

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { key, message, hint } = record(record(body).error);
	const said = [key, message, hint]
		.filter((one) => typeof one === 'string')
		.join(' ');
	return {
		text:
			SAYS.find(([says]) => says.test(said))?.[1] ??
			(status === 401
				? 'the credentials were refused. Check the app password'
				: undefined),
		code: key,
	};
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Nothing answers, or a proxy in front says that nothing does. */
const isAway = (error: unknown) =>
	error instanceof Error &&
	/no answer from the server|failed \(50[234]\b/.test(error.message);

/** A changed setting restarts Pi-hole, and for about a second nothing answers. Only for calls that change nothing. */
async function patient<T>(work: () => Promise<T>) {
	for (let left = 2; ; left--) {
		const begun = Date.now();
		try {
			return await work();
		} catch (error) {
			if (!left || !isAway(error) || Date.now() - begun >= 2000) throw error;
			await pause(1000);
		}
	}
}

type Session = { users: number; sid: Promise<string | undefined> };
/** Pi-hole keeps only 16 sessions, each for half an hour. Calls that run together share one, and the last one ends it. */
const sessions = new Map<string, Session>();

const DOOR = { path: '/auth', riskLevel: 'read', description: '' } as const;

async function signIn(id: Id, target: Target, password: string) {
	// Sent once: a reply that got lost can have opened a session, and nobody could end that one.
	const reply = await run(
		id,
		{ ...DOOR, method: 'POST', body: 'json' },
		target,
		{ password },
		problem,
	);
	const { valid, sid } = record(record(reply).session);
	if (valid !== true)
		throw new Error(
			`Pi-hole ${id}: the credentials were refused. Check the app password.`,
		);
	// A Pi-hole without a password lets everyone in, and gives no session.
	return typeof sid === 'string' && sid ? sid : undefined;
}

async function signedIn<T>(
	id: Id,
	base: string,
	password: string,
	work: (target: Target) => Promise<T>,
) {
	const target: Target = { base, headers: {}, secrets: [password] };
	const name = JSON.stringify([base, password]);
	const session = sessions.get(name) ?? {
		users: 0,
		sid: signIn(id, target, password),
	};
	sessions.set(name, session);
	session.users++;
	const inside = (sid?: string): Target =>
		sid
			? { ...target, headers: { 'X-FTL-SID': sid }, secrets: [password, sid] }
			: target;
	try {
		return await work(inside(await session.sid));
	} finally {
		session.users--;
		if (!session.users) {
			sessions.delete(name);
			const sid = await session.sid.catch(() => undefined);
			// If this fails, Pi-hole ends the session itself after half an hour.
			if (sid)
				await patient(() =>
					run(
						id,
						{ ...DOOR, method: 'DELETE', empty: true },
						inside(sid),
						{},
						problem,
					),
				).catch(() => undefined);
		}
	}
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const base = `${server(baseUrl)}/api`;
	// A changed setting restarts Pi-hole, so those changes wait for each other too.
	const settings = routes[id].path.startsWith('/config')
		? 'settings'
		: undefined;
	return signedIn(id, base, key, async (target) => {
		const work = () => perform(id, args, tools(id, target));
		return shape(
			id,
			await inTurn(base, id, routes[id], args, work, settings),
			args,
		);
	});
}

type Tools = {
	id: Id;
	// The replies are checked by the output schema after `send`.
	call: (sent: Loose, route?: Partial<Route>) => Promise<unknown>;
	read: (path: string) => Promise<Loose>;
	stop: (why: string) => never;
};

function tools(id: Id, target: Target): Tools {
	const call = (sent: Loose, change: Partial<Route> = {}) => {
		const route: Route = { ...routes[id], ...change };
		const once = () => run(id, route, target, sent, problem);
		return route.method === 'GET' ? patient(once) : once();
	};
	const read = async (path: string) =>
		record(
			await patient(() =>
				run(id, { ...DOOR, method: 'GET', path }, target, {}, problem),
			),
		);
	const stop = (why: string): never => {
		throw new Error(`Pi-hole ${id}: ${why}. Nothing was changed.`);
	};
	return { id, call, read, stop };
}

/** After a changed setting, Pi-hole answers a moment longer, goes away and comes back. */
async function restarted({ id, read }: Tools) {
	const answers = () =>
		read('/dns/blocking').then(
			() => true,
			(error) => !isAway(error),
		);
	const probe = async (wanted: boolean, times: number) => {
		for (let left = times; left; left--) {
			if ((await answers()) === wanted) return true;
			await pause(200);
		}
		return false;
	};
	await probe(false, 9);
	if (!(await probe(true, 5)))
		throw new Error(
			`Pi-hole ${id}: Pi-hole accepted this and restarted, but has not answered since. Do not send it again. blocking.get shows when Pi-hole is back.`,
		);
}

const same = (a: unknown, b: unknown) =>
	String(a).toLowerCase() === String(b).toLowerCase();

/** Pi-hole makes an item that it does not know, and switches it on, so a change begins with the present one. */
async function present(id: Id, args: Loose, { read, stop }: Tools) {
	const kind = id.split('.')[0]!;
	const reply = await read(`/${kind}`);
	if (!Array.isArray(reply[kind]))
		stop(`the present ${kind} could not be read`);
	const all = list(reply[kind]);
	const found =
		kind === 'domains'
			? all.find(
					(one) =>
						one.type === args.type &&
						one.kind === args.kind &&
						(one.kind === 'regex'
							? one.domain === args.domain
							: same(one.domain, args.domain) ||
								same(one.unicode, args.domain)),
				)
			: kind === 'lists'
				? all.find((one) => one.id === args.listId)
				: kind === 'groups'
					? all.find((one) => one.name === args.name)
					: all.find((one) => same(one.client, args.client));
	const item =
		found?.[
			{ domains: 'domain', lists: 'address', groups: 'name' }[kind] ?? 'client'
		];
	if (!found || typeof item !== 'string')
		return stop(
			`there is no such ${kind.slice(0, -1)}. ${kind}.list shows them`,
		);
	return { found, item };
}

/** Pi-hole takes an unknown group, says no, and leaves the item in no group at all. */
async function known(groups: unknown, { read, stop }: Tools) {
	if (!Array.isArray(groups) || !groups.length) return;
	const reply = await read('/groups');
	const ids = list(reply.groups).map((group) => group.id);
	const missing = groups.filter((id) => !ids.includes(id));
	if (missing.length)
		stop(`there is no group ${missing.join(', ')}. groups.list shows them`);
}

async function update(id: Id, args: Loose, all: Tools) {
	const { found, item } = await present(id, args, all);
	await known(args.groups, all);
	const { type, kind, enabled, comment } = found;
	const body = {
		// Left out, these two would be reset.
		comment: args.comment === undefined ? comment : args.comment,
		enabled: args.enabled ?? enabled,
		...(args.groups !== undefined && { groups: args.groups }),
	};
	const change = { whole: true, query: [] as string[] };
	switch (id) {
		case 'domains.move':
			return all.call(
				{ type: args.to, kind, item, body: { type, kind, comment, enabled } },
				{ ...change, body: 'json', path: '/domains/{type}/{kind}/{item}' },
			);
		case 'domains.update':
			return all.call(
				{ type, kind, item, body: { type, kind, ...body } },
				{ ...change, path: '/domains/{type}/{kind}/{item}' },
			);
		case 'lists.update':
			return all.call(
				{ item, type, body },
				{ ...change, query: ['type'], path: '/lists/{item}' },
			);
		case 'groups.update':
			return all.call(
				{ item, body: { ...body, name: args.newName ?? item } },
				{ ...change, path: '/groups/{item}' },
			);
		default: {
			const { enabled: _, ...client } = body;
			return all.call(
				{ item, body: client },
				{ ...change, path: '/clients/{item}' },
			);
		}
	}
}

async function remove(id: Id, args: Loose, all: Tools) {
	const { found, item } = await present(id, args, all);
	if (id === 'groups.delete' && found.id === 0)
		all.stop(
			'Default is the group of all clients without one of their own. Pi-hole would make it again, without its rules',
		);
	if (id === 'groups.delete') {
		const { clients } = await all.read('/clients');
		if (!Array.isArray(clients)) all.stop('the clients could not be read');
		// They do not fall back to Default: nothing is blocked for a client without a group.
		const alone = list(clients)
			.filter(
				({ groups }) =>
					Array.isArray(groups) &&
					groups.length === 1 &&
					groups[0] === found.id,
			)
			.map(({ client }) => client);
		if (alone.length)
			all.stop(
				`${alone.slice(0, 5).join(', ')}${alone.length > 5 ? ` and ${alone.length - 5} more` : ''} would be in no group, and nothing is blocked for such a client. Put them in another group with clients.update, or give them back to Default with clients.delete, first`,
			);
	}
	const { type, kind } = found;
	const chosen = {
		item,
		...(type !== undefined && { type }),
		...(kind !== undefined && { kind }),
	};
	// In the body the item can hold any sign, which not every proxy lets through in a path.
	return all.call(
		{ body: [chosen] },
		{
			method: 'POST',
			path: `/${id.split('.')[0]}:batchDelete`,
			body: 'json',
			whole: true,
			empty: true,
		},
	);
}

const NESTED: Record<string, readonly string[]> = {
	blockingMode: ['blocking', 'mode'],
	rateLimitCount: ['rateLimit', 'count'],
	rateLimitInterval: ['rateLimit', 'interval'],
	cacheSize: ['cache', 'size'],
	mozillaCanary: ['specialDomains', 'mozillaCanary'],
	iCloudPrivateRelay: ['specialDomains', 'iCloudPrivateRelay'],
	designatedResolver: ['specialDomains', 'designatedResolver'],
};
function nested(args: Loose) {
	const settings: Loose = {};
	for (const [name, value] of Object.entries(args)) {
		if (value === undefined) continue;
		const [group, field] = NESTED[name] ?? [];
		if (group && field)
			settings[group] = { ...record(settings[group]), [field]: value };
		else settings[name] = value;
	}
	return settings;
}

async function configure(section: string, settings: Loose, all: Tools) {
	const reply = await all.call({ config: { [section]: settings } });
	await restarted(all);
	return reply;
}

/** Adds one entry to a list in the settings, and gives the section as it is after that. */
async function addEntry(
	section: string,
	name: string,
	entry: string,
	all: Tools,
) {
	await all.call(
		{ entry },
		{
			path: `/config/${section}/${name}/{entry}`,
			body: undefined,
			empty: true,
		},
	);
	await restarted(all);
	const reply = await all.read(`/config/${section}`);
	const entries = record(record(reply.config)[section])[name];
	if (!Array.isArray(entries) || !entries.includes(entry))
		throw new Error(
			`Pi-hole ${all.id}: Pi-hole accepted this, but its settings do not show it. Check settings.get before retrying.`,
		);
	return reply;
}

/** Three actions answer with a status in the place of nothing. */
const settled = (reply: unknown) =>
	record(reply).status === 'success' ? null : reply;

const seconds = (value: unknown) => Date.parse(String(value)) / 1000;

async function perform(id: Id, args: Loose, all: Tools): Promise<unknown> {
	const { call, read, stop } = all;
	switch (id) {
		case 'blocking.enable':
			return call({ blocking: true, timer: null }, { body: 'json' });
		case 'blocking.disable':
			return call({ blocking: false, timer: args.seconds });
		case 'domains.list':
		case 'lists.list':
			return call({});
		case 'domains.add': {
			await known(args.groups, all);
			const { domains: domain, ...rest } = args;
			return call({ ...rest, domain });
		}
		case 'lists.add': {
			await known(args.groups, all);
			const { addresses: address, ...rest } = args;
			return call({ ...rest, address }, { query: ['type'] });
		}
		case 'groups.add': {
			const { names: name, ...rest } = args;
			return call({ ...rest, name });
		}
		case 'clients.add': {
			await known(args.groups, all);
			const { clients: client, ...rest } = args;
			return call({ ...rest, client });
		}
		case 'domains.update':
		case 'domains.move':
		case 'lists.update':
		case 'groups.update':
		case 'clients.update':
			return update(id, args, all);
		case 'domains.delete':
		case 'lists.delete':
		case 'groups.delete':
		case 'clients.delete':
			return remove(id, args, all);
		case 'dhcp.updateSettings': {
			if (args.active === true) {
				const { dhcp } = record((await read('/config/dhcp')).config);
				const after: Loose = { ...record(dhcp), ...nested(args) };
				if (!after.start || !after.end || !after.router)
					stop('to switch DHCP on, start, end and router have to be set');
			}
			return configure('dhcp', nested(args), all);
		}
		case 'dns.updateSettings':
			return configure('dns', nested(args), all);
		case 'settings.setPrivacyLevel':
			return configure('misc', { privacylevel: args.level }, all);
		case 'dhcp.addStaticLease': {
			const { mac, ip, hostname, leaseTime } = args;
			return addEntry(
				'dhcp',
				'hosts',
				[mac, ip, hostname, leaseTime].filter(Boolean).join(','),
				all,
			);
		}
		case 'dns.addRecord':
			return addEntry('dns', 'hosts', `${args.ip} ${args.hostname}`, all);
		case 'dns.addCname':
			return addEntry(
				'dns',
				'cnameRecords',
				[args.alias, args.target, args.ttl]
					.filter((part) => part !== undefined)
					.join(','),
				all,
			);
		case 'dns.addUpstream':
			return addEntry('dns', 'upstreams', String(args.upstream), all);
		case 'dns.removeUpstream': {
			const { upstreams } = record(
				record((await read('/config/dns')).config).dns,
			);
			if (!Array.isArray(upstreams))
				return stop('the present upstreams could not be read');
			if (upstreams.length < 2 && upstreams.includes(args.entry))
				stop(
					'it is the only upstream, and without one no name outside your network is resolved. Add another one first',
				);
			const reply = await call(args);
			await restarted(all);
			return reply;
		}
		case 'dhcp.removeStaticLease':
		case 'dns.removeRecord':
		case 'dns.removeCname':
		case 'dns.restart': {
			const reply = await call(args);
			await restarted(all);
			return settled(reply);
		}
		case 'network.forgetAll':
		case 'logs.flush':
			return settled(await call(args));
		case 'gravity.update': {
			const reply = String(await call(args));
			// The status is good in any case.
			if (/Gravity failed\s*$/.test(reply))
				throw new Error(
					'Pi-hole gravity.update: Pi-hole could not rebuild the blocking database and keeps the old one. logs.read and messages.list can tell why.',
				);
			if (!/\bDone\b/.test(reply.slice(-200)))
				throw new Error(
					'Pi-hole gravity.update: the answer does not say that it is done. lists.list shows when each list was read. Check it before retrying.',
				);
			return reply;
		}
		case 'stats.summary':
		case 'stats.topDomains':
		case 'stats.topClients':
		case 'stats.upstreams':
		case 'stats.queryTypes':
		case 'history.get':
		case 'history.byClient': {
			const { from, until, ...rest } = args;
			if (from === undefined) return call(rest);
			return call(
				{
					...(id !== 'history.byClient' && rest),
					from: seconds(from),
					until: seconds(until),
				},
				{ path: routes[id].path.replace(/^\/(stats|history)/, '/$1/database') },
			);
		}
		case 'queries.list':
			return call({
				...args,
				...(args.from !== undefined && { from: seconds(args.from) }),
				...(args.until !== undefined && { until: seconds(args.until) }),
			});
		default:
			return call(args);
	}
}
