import { refused } from './directives';
import { everybody, local, nobody } from './rules';
import type { Group, Loose } from './shapes';
import {
	brief,
	copiesOpen,
	host,
	KINDS,
	line,
	list,
	openPaths,
	ownRoot,
	record,
	rootOpen,
	state,
	strings,
} from './shapes';
import type { Tools } from './tools';
import { BROWSER, ownPort } from './tools';
import type { Raw } from './transport';

const HTTPS = [
	'ssl_forced',
	'http2_support',
	'hsts_enabled',
	'hsts_subdomains',
] as const;
/** Ports of Nginx Proxy Manager itself. nginx takes a stream on one of them, and then fails at its next start. */
const TAKEN = [80, 81, 443, 3000];
/** Its page, and what is behind it. */
const PAGE = [81, 3000];

const names = (value: Raw) =>
	[...new Set(strings(value).map((name) => name.toLowerCase()))].sort();

/** The values of a host in one form, so that they can be compared. */
function plain(name: string, value: Raw): Raw {
	if (name === 'domain_names') return names(value).join(' ');
	if (name === 'locations')
		return JSON.stringify(
			list(value).map((one) => [
				one.path,
				one.forward_scheme,
				one.forward_host,
				Number(one.forward_port),
				one.forward_path || '',
				Number(one.access_list_id) || 0,
				one.advanced_config || '',
			]),
		);
	if (name === 'certificate_id' || name === 'access_list_id')
		return Number(value) || 0;
	if (name === 'advanced_config') return String(value ?? '').trim();
	// Some databases keep 1 and 0.
	if (typeof value === 'number' && (HTTPS as readonly string[]).includes(name))
		return Boolean(value);
	return value ?? '';
}
const same = (wanted: Loose, now: Loose) =>
	Object.keys(wanted).every((name) => {
		const [one, other] = [plain(name, wanted[name]), plain(name, now[name])];
		return typeof one === 'boolean' ? one === Boolean(other) : one === other;
	});

const expand = (group: Group) => ({
	expand:
		group === 'proxyHosts'
			? 'owner,certificate,access_list'
			: 'owner,certificate',
});

const readHost = (group: Group, id: Raw, tools: Tools) =>
	tools.one(`${KINDS[group].path}/${id}`, expand(group));

/** Without a certificate there is no HTTPS, and without HTTPS no HSTS. The server leaves some of it switched on. */
function cleaned(wanted: Loose, now: Loose): Loose {
	const all = { ...now, ...wanted };
	const certificate = Boolean(all.certificate_id);
	const ssl_forced = certificate && Boolean(all.ssl_forced);
	const hsts_enabled = ssl_forced && Boolean(all.hsts_enabled);
	return {
		ssl_forced,
		http2_support: certificate && Boolean(all.http2_support),
		hsts_enabled,
		hsts_subdomains: hsts_enabled && Boolean(all.hsts_subdomains),
	};
}

/** The page of Nginx Proxy Manager gets no second way in. */
function notPage(host: Raw, port: Raw, tools: Tools) {
	// A saved one can have a path behind it.
	if (PAGE.includes(Number(port)) && local(String(host).split('/')[0] ?? ''))
		tools.stop(
			`port ${port} of this server is the page of Nginx Proxy Manager itself. A way to it can be made or switched on in that page only`,
		);
}

/** Refuses an access list that would not hold because of caching. */
function locked(args: Loose, next: Loose, now: Loose, tools: Tools) {
	if (
		copiesOpen(next) &&
		(args.caching_enabled || args.access_list_id || !copiesOpen(now))
	)
		tools.stop(
			'with caching_enabled, nginx gives pictures, scripts and styles to EVERYBODY, also behind an access list. Set caching_enabled to false, or do without the access list',
		);
}

/** Changes the values into those of the server, and refuses those that would do something else than they say. */
async function checked(group: Group, args: Loose, now: Loose, tools: Tools) {
	const wanted: Loose = { ...args };
	if (args.domain_names) wanted.domain_names = names(args.domain_names);
	for (const name of ['certificate_id', 'access_list_id'])
		if (args[name] === null) wanted[name] = 0;
	const all = { ...now, ...wanted };
	if (group !== 'streams') {
		if ((args.ssl_forced || args.http2_support) && !all.certificate_id)
			tools.stop(
				'ssl_forced and http2_support need a certificate. Give certificate_id too',
			);
		if (args.hsts_enabled && !all.ssl_forced)
			tools.stop('hsts_enabled needs ssl_forced. Give it too');
		if (args.hsts_subdomains && !all.hsts_enabled)
			tools.stop('hsts_subdomains needs hsts_enabled. Give it too');
	}
	if (args.advanced_config !== undefined) {
		const present = refused(String(now.advanced_config ?? ''));
		if (
			now.advanced_config &&
			present &&
			plain('advanced_config', now.advanced_config) !==
				plain('advanced_config', args.advanced_config)
		)
			tools.stop(
				'the present directives of this host hold something that can be set on the page of Nginx Proxy Manager only. Change them there',
			);
		const why = refused(String(args.advanced_config));
		if (why && args.advanced_config !== now.advanced_config) tools.stop(why);
	}
	if (wanted.certificate_id) {
		const found = await tools.find(
			`/nginx/certificates/${wanted.certificate_id}`,
		);
		if (!found)
			return tools.stop(
				`there is no certificate ${wanted.certificate_id}. certificates.list shows them`,
			);
		// The server saves one of your own before its files are there.
		if (found.provider === 'other' && !record(found.meta).certificate)
			tools.stop(
				`certificate ${wanted.certificate_id} has no files yet. Save it anew with certificates.addCustom`,
			);
	}
	if (args.forward_host || args.forward_port)
		notPage(all.forward_host, all.forward_port, tools);
	if (args.forwarding_host || args.forwarding_port)
		notPage(all.forwarding_host, all.forwarding_port, tools);
	if (group === 'proxyHosts') locked(args, all, now, tools);
	if (wanted.access_list_id) await usable(wanted.access_list_id, tools);
	if (all.access_list_id && ownRoot(all) && args.access_list_id)
		tools.stop(
			'this host has a location of its own in its directives that takes / or may take it, and an access list does not hold there. Set it on the page of Nginx Proxy Manager',
		);
	return wanted;
}

/** Refuses an access list that is no lock, unless that is meant, and one that nobody can open. */
function sound(
	{ id, items, clients, satisfy_any }: Loose,
	tools: Tools,
	open?: Raw,
) {
	if (!Array.isArray(items) || !Array.isArray(clients))
		return tools.stop('the access list could not be read');
	if (!open && !items.length && !clients.length)
		tools.stop(
			`access list ${id} is empty, so it lets everybody in. Add a user or a rule first`,
		);
	if (!open && everybody(list(clients)) && (!items.length || satisfy_any))
		tools.stop(
			`the rules of access list ${id} let every address in. Change them first`,
		);
	if (nobody(list(clients), items.length, satisfy_any))
		tools.stop(
			`the rules of access list ${id} let nobody in. Change them first`,
		);
}

async function usable(list_id: Raw, tools: Tools, open?: Raw) {
	const found = await tools.find(`/nginx/access-lists/${list_id}`, {
		expand: 'items,clients',
	});
	if (!found)
		return tools.stop(
			`there is no access list ${list_id}. accessLists.list shows them`,
		);
	sound(found, tools, open);
}

/** What was saved long ago, or on the page of the server, passed no check. So a host is looked at as a whole before it goes online again. */
async function ready(now: Loose, open: Raw, tools: Tools) {
	const paths = list(now.locations);
	for (const { forward_host, forward_port } of [now, ...paths])
		notPage(forward_host, forward_port, tools);
	const free = openPaths(now);
	if (free.length && !open)
		tools.stop(
			`no access list holds for ${free.join(' and ')} of this host, so EVERYBODY who reaches this server would get there. Give everybody true if that is meant, or an access list first`,
		);
	const own = Number(now.access_list_id);
	// With the host, a user gets its list also without the permission for lists.
	if (own > 0)
		sound(
			record(
				(
					await tools.one(`${KINDS.proxyHosts.path}/${now.id}`, {
						expand: 'access_list.[items,clients]',
					})
				).access_list,
			),
			tools,
			open,
		);
	for (const id of new Set(paths.map((one) => Number(one.access_list_id))))
		if (id > 0 && id !== own) await usable(id, tools, open);
}

const transports = (value: Loose) =>
	[value.tcp_forwarding ? 'TCP' : '', value.udp_forwarding ? 'UDP' : ''].filter(
		Boolean,
	);

/** nginx takes two streams on one port, or one on a port of its own, and fails later. */
async function freePort(value: Loose, tools: Tools) {
	const port = Number(value.incoming_port);
	const kinds = transports(value);
	if (!kinds.length)
		tools.stop('give tcp_forwarding or udp_forwarding, or both, as true');
	if (value.certificate_id && !kinds.includes('TCP'))
		tools.stop('a certificate is for TCP only');
	if (kinds.includes('TCP') && TAKEN.includes(port))
		tools.stop(
			`port ${port} belongs to Nginx Proxy Manager itself. Take another one`,
		);
	if (port === ownPort(tools.address))
		tools.stop(`port ${port} is in the address that Corsair uses. ${BROWSER}`);
	const other = (await tools.rows(KINDS.streams.path)).find(
		(one) =>
			one.id !== value.id &&
			one.enabled &&
			Number(one.incoming_port) === port &&
			transports(one).some((kind) => kinds.includes(kind)),
	);
	if (other) tools.stop(`stream ${other.id} uses port ${port} already`);
}

/** Refuses a change of the host or stream through which Corsair comes. */
async function notMine(group: Group, now: Loose, tools: Tools) {
	if (group === 'streams') {
		if (Number(now.incoming_port) === ownPort(tools.address))
			tools.stop(BROWSER);
		return 0;
	}
	const { host: mine, rank } = await tools.mine();
	if (group === 'proxyHosts' && mine?.id === now.id) tools.stop(BROWSER);
	return rank;
}

const refusal = (now: Loose) => `nginx refuses it: ${state(now).problem}`;

/** Values in words, for whoever has to put them back by hand. Directives can hold logins, so they are only named. */
const said = (values: Loose) =>
	Object.entries(values)
		.map(([name, value]) =>
			name === 'locations' || name === 'advanced_config'
				? `${name} as in auditLog.list`
				: line(
						`${name} ${Array.isArray(value) ? value.join(' ') : value || 'none'}`,
					).slice(0, 200),
		)
		.join(', ');

/** Saves new values, and puts the old ones back when nginx cannot work with them. */
async function save(group: Group, now: Loose, wanted: Loose, tools: Tools) {
	const { path, id, what } = KINDS[group];
	if (same(wanted, now)) return { ...host(group, now), changed: false };
	const target = `${path}/${now.id}`;
	const sent = {
		...wanted,
		...(group === 'streams' ? {} : cleaned(wanted, now)),
	};
	const old = Object.fromEntries(
		Object.keys(sent).map((name) => [
			name,
			now[name] ??
				(name === 'locations' ? [] : name === 'advanced_config' ? '' : 0),
		]),
	);
	// All paths go out together, and the server does not look whether somebody else changed one meanwhile.
	if (
		sent.locations &&
		!same({ locations: old.locations }, await readHost(group, now.id, tools))
	)
		tools.stop(
			'somebody else changed the paths of this host just now. Look at them again, and then send the change',
		);
	// The four of HTTPS go off with the certificate, without having been asked for.
	tools.before = said(
		Object.fromEntries(
			Object.entries(old).filter(
				([name]) => name in wanted || !same({ [name]: sent[name] }, old),
			),
		),
	);
	const { stuck } = await tools.change('PUT', target, sent);
	const after = await readHost(group, now.id, tools);
	const saved = same(sent, after);
	const broken = state(after).online === false && state(now).online !== false;
	if (!stuck && !saved)
		return tools.unsure('it shows other values than those sent');
	if (!stuck && !broken) return { ...host(group, after), changed: true };
	const reason = stuck ? await tools.stuck() : refusal(after);
	// Reading the log takes a moment, and what somebody else has saved since then stays.
	const last = stuck ? await readHost(group, now.id, tools) : after;
	const ours = same(sent, last);
	if (!ours && !same(old, last))
		return tools.unsure(
			`${reason}, and somebody else changed the same values meanwhile`,
		);
	if (ours || broken) await tools.change('PUT', target, old);
	const end = await readHost(group, now.id, tools);
	if (same(old, end) && (stuck || state(end).online !== false))
		return tools.undone(reason, 'The old settings were put back');
	return tools.unsure(
		`${reason}. The old settings of ${what} ${end[id] ?? now.id} could not be put back`,
	);
}

async function create(group: Group, args: Loose, tools: Tools) {
	const { path, what } = KINDS[group];
	const usual: Loose =
		group === 'streams'
			? { certificate_id: 0, meta: {} }
			: {
					certificate_id: 0,
					ssl_forced: false,
					http2_support: false,
					hsts_enabled: false,
					hsts_subdomains: false,
					advanced_config: '',
					meta: {},
				};
	if (group === 'redirectionHosts') usual.block_exploits = true;
	if (group === 'proxyHosts')
		Object.assign(usual, {
			allow_websocket_upgrade: true,
			block_exploits: true,
			caching_enabled: false,
			trust_forwarded_proto: false,
			locations: [],
		});
	const wanted = { ...usual, ...(await checked(group, args, {}, tools)) };
	const before = (await tools.rows(path)).map((one) => one.id);
	if (group === 'streams') await freePort(wanted, tools);
	else tools.keepWay(strings(wanted.domain_names), (await tools.mine()).rank);
	const { reply, stuck } = await tools.change('POST', path, wanted);
	const { meta, ...values } = wanted;
	const made = stuck
		? (await tools.rows(path)).find(
				(one) => !before.includes(one.id) && same(values, one),
			)?.id
		: record(reply).id;
	if (stuck && made === undefined)
		return tools.undone(await tools.stuck(), 'The list shows no new one');
	if (made === undefined) return tools.unsure('it gave no id');
	const now = await readHost(group, made, tools);
	if (!stuck && state(now).online !== false)
		return same(values, now)
			? host(group, now)
			: tools.unsure('it shows other values than those sent');
	const reason = stuck ? await tools.stuck() : refusal(now);
	await tools.change('DELETE', `${path}/${made}`);
	if ((await tools.rows(path)).some((one) => one.id === made))
		return tools.unsure(
			`${reason}. The new ${what} ${made} could not be deleted again`,
		);
	return tools.undone(reason, `The new ${what} was deleted again`);
}

async function toggle(
	group: Group,
	now: Loose,
	enabled: boolean,
	tools: Tools,
) {
	if (Boolean(now.enabled) === enabled)
		return { ...host(group, now), changed: false };
	const target = `${KINDS[group].path}/${now.id}`;
	const { stuck } = await tools.change(
		'POST',
		`${target}/${enabled ? 'enable' : 'disable'}`,
	);
	const after = await readHost(group, now.id, tools);
	if (!stuck && Boolean(after.enabled) !== enabled)
		return tools.unsure('it shows the old state');
	if (!stuck && state(after).online !== false)
		return { ...host(group, after), changed: true };
	const reason = stuck ? await tools.stuck() : refusal(after);
	if (Boolean(after.enabled) === enabled)
		await tools.change('POST', `${target}/${enabled ? 'disable' : 'enable'}`);
	const end = await readHost(group, now.id, tools);
	if (Boolean(end.enabled) === enabled)
		return tools.unsure(`${reason}. It could not be switched back`);
	return tools.undone(
		reason,
		`It was switched ${enabled ? 'off' : 'on'} again`,
	);
}

async function remove(group: Group, now: Loose, tools: Tools) {
	const { path } = KINDS[group];
	const { stuck } = await tools.change('DELETE', `${path}/${now.id}`);
	if ((await tools.rows(path)).some((one) => one.id === now.id))
		return tools.unsure('it is still there');
	if (stuck)
		return tools.unsure(
			`${await tools.stuck()}. So it can go on working until that is repaired`,
		);
	return null;
}

/** Changes the rule for one path. The server takes all of them at once. */
function locations(args: Loose, now: Loose, tools: Tools) {
	if (now.locations !== null && !Array.isArray(now.locations))
		return tools.stop('the locations of this host could not be read');
	const all = list(now.locations);
	const { path, forward_scheme, forward_host, forward_port } = args;
	const at = all.findIndex((one) => one.path === path);
	if (tools.id === 'proxyHosts.deleteLocation') {
		if (at < 0)
			return tools.stop(
				'this host has no rule for this path. proxyHosts.get shows the paths',
			);
		const rest = { ...now, locations: all.filter((_, index) => index !== at) };
		if (
			Number(all[at]!.access_list_id) > 0 &&
			rootOpen(rest) &&
			!args.everybody
		)
			tools.stop(
				'this path has an access list, and the rest of the host has none, so EVERYBODY would get to it. Give everybody true if that is meant',
			);
		locked({}, rest, now, tools);
		return rest.locations;
	}
	if (at < 0 && !(forward_scheme && forward_host && forward_port))
		return tools.stop(
			'this path is new, so give forward_scheme, forward_host and forward_port',
		);
	const next: Loose = {
		path,
		forward_path: '',
		advanced_config: '',
		...all[at],
	};
	for (const name of [
		'forward_scheme',
		'forward_host',
		'forward_port',
	] as const)
		if (args[name] !== undefined) next[name] = args[name];
	if (args.forward_path !== undefined)
		next.forward_path = args.forward_path ?? '';
	if (args.access_list_id !== undefined)
		next.access_list_id = args.access_list_id ?? 0;
	if (forward_host || forward_port)
		notPage(next.forward_host, next.forward_port, tools);
	if (
		!Number(next.access_list_id) &&
		!Number(now.access_list_id) &&
		args.access_list_id !== null
	)
		tools.stop(
			'neither this path nor its host has an access list, so EVERYBODY who reaches this server would get there. Give access_list_id, or null if that is meant',
		);
	const after =
		at < 0
			? [...all, next]
			: all.map((one, index) => (index === at ? next : one));
	locked(args, { ...now, locations: after }, now, tools);
	return after;
}

export async function hosts(
	group: Group,
	args: Loose,
	tools: Tools,
): Promise<Raw> {
	const { path, id: key } = KINDS[group];
	const verb = tools.id.split('.')[1];
	if (verb === 'list') {
		const { contains, online, limit = 100, offset = 0 } = args;
		const text = String(contains ?? '').toLowerCase();
		const found = (await tools.rows(path, expand(group)))
			.map((one) => ({ one, shown: brief(group, one) as Loose }))
			.filter(
				({ one, shown }) =>
					(!text ||
						[
							...strings(one.domain_names),
							one.forward_host,
							one.forward_domain_name,
							one.forwarding_host,
							one.incoming_port,
							one.forwarding_port,
							...list(one.locations).map(({ forward_host }) => forward_host),
						].some((value) =>
							String(value ?? '')
								.toLowerCase()
								.includes(text),
						)) &&
					(online === undefined || shown.online === online),
			)
			.map(({ shown }) => shown);
		return {
			total: found.length,
			[group === 'streams' ? 'streams' : 'hosts']: found.slice(
				Number(offset),
				Number(offset) + Number(limit),
			),
		};
	}
	if (verb === 'create') return create(group, args, tools);
	const { [key]: id, ...rest } = args;
	const now = await readHost(group, id, tools);
	if (verb === 'get') return host(group, now);
	if (['delete', 'disable', 'enable'].includes(String(verb))) {
		if (group === 'streams')
			tools.named('port', rest.incoming_port, now.incoming_port);
		else tools.named('name', rest.domain_name, ...strings(now.domain_names));
	}
	const rank = await notMine(group, now, tools);
	if (verb === 'delete') return remove(group, now, tools);
	if (verb === 'disable') return toggle(group, now, false, tools);
	if (verb === 'enable') {
		if (!now.enabled) {
			if (group === 'streams') {
				notPage(now.forwarding_host, now.forwarding_port, tools);
				await freePort(now, tools);
			} else tools.keepWay(strings(now.domain_names), rank);
			if (group === 'proxyHosts') await ready(now, rest.everybody, tools);
		}
		return toggle(group, now, true, tools);
	}
	if (verb !== 'update') {
		const next = locations(rest, now, tools);
		if (rest.access_list_id) await usable(rest.access_list_id, tools);
		const { locations: after, ...others } = record(
			await save(group, now, { locations: next }, tools),
		);
		return {
			host_id: others.host_id,
			changed: others.changed,
			locations: after,
		};
	}
	const wanted = await checked(group, rest, now, tools);
	if (now.enabled) {
		if (group === 'streams') await freePort({ ...now, ...wanted }, tools);
		else if (wanted.domain_names)
			tools.keepWay(strings(wanted.domain_names), rank);
	}
	return save(group, now, wanted, tools);
}
