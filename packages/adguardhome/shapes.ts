import type { Raw } from './transport';

// What the server sends has passed no schema yet; it is checked by the output schema after this.
export type Loose = Record<string, Raw>;
/** The server sent something else than it should. An empty value in its place would look true. */
export class Unreadable extends Error {}
const unreadable = (): never => {
	throw new Unreadable('unreadable');
};
export const isRecord = (value: Raw): value is Loose =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
// The server leaves an empty part out, or gives null for it.
const isEmpty = (value: Raw) => value === undefined || value === null;
export const record = (value: Raw): Loose =>
	isEmpty(value) ? {} : isRecord(value) ? value : unreadable();
export const list = (value: Raw): Loose[] =>
	isEmpty(value)
		? []
		: Array.isArray(value) && value.every(isRecord)
			? value
			: unreadable();
export const strings = (value: Raw): string[] =>
	isEmpty(value)
		? []
		: Array.isArray(value) && value.every((one) => typeof one === 'string')
			? value
			: unreadable();
export const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);

const HIDDEN = '[hidden]';

/** Undoes the encoding of an address, also when it was encoded more than once. */
function decoded(text: string): string {
	const plain = text.replace(/%(?:25)*([0-9a-f]{2})/gi, (_, code: string) =>
		String.fromCharCode(Number.parseInt(code, 16)),
	);
	return plain === text ? text : decoded(plain);
}
export const isHidden = (text: string) =>
	decoded(text).toLowerCase().includes(HIDDEN);

/** The login before a host, and all that follows a ? or #. They are judged as they were saved, not as they would be read. */
const bare = (address: string) =>
	address
		.replace(/^([a-z0-9+]+:\/\/)[^/?#]*@/i, `$1${HIDDEN}@`)
		.replace(/([?#]).+$/s, `$1${HIDDEN}`);

/** The address of a list, without the login and the values after the path. */
export const listAddress = (text: string) =>
	text.replace(/(?<![a-z0-9+])[a-z0-9+]+:\/\/\S+/gi, bare);

/** Some services have the id of a customer in the name of the server, with the name of a device before it. Each word is read once. */
const customers = (text: string) =>
	text.replace(/[\w%.-]+/g, (word) =>
		word.replace(
			/^.+(?=\.(?:dns\.nextdns\.io|dns\.controld\.com|d\.adguard-dns\.com)\b)/i,
			HIDDEN,
		),
	);
/** The address of an upstream server. Its path is often the key of a customer, unless it is the usual one. */
export const upstreamAddress = (text: string) =>
	customers(text).replace(
		/(?<![a-z0-9+])[a-z0-9+]+:\/\/[^\s"]+/gi,
		(address) => {
			// A stamp of a server for DNS over HTTPS holds its path, in letters nobody can read at sight.
			if (/^sdns:\/\/Ag/i.test(address)) return `sdns://${HIDDEN}`;
			const [, start = '', path = '', rest = ''] =
				/^([a-z0-9+]+:\/\/[^/?#]*)([^?#]*)(.*)$/is.exec(bare(address)) ?? [];
			return (
				start +
				(/^(\/|\/dns-query|\/resolve)?$/.test(path) ? path : `/${HIDDEN}`) +
				rest
			);
		},
	);

const HOUR = 3_600_000;
const MINUTE = 60_000;
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const clock = (ms: Raw) =>
	`${String(Math.floor(Number(ms) / HOUR)).padStart(2, '0')}:${String(Math.floor((Number(ms) % HOUR) / MINUTE)).padStart(2, '0')}`;
const since = (time: Raw) => {
	const [hours = 0, minutes = 0] = String(time).split(':').map(Number);
	return hours * HOUR + minutes * MINUTE;
};

/** The times at which blocked services are open, in hours and minutes. The server counts in milliseconds. */
export function open(schedule: Raw) {
	const all = record(schedule);
	return {
		time_zone: all.time_zone,
		open: DAYS.flatMap((day) => {
			const { start, end } = record(all[day]);
			return typeof end === 'number' && end > 0
				? [{ day, start: clock(start ?? 0), end: clock(end) }]
				: [];
		}),
	};
}
export function schedule(value: Raw): Loose {
	const { time_zone, open } = record(value);
	return {
		time_zone,
		...Object.fromEntries(
			list(open).map(({ day, start, end }) => [
				day,
				{ start: since(start), end: since(end) },
			]),
		),
	};
}

/** Leaves out what says nothing: null, an empty text and what the server did not send. */
export function tidy(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, item]) => item !== null && item !== undefined && item !== '')
			.map(([name, item]) => [name, tidy(item)]),
	);
}

/** A filter list, and on which side it works. */
export const filterList = (type: string, value: Loose) => ({
	list_id: value.id,
	type,
	name: value.name,
	url: typeof value.url === 'string' ? listAddress(value.url) : value.url,
	enabled: value.enabled,
	rules_count: value.rules_count,
	last_updated: value.last_updated,
});

export function client(value: Loose) {
	const {
		blocked_services_schedule,
		upstreams,
		whois_info,
		blocked_services,
		...rest
	} = value;
	return {
		...rest,
		tags: strings(rest.tags),
		blocked_services: strings(blocked_services),
		...(blocked_services_schedule !== undefined && {
			blocked_services_schedule: open(blocked_services_schedule),
		}),
		upstreams: strings(upstreams).map(upstreamAddress),
		...(Object.keys(record(whois_info)).length && { whois_info }),
	};
}

export function dns(value: Loose) {
	const hidden = (name: string) => strings(value[name]).map(upstreamAddress);
	return {
		...value,
		upstream_dns: hidden('upstream_dns'),
		bootstrap_dns: hidden('bootstrap_dns'),
		fallback_dns: hidden('fallback_dns'),
		local_ptr_upstreams: hidden('local_ptr_upstreams'),
	};
}

export function query(value: Loose) {
	const {
		client_info,
		elapsedMs,
		upstream,
		question,
		rules,
		original_answer,
		...rest
	} = value;
	const { name, disallowed, whois } = record(client_info);
	const { class: _, unicode_name, ...asked } = record(question);
	return {
		...rest,
		...asked,
		...(unicode_name !== undefined && { unicode_name }),
		client_name: name,
		...(disallowed === true && { disallowed }),
		...(Object.keys(record(whois)).length && { whois }),
		elapsed_ms: Number(elapsedMs),
		upstream:
			typeof upstream === 'string' ? upstreamAddress(upstream) : upstream,
		...(list(rules).length && { rules }),
		...(list(original_answer).length && { original_answer }),
	};
}

/** The server gives a ranking as one object for each place, such as {"example.org": 12}. */
const ranking = (value: Raw, show: (name: string) => string = (name) => name) =>
	list(value).flatMap((one) =>
		Object.entries(one).map(([name, count]) => ({ name: show(name), count })),
	);

export function stats(value: Loose) {
	const { top_upstreams_avg_time, ...rest } = value;
	return {
		...rest,
		top_queried_domains: ranking(value.top_queried_domains),
		top_blocked_domains: ranking(value.top_blocked_domains),
		top_clients: ranking(value.top_clients),
		top_upstreams_responses: ranking(
			value.top_upstreams_responses,
			upstreamAddress,
		),
		top_upstreams_avg_time: ranking(
			top_upstreams_avg_time,
			upstreamAddress,
		).map(({ name, count }) => ({ name, seconds: count })),
	};
}

export function dhcp(value: Loose) {
	const { v4, v6, ...rest } = value;
	return { ...rest, v4: record(tidy(v4)), v6: record(tidy(v6)) };
}

export function certificate(value: Loose) {
	const {
		private_key,
		certificate_chain,
		private_key_path,
		certificate_path,
		dnscrypt_config_file,
		not_before,
		not_after,
		...rest
	} = value;
	// The server gives the year 1 for a certificate that is not there.
	const day = (at: Raw) => (String(at).startsWith('0001-') ? undefined : at);
	return { ...rest, not_before: day(not_before), not_after: day(not_after) };
}

export const settings = ({ interval, ...rest }: Loose) => ({
	...rest,
	interval_hours: Number(interval) / HOUR,
});
export const hours = (value: Raw) => Number(value) * HOUR;
