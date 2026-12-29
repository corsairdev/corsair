import { ownPaths, shown } from './directives';
import type { Raw } from './transport';

// What the server sends has passed no schema yet; it is checked by the output schema after this.
export type Loose = Record<string, Raw>;
export const record = (value: Raw): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};
export const list = (value: Raw) =>
	Array.isArray(value) ? value.map(record) : [];
export const strings = (value: Raw) =>
	Array.isArray(value) ? value.map(String) : [];
export const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);

/** Leaves out the fields without a value. */
export function tidy(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, item]) => item !== null && item !== undefined && item !== '')
			.map(([name, item]) => [name, tidy(item)]),
	);
}

/** One part of a list that the server gives as a whole. */
export const part = (
	name: string,
	all: Loose[],
	{ limit = 100, offset = 0 }: Loose,
) => ({
	total: all.length,
	[name]: all.slice(Number(offset), Number(offset) + Number(limit)),
});
export const holds = (text: Raw, ...values: Raw[]) =>
	!text ||
	values.some((value) =>
		String(value ?? '')
			.toLowerCase()
			.includes(String(text).toLowerCase()),
	);

export const HIDDEN = '[hidden]';
const NAMED =
	/(?:pass(?:word|wd|phrase|code)?|pwd|secret|token|[\w-]{0,40}key|access[_-]?key|credentials?|authorization|cookie|signature|\bhint)[\w-]{0,40}(?:\\*["'])?\s{0,3}[:=]\s*/i;
const BEARER = /\b(?:bearer|basic|digest)\s+(?=\S)/i;
const EMAIL =
	/[\p{L}\d._%+'-]{1,64}(?:@|%40)(?:[\p{L}\d-]{1,63}\.){1,8}\p{L}[\p{L}\d-]{1,62}/giu;
const MOST = 2000;

/** Hides the login and the values after a ? in an address, also in one that is not written well. */
function bare(word: string) {
	let text = word;
	const at = text.lastIndexOf('@');
	const start = text.indexOf('://');
	if (at > 0 && text.slice(0, at).includes(':') && /[/:]/.test(text))
		text = `${start >= 0 && start < at ? text.slice(0, start + 3) : ''}${HIDDEN}${text.slice(at)}`;
	const values = text.indexOf('?');
	if (values < 0) return text;
	// The quote after an address in a log stays.
	const end = /["'),;]*$/.exec(text)?.index ?? text.length;
	return values < end - 1
		? `${text.slice(0, values + 1)}${HIDDEN}${text.slice(end)}`
		: text;
}

const PEM = /-----BEGIN [A-Z ]+-----/;
/** A line from the middle of a key or a certificate. */
const KEY_PART = /^\s*[A-Za-z0-9+/]{40,}={0,2}\s*$/;
/** The last one, which is as short as it comes. */
const KEY_END = /^\s*[A-Za-z0-9+/]+={0,2}\s*$/;

/** One line of a log or of a configuration, without logins, tokens, email addresses and the values after a ?. */
export function line(raw: string) {
	// Nobody reads more of a line, and looking through it all would take long.
	const text = raw
		.slice(0, 2 * MOST)
		.replace(/\u001b\[[\d;]{0,20}m/g, '')
		.split(/(\s+)/)
		.map((word) =>
			/^eyJ[\w-]+\./.test(word.replace(/^\W+/, '')) ? HIDDEN : bare(word),
		)
		.join('')
		.replace(EMAIL, HIDDEN);
	const ends = [NAMED, BEARER, PEM]
		.map((words) => words.exec(text))
		.filter((found) => found !== null)
		.map((found) => found.index + found[0].length);
	const end = Math.min(...ends, text.length);
	const start = text.slice(0, end);
	const cut =
		start.length > MOST || raw.length > 2 * MOST
			? `${start.slice(0, MOST)}...`
			: start;
	return text.slice(end).trim() ? `${cut}${HIDDEN}` : cut;
}

/**
 * The lines of a log. The server writes a certificate of one's own with its private key into its log,
 * and a key can go over many lines.
 */
export function log(lines: string[]) {
	// The lines can begin in the middle of a key.
	const mark = lines.find((one) => /-----(?:BEGIN|END) /.test(one)) ?? '';
	const [first, last] = [
		mark.indexOf('-----BEGIN '),
		mark.indexOf('-----END '),
	];
	let inside = last >= 0 && (first < 0 || last < first);
	let part = false;
	return lines.map((one) => {
		const was = inside;
		const [start, end] = [
			one.lastIndexOf('-----BEGIN '),
			one.lastIndexOf('-----END '),
		];
		if (start >= 0 || end >= 0) inside = start > end;
		const tail = part && KEY_END.test(one);
		part = KEY_PART.test(one);
		return was || part || tail ? HIDDEN : line(one);
	});
}

/** nginx says where it stumbled, such as: unknown directive "foo" in /data/nginx/proxy_host/1.conf:34 */
export function why(value: Raw) {
	if (typeof value !== 'string') return undefined;
	const lines = value
		.split('\n')
		.map((one) => /\[(?:emerg|alert|crit|error)\]\s*(.*)$/.exec(one)?.[1] ?? '')
		.filter(Boolean);
	const said = lines[0] ?? value.split('\n').find((one) => one.trim()) ?? '';
	// The place is a file of the server.
	return (
		line(
			said.replace(/^\d+#\d+:\s*/, '').replace(/\s+in \/\S+:\d+$/, ''),
		).slice(0, 500) || undefined
	);
}

export type Kind = {
	/** Its place in the API. */
	path: string;
	/** The name of its id in the operations. */
	id: 'host_id' | 'stream_id';
	what: string;
	/** Its name in the log and in the list of changes. */
	log: string;
	object: string;
};
export const KINDS = {
	proxyHosts: {
		path: '/nginx/proxy-hosts',
		id: 'host_id',
		what: 'proxy host',
		log: 'proxy',
		object: 'proxy-host',
	},
	redirectionHosts: {
		path: '/nginx/redirection-hosts',
		id: 'host_id',
		what: 'redirection',
		log: 'redirection',
		object: 'redirection-host',
	},
	notFoundHosts: {
		path: '/nginx/dead-hosts',
		id: 'host_id',
		what: '404 host',
		log: 'dead',
		object: 'dead-host',
	},
	streams: {
		path: '/nginx/streams',
		id: 'stream_id',
		what: 'stream',
		log: 'stream',
		object: 'stream',
	},
} as const satisfies Record<string, Kind>;
export type Group = keyof typeof KINDS;

/** 0 stands for none. The list of changes can have an id as text. */
const some = (id: Raw) =>
	/^[1-9]\d{0,14}$/.test(String(id)) ? Number(id) : undefined;

/** Whether a name of a certificate stands for this one. A * stands for one part. */
const stands = (pattern: string, name: string) =>
	pattern === name ||
	(pattern.startsWith('*.') &&
		name.includes('.') &&
		pattern.slice(2) === name.slice(name.indexOf('.') + 1));

export function uncovered(names: string[], certificate: Loose) {
	const { provider, domain_names } = certificate;
	// Of a certificate of one's own, the server keeps one name only.
	if (provider !== 'letsencrypt' || !Array.isArray(domain_names))
		return undefined;
	const missing = names.filter(
		(name) =>
			!strings(domain_names).some((pattern) =>
				stands(pattern.toLowerCase(), name.toLowerCase()),
			),
	);
	return missing.length ? missing : undefined;
}

const used = (value: Raw) => {
	const { id, nice_name, expires_on, provider } = record(value);
	return id === undefined
		? undefined
		: {
				certificate_id: id,
				name: nice_name,
				expires_on,
				from: source(provider),
			};
};
const source = (provider: Raw) =>
	provider === 'letsencrypt'
		? 'lets_encrypt'
		: provider === 'other'
			? 'custom'
			: provider;

export const location = (value: Loose) => ({
	path: value.path,
	forward_scheme: value.forward_scheme,
	forward_host: value.forward_host,
	forward_port: Number(value.forward_port) || undefined,
	forward_path: value.forward_path,
	access_list_id: some(value.access_list_id),
	advanced_config:
		typeof value.advanced_config === 'string'
			? shown(value.advanced_config)
			: undefined,
});

/** Tells apart a host that is switched off, one that works, and one that nginx cannot work with. */
export function state(value: Loose) {
	const { nginx_online, nginx_err } = record(value.meta);
	const enabled = Boolean(value.enabled);
	const online =
		enabled && typeof nginx_online === 'boolean' ? nginx_online : undefined;
	return {
		enabled,
		online,
		problem:
			online === false ? (why(nginx_err) ?? 'nginx gave no reason') : undefined,
	};
}

const own = (value: Loose) => ownPaths(String(value.advanced_config ?? ''));
/** Whether the directives have a location of their own for /, in the place of the usual one, which has the access list. */
export const ownRoot = (value: Loose) => own(value).some(({ root }) => root);

/** The location that caching adds to a host. It knows no access list, and nginx takes it before the usual one and before regular expressions. */
const COPIES =
	'~* ^.*\\.(css|js|jpe?g|gif|png|webp|woff|woff2|eot|ttf|svg|ico|css\\.map|js\\.map)$';
/** Whether everybody gets pictures, scripts and styles although an access list stands there. Below a usual path they follow the list of that path. */
export function copiesOpen(value: Loose) {
	const paths = list(value.locations);
	return (
		Boolean(value.caching_enabled) &&
		!paths.some(({ path }) => path === '/') &&
		(Number(value.access_list_id) > 0 ||
			paths.some(
				({ path, access_list_id }) =>
					String(path).startsWith('~') && Number(access_list_id) > 0,
			))
	);
}
const hasList = ({ access_list_id }: Loose) => Number(access_list_id) > 0;
/** Whether an access list stands at the rule for /, which holds for this rule alone. */
const rootList = (value: Loose) =>
	list(value.locations).some((one) => one.path === '/' && hasList(one));
/** Whether everybody gets to what has no path of its own. */
export const rootOpen = (value: Loose) =>
	ownRoot(value) || (!some(value.access_list_id) && !rootList(value));
/** The paths that stay open although an access list stands at the host or at /. */
function freePaths(value: Loose) {
	const all = Boolean(some(value.access_list_id));
	const rules =
		!all && rootList(value)
			? list(value.locations).filter((one) => one.path !== '/' && !hasList(one))
			: [];
	return [
		...(all || rootList(value) ? own(value).map(({ path }) => path) : []),
		...rules.map(({ path }) => String(path)),
		...(copiesOpen(value) ? [COPIES] : []),
	];
}
/** Everything of a host that is open to everybody. */
export const openPaths = (value: Loose) => [
	...new Set([...(rootOpen(value) ? ['/'] : []), ...freePaths(value)]),
];

/** A host or a stream as the operations give it. */
export function host(group: Group, value: Loose): Loose {
	const kind = KINDS[group];
	const owner = record(value.owner);
	const names = strings(value.domain_names);
	const start = {
		[kind.id]: value.id,
		...(group === 'streams' ? {} : { domain_names: names }),
		...state(value),
	};
	const end = {
		certificate_id: some(value.certificate_id),
		certificate: used(value.certificate),
		uncovered_names: value.certificate
			? uncovered(names, record(value.certificate))
			: undefined,
		owner_id: value.owner_user_id,
		owner: owner.name,
		created_on: value.created_on,
		modified_on: value.modified_on,
	};
	if (group === 'streams')
		return {
			...start,
			incoming_port: value.incoming_port,
			forwarding_host: value.forwarding_host,
			forwarding_port: value.forwarding_port,
			tcp_forwarding: Boolean(value.tcp_forwarding),
			udp_forwarding: Boolean(value.udp_forwarding),
			...end,
			uncovered_names: undefined,
		};
	const https = {
		ssl_forced: Boolean(value.ssl_forced),
		http2_support: Boolean(value.http2_support),
		hsts_enabled: Boolean(value.hsts_enabled),
		hsts_subdomains: Boolean(value.hsts_subdomains),
	};
	const advanced_config =
		typeof value.advanced_config === 'string'
			? shown(value.advanced_config)
			: undefined;
	if (group === 'notFoundHosts')
		return { ...start, ...https, advanced_config, ...end };
	if (group === 'redirectionHosts')
		return {
			...start,
			forward_scheme: value.forward_scheme,
			forward_domain_name:
				typeof value.forward_domain_name === 'string'
					? line(value.forward_domain_name)
					: undefined,
			forward_http_code: value.forward_http_code,
			preserve_path: Boolean(value.preserve_path),
			block_exploits: Boolean(value.block_exploits),
			...https,
			advanced_config,
			...end,
		};
	const access = record(value.access_list);
	const free = freePaths(value);
	return {
		...start,
		forward_scheme: value.forward_scheme,
		forward_host: value.forward_host,
		forward_port: value.forward_port,
		access_list_id: some(value.access_list_id),
		access_list: access.name,
		access_list_skipped:
			some(value.access_list_id) && ownRoot(value) ? true : undefined,
		access_list_open_paths: free.length ? free : undefined,
		allow_websocket_upgrade: Boolean(value.allow_websocket_upgrade),
		block_exploits: Boolean(value.block_exploits),
		caching_enabled: Boolean(value.caching_enabled),
		trust_forwarded_proto: Boolean(value.trust_forwarded_proto),
		...https,
		locations: list(value.locations).map(location),
		advanced_config,
		...end,
	};
}

/** What a list shows of a host: no directives, and only the paths of its locations. */
export function brief(group: Group, value: Loose) {
	const {
		advanced_config,
		locations,
		certificate,
		owner_id,
		created_on,
		modified_on,
		...rest
	} = host(group, value);
	const { name, expires_on } = record(certificate);
	return {
		...rest,
		certificate: name,
		certificate_expires_on: expires_on,
		locations:
			Array.isArray(locations) && locations.length
				? locations.map(({ path }) => path)
				: undefined,
		has_advanced_config: advanced_config ? true : undefined,
	};
}

export const accessList = (value: Loose) => ({
	list_id: value.id,
	name: value.name,
	satisfy_any: Boolean(value.satisfy_any),
	pass_auth: Boolean(value.pass_auth),
	users: list(value.items).map(({ username }) => username),
	rules: list(value.clients).map(({ directive, address }) => ({
		directive,
		address,
	})),
	owner_id: value.owner_user_id,
	owner: record(value.owner).name,
	created_on: value.created_on,
	modified_on: value.modified_on,
});

const named = (value: Raw) =>
	list(value).map(({ id, domain_names }) => ({
		host_id: id,
		domain_names: strings(domain_names),
	}));

export function certificate(value: Loose) {
	const meta = record(value.meta);
	const uses = {
		proxy_hosts: named(value.proxy_hosts),
		redirection_hosts: named(value.redirection_hosts),
		not_found_hosts: named(value.dead_hosts),
		streams: list(value.streams).map(({ id, incoming_port }) => ({
			stream_id: id,
			incoming_port,
		})),
	};
	return {
		certificate_id: value.id,
		name: value.nice_name,
		from: source(value.provider),
		domain_names: strings(value.domain_names),
		expires_on: value.expires_on,
		dns_provider: meta.dns_challenge ? meta.dns_provider : undefined,
		in_use: Object.values(uses).some(({ length }) => length > 0),
		...Object.fromEntries(
			Object.entries(uses).filter(([, { length }]) => length),
		),
		owner_id: value.owner_user_id,
		owner: record(value.owner).name,
		created_on: value.created_on,
		modified_on: value.modified_on,
	};
}

const RIGHTS = [
	'proxy_hosts',
	'redirection_hosts',
	'dead_hosts',
	'streams',
	'access_lists',
	'certificates',
] as const;
export const isAdmin = (value: Loose) => strings(value.roles).includes('admin');

export function permissions(value: Raw) {
	const given = record(value);
	if (!given.visibility) return undefined;
	const ids = record(given.meta).proxy_host_ids;
	return {
		visibility: given.visibility,
		...Object.fromEntries(RIGHTS.map((name) => [name, given[name]])),
		proxy_host_ids:
			Array.isArray(ids) && ids.length ? ids.map(Number) : undefined,
	};
}

export const user = (value: Loose) => ({
	user_id: value.id,
	name: value.name,
	nickname: value.nickname,
	email: value.email,
	admin: isAdmin(value),
	is_disabled: Boolean(value.is_disabled),
	// An admin can do everything, whatever stands there.
	permissions: isAdmin(value) ? undefined : permissions(value.permissions),
	created_on: value.created_on,
	modified_on: value.modified_on,
});

/** One change. What was saved is given only where it is known what can be in it. */
export function change(value: Loose, details: boolean) {
	const meta = record(value.meta);
	const type = String(value.object_type);
	const who = record(value.user);
	const group = (Object.keys(KINDS) as Group[]).find(
		(name) => KINDS[name].object === type,
	);
	const names = strings(meta.domain_names);
	return {
		entry_id: value.id,
		at: value.created_on,
		action: value.action,
		object_type: value.object_type,
		object_id: value.object_id,
		object: names.length
			? names.join(', ')
			: type === 'stream' && meta.incoming_port
				? `port ${meta.incoming_port}`
				: (meta.nice_name ?? meta.name),
		user_id: value.user_id,
		user: who.name,
		values: details ? saved(group, type, meta) : undefined,
	};
}

function saved(
	group: Group | undefined,
	type: string,
	meta: Loose,
): Loose | undefined {
	let all: Loose = {};
	if (group)
		all = {
			...host(group, meta),
			enabled: undefined,
			online: undefined,
			problem: undefined,
		};
	if (type === 'access-list') all = accessList(meta);
	if (type === 'certificate') all = { ...certificate(meta), in_use: undefined };
	if (type === 'user')
		all = {
			...user(meta),
			permissions: permissions(meta.permissions) ?? permissions(meta),
		};
	if (type === 'setting') all = { page: meta.value };
	// A change holds only some fields, and one that is not there is not false.
	const has: Record<string, string> = {
		name: type === 'certificate' ? 'nice_name' : 'name',
		users: 'items',
		rules: 'clients',
		admin: 'roles',
		from: 'provider',
		owner_id: 'owner_user_id',
	};
	const kept = Object.entries(all).filter(
		([name]) =>
			(has[name] ?? name) in meta ||
			['permissions', 'dns_provider', 'page'].includes(name),
	);
	return kept.length ? Object.fromEntries(kept) : undefined;
}
