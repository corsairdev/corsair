import { isIP, isIPv4 } from 'node:net';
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

export const whole = (value: Raw) => {
	const number =
		value === null || value === undefined || value === ''
			? Number.NaN
			: Number(value);
	return Number.isFinite(number) ? Math.round(number) : undefined;
};
/** A part of 1, as a percentage. */
export const percent = (value: Raw) => {
	const number =
		value === null || value === undefined || value === ''
			? Number.NaN
			: Number(value);
	return Number.isFinite(number)
		? Math.round(number * 10_000) / 100
		: undefined;
};
/** The server sends 1 and 0, and now and then nothing for no. */
export const yes = (value: Raw) =>
	value === 1 || value === '1' || value === true;
/** Seconds since 1970. The server sends 0 for never. */
export const time = (value: Raw) => {
	const seconds = Number(value);
	return Number.isFinite(seconds) && seconds > 0
		? new Date(seconds * 1000).toISOString()
		: undefined;
};
export const words = (value: Raw) =>
	String(value ?? '')
		.split(/[\s,;]+/)
		.filter(Boolean);

export const HIDDEN = '[hidden]';
const NAMED =
	/(?:pass(?:word|wd|phrase|code)?|pwd|secret|token|[\w-]{0,40}key|credentials?|authorization|cookie|signature|ticket)[\w-]{0,40}(?:\\*["'])?(?:\s{0,3}[:=]\s*|\s+(?=\\*['"]))/i;
const BEARER =
	/\b(?:bearer|basic|digest)\s+(?=\S)|\b(?:PVEAPIToken|PVEAuthCookie|PBSAPIToken)=/i;
const PEM = /-----BEGIN [A-Z ]+-----/;
/** What stands behind the options of a program: --password x, curl -u name:x, sshpass -p x, user=name%x. */
const OPTION =
	/(?:^|\s)--?[\w-]{0,40}(?:pass(?:word|wd|phrase|code)?|pwd|secret|token|key)[\w-]{0,40}\s+(?=\S)|\s(?:-u|--user|--proxy-user)[\s=]{0,3}[^\s:]{1,100}:(?=\S)|\bsshpass\s+-p\s{0,3}|(?:\buser(?:name)?=|\s-U\s{0,3})[^\s%]{1,100}%(?=\S)/i;
const MOST = 2000;

/** Hides the login and the values after a ? in an address, also in one that is not written well. */
function bare(word: string) {
	let text = word;
	const at = text.lastIndexOf('@');
	const start = text.indexOf('://');
	if (start >= 0 && at > start)
		text = `${text.slice(0, start + 3)}${HIDDEN}${text.slice(at)}`;
	const values = text.indexOf('?');
	if (values < 0) return text;
	// The quote after an address in a log stays.
	const end = /["'),;]*$/.exec(text)?.index ?? text.length;
	return values < end - 1
		? `${text.slice(0, values + 1)}${HIDDEN}${text.slice(end)}`
		: text;
}

/** One line of a log or of a configuration, without logins, tokens and the values after a ?. */
export function line(raw: string) {
	// Nobody reads more of a line, and looking through it all would take long.
	const text = raw
		.slice(0, 2 * MOST)
		.replace(/\u001b\[[\d;]{0,20}m/g, '')
		.split(/(\s+)/)
		.map((word) =>
			/^eyJ[\w-]+\./.test(word.replace(/^\W+/, '')) ? HIDDEN : bare(word),
		)
		.join('');
	const ends = [NAMED, BEARER, PEM, OPTION]
		.map((names) => names.exec(text))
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

/** A full line of a key, also behind the time and the program in a journal. A checksum has only small letters and digits. */
const KEY_PART =
	/(?:^|: )\s*(?![0-9a-f]+$)(?:[A-Za-z0-9+/]{64}|[A-Za-z0-9+/]{70}|[A-Za-z0-9+/]{76})$/;
/** What can be the last line of a key. */
const KEY_END = /(?:^|: )\s*[A-Za-z0-9+/]{1,76}={0,2}$/;

/** The lines of a log. A key can go over many lines, and the log can begin in the middle of one. */
export function log(lines: string[]) {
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
		const text = one.trimEnd();
		const full = KEY_PART.test(text);
		const hides = was || full || (part && KEY_END.test(text));
		part = full;
		return hides ? HIDDEN : line(one);
	});
}

/** What the server says about a refusal, in one short line. */
export function said(value: Raw) {
	if (typeof value !== 'string') return undefined;
	const [first] = value.split('\n').filter((one) => one.trim());
	if (!first) return undefined;
	// Without a majority of its nodes, a cluster takes no changes.
	if (/no quorum|'\/etc\/pve\/.{0,200}Permission denied/.test(first))
		return 'the cluster can change nothing at the moment, because too few of its nodes are online';
	return (
		line(first.trim())
			.slice(0, 300)
			.replace(/[.?\s]+$/, '') || undefined
	);
}

/**
 * A setting such as "local-lvm:vm-100-disk-0,size=32G,ssd=1". The first part can stand without a name,
 * and then belongs to the name given here.
 */
export function parts(text: Raw, first: string): Map<string, string> {
	return new Map(
		String(text ?? '')
			.split(',')
			.filter(Boolean)
			.map((one, place): [string, string] => {
				const at = one.indexOf('=');
				return at < 0 || (place === 0 && one.slice(0, at).includes(':'))
					? [first, one]
					: [one.slice(0, at), one.slice(at + 1)];
			}),
	);
}
export const joined = (all: ReadonlyMap<string, string>, first?: string) =>
	[...all]
		.map(([name, value]) => (name === first ? value : `${name}=${value}`))
		.join(',');

const UNITS = { K: 1024, M: 1024 ** 2, G: 1024 ** 3, T: 1024 ** 4 } as const;
/** The bytes of a size such as 32G. */
export function bytes(size: Raw) {
	const [, number, unit] =
		/^(\d+(?:\.\d+)?)([KMGT])?$/.exec(String(size ?? '')) ?? [];
	return number
		? Math.round(
				Number(number) * (unit ? UNITS[unit as keyof typeof UNITS] : 1),
			)
		: undefined;
}

export type Kind = 'vm' | 'container';
export const DISK = {
	vm: /^(?:scsi|virtio|sata|ide)\d+$/,
	container: /^(?:rootfs|mp\d+)$/,
} as const;
const SMALL = /^(?:efidisk0|tpmstate0)$/;
const UNUSED = /^unused\d+$/;
const FIRST = { vm: 'file', container: 'volume' } as const;

/** One disk of a guest, or a drive for CDs. */
export function disk(kind: Kind, slot: string, text: Raw): Loose {
	const all = parts(
		text,
		UNUSED.test(slot) && kind === 'vm' ? 'file' : FIRST[kind],
	);
	const volume = all.get(FIRST[kind]) ?? '';
	const [storage] = volume.includes(':') ? volume.split(':') : [];
	const cloudinit = /(?:^|[:/-])cloudinit(?:$|\.)/.test(volume);
	return {
		slot,
		use: UNUSED.test(slot)
			? 'unused'
			: cloudinit
				? 'cloud_init'
				: all.get('media') === 'cdrom'
					? 'cdrom'
					: SMALL.test(slot)
						? 'firmware'
						: 'disk',
		storage,
		volume: volume === 'none' ? undefined : volume,
		size: all.get('size'),
		mount_path:
			kind === 'container'
				? slot === 'rootfs'
					? '/'
					: all.get('mp')
				: undefined,
		// Mount points of a container are only in a backup when they say so.
		in_backups:
			UNUSED.test(slot) || cloudinit || all.get('media') === 'cdrom'
				? undefined
				: slot === 'rootfs'
					? true
					: kind === 'vm'
						? all.get('backup') !== '0'
						: all.get('backup') === '1',
	};
}

const MODEL =
	/^(?:e1000|e1000-82540em|e1000-82544gc|e1000-82545em|e1000e|i82551|i82557b|i82559er|ne2k_isa|ne2k_pci|pcnet|rtl8139|virtio|vmxnet3)$/;
/** The model of a card can stand as a name of its own, with the address of the card as its value. */
export function card(text: Raw) {
	const all = parts(text, 'model');
	for (const [name, value] of all)
		if (MODEL.test(name)) {
			all.delete(name);
			all.set('model', name);
			all.set('macaddr', value);
		}
	return all;
}
const flag = (value: string | undefined, missing = false) =>
	value === undefined ? missing : value === '1';

/** One network card of a guest. */
export function network(kind: Kind, slot: string, text: Raw): Loose {
	const all = kind === 'vm' ? card(text) : parts(text, 'name');
	return {
		slot,
		model: kind === 'vm' ? all.get('model') : undefined,
		name: all.get('name'),
		mac: all.get(kind === 'vm' ? 'macaddr' : 'hwaddr'),
		bridge: all.get('bridge'),
		vlan: whole(all.get('tag')),
		firewall: flag(all.get('firewall')),
		connected: !flag(all.get('link_down')),
		ipv4: all.get('ip'),
		gateway4: all.get('gw'),
		ipv6: all.get('ip6'),
		gateway6: all.get('gw6'),
	};
}

const by = (one: Loose, other: Loose) =>
	String(one.slot).localeCompare(String(other.slot), 'en', { numeric: true });
const NET = /^net\d+$/;
/** What stands in a configuration beside its settings. */
const APART = new Set([
	'digest',
	'snapshots',
	'parent',
	'snaptime',
	'vmstate',
	'pending',
	'description',
	'name',
	'hostname',
	'tags',
	'template',
	'lock',
]);

/** A setting as people read it. The server keeps a password, and the environment can hold one. */
function shown(name: string, value: Raw) {
	if (name === 'cipassword' || name === 'env') return HIDDEN;
	if (name !== 'sshkeys')
		return line(
			typeof value === 'object' ? JSON.stringify(value) : String(value),
		);
	try {
		return decodeURIComponent(String(value)).trim();
	} catch {
		return HIDDEN;
	}
}

/** The disks of a guest, and the drives for CDs. */
export const disks = (kind: Kind, config: Loose) =>
	Object.entries(config)
		.filter(
			([slot]) =>
				DISK[kind].test(slot) || SMALL.test(slot) || UNUSED.test(slot),
		)
		.map(([slot, value]) => disk(kind, slot, value))
		.sort(by);
export const networks = (kind: Kind, config: Loose) =>
	Object.entries(config)
		.filter(([slot]) => NET.test(slot))
		.map(([slot, value]) => network(kind, slot, value))
		.sort(by);

/** The configuration of a guest, in parts. */
export function settings(kind: Kind, config: Loose): Loose {
	return {
		name: config.name ?? config.hostname,
		description: config.description,
		tags: words(config.tags),
		template: yes(config.template),
		lock: config.lock,
		disks: disks(kind, config),
		networks: networks(kind, config),
		settings: Object.entries(config)
			.filter(
				([name]) =>
					!APART.has(name) &&
					!DISK[kind].test(name) &&
					!SMALL.test(name) &&
					!UNUSED.test(name) &&
					!NET.test(name),
			)
			.map(([name, value]) => ({ setting: name, value: shown(name, value) }))
			.sort((one, other) => one.setting.localeCompare(other.setting)),
	};
}

/** The settings that wait until the guest starts anew. */
export const waits = (rows: Loose[]) =>
	rows.filter((one) => one.pending !== undefined || Number(one.delete) > 0);
/** The same for reading. */
export const waiting = (rows: Loose[]) =>
	rows.map((one) => {
		const name = String(one.key);
		return {
			setting: name,
			now: one.value === undefined ? undefined : shown(name, one.value),
			next: one.pending === undefined ? undefined : shown(name, one.pending),
			removed: Number(one.delete) > 0,
		};
	});

/** A guest as it stands in the list of the whole cluster. */
export const guest = (one: Loose): Loose => ({
	vmid: whole(one.vmid),
	name: one.name,
	kind: one.type === 'lxc' ? 'container' : 'vm',
	node: one.node,
	status: one.status,
	template: yes(one.template),
	tags: words(one.tags),
	pool: one.pool,
	lock: one.lock,
	ha_state: one.hastate,
	cores: one.maxcpu,
	cpu_percent: percent(one.cpu),
	memory_used_bytes: one.mem,
	memory_total_bytes: one.maxmem,
	disk_used_bytes: one.type === 'lxc' ? one.disk : undefined,
	disk_total_bytes: one.maxdisk,
	uptime_seconds: one.uptime,
});

/** A task that the server runs beside the request. */
export function task(one: Loose): Loose {
	const end = String(one.exitstatus ?? one.status ?? '');
	const running =
		one.exitstatus === undefined &&
		(!one.status || /^running$/i.test(end)) &&
		!one.endtime;
	const state = running
		? 'running'
		: /^OK$/.test(end)
			? 'ok'
			: /^WARNINGS/.test(end)
				? 'warnings'
				: end && end !== 'stopped'
					? 'failed'
					: 'unknown';
	return {
		task_id: one.upid,
		kind: one.type,
		about: one.id,
		node: one.node,
		user: one.tokenid ? `${one.user}!${one.tokenid}` : one.user,
		started_at: time(one.starttime),
		ended_at: time(one.endtime),
		state,
		reason: state === 'failed' ? said(end) : undefined,
	};
}

/** A backup, an ISO image, a template or a disk in a storage. */
export const volume = (one: Loose, storage: Raw, node: Raw): Loose => ({
	file_id: one.volid,
	storage,
	node,
	kind:
		{
			vztmpl: 'template',
			import: 'image',
			images: 'vm_disk',
			rootdir: 'container_disk',
		}[String(one.content)] ?? one.content,
	format: one.format,
	size_bytes: whole(one.size),
	created_at: time(one.ctime),
	vmid: whole(one.vmid),
	notes: one.content === 'backup' ? one.notes : undefined,
	protected: one.content === 'backup' ? yes(one.protected) : undefined,
});

/** What a volume is called says what a backup is of. */
export const backupOf = (
	volid: Raw,
): { kind: Kind; vmid: number } | undefined => {
	const text = String(volid);
	const [, type, id] =
		/(?:\/|:)vzdump-(qemu|lxc|openvz)-(\d+)-/.exec(text) ??
		/:backup\/(vm|ct)\/(\d+)\//.exec(text) ??
		[];
	return type
		? {
				kind: type === 'qemu' || type === 'vm' ? 'vm' : 'container',
				vmid: Number(id),
			}
		: undefined;
};

const KEEPS = [
	'last',
	'hourly',
	'daily',
	'weekly',
	'monthly',
	'yearly',
] as const;
/** How many backups stay. The server sends text or an object. */
export function keeps(value: Raw): Loose | undefined {
	if (value === undefined || value === null) return undefined;
	const all =
		typeof value === 'object'
			? record(value)
			: Object.fromEntries(parts(value, 'keep-all'));
	if (yes(all['keep-all'])) return { all: true };
	return Object.fromEntries(
		KEEPS.map((name) => [name, whole(all[`keep-${name}`])]).filter(
			([, count]) => count !== undefined,
		),
	);
}
export const keeping = (keep: Raw) =>
	yes(record(keep).all)
		? 'keep-all=1'
		: KEEPS.filter((name) => record(keep)[name] !== undefined)
				.map((name) => `keep-${name}=${record(keep)[name]}`)
				.join(',');

export const job = (one: Loose): Loose => ({
	job_id: one.id,
	enabled: one.enabled === undefined || yes(one.enabled),
	schedule: one.schedule ?? [one.dow, one.starttime].filter(Boolean).join(' '),
	next_run_at: time(one['next-run']),
	guests: one.vmid
		? 'listed'
		: one.pool
			? 'pool'
			: yes(one.all)
				? 'all'
				: undefined,
	vmids: one.vmid ? words(one.vmid).map(Number) : undefined,
	except_vmids: one.exclude ? words(one.exclude).map(Number) : undefined,
	pool: one.pool,
	node: one.node,
	storage: one.storage,
	mode: one.mode ?? 'snapshot',
	keep: keeps(one['prune-backups']),
	comment: one.comment,
});

/** An address as a number. The last digits of a long one do not count here. */
function amount(address: string): number {
	if (isIPv4(address))
		return address.split('.').reduce((sum, one) => sum * 256 + Number(one), 0);
	const groups = (half: string): number[] =>
		half
			.split(':')
			.filter(Boolean)
			.flatMap((one) =>
				isIPv4(one)
					? [Math.floor(amount(one) / 65536), amount(one) % 65536]
					: [Number.parseInt(one, 16)],
			);
	const [start = '', end] = address.split('::');
	const [before, after] = [groups(start), groups(end ?? '')];
	return [
		...before,
		...new Array(Math.max(0, 8 - before.length - after.length)).fill(0),
		...after,
	].reduce((sum, one) => sum * 65536 + one, 0);
}
/** Whether addresses take in half the internet or more, such as 0.0.0.0/0, or 0.0.0.0/1 and 128.0.0.0/1. What a name stands for is not known here. */
export function everywhere(text: Raw) {
	const ranges = words(text).flatMap((one) => {
		const [from = '', to] = one.split('-');
		const [address = '', length] = from.split('/');
		const kind = isIP(address);
		if (!kind) return [];
		const start = amount(address);
		const size =
			length === undefined
				? 1
				: 2 ** ((kind === 4 ? 32 : 128) - Number(length));
		return [
			{
				kind,
				start: length === undefined ? start : Math.floor(start / size) * size,
				end:
					to && isIP(to)
						? amount(to) + 1
						: (length === undefined ? start : Math.floor(start / size) * size) +
							size,
			},
		];
	});
	// All public addresses of IPv6 are in an eighth of them.
	return [
		[4, 2 ** 31],
		[6, 2 ** 125],
	].some(([kind, much]) => {
		let [covered, reached] = [0, 0];
		for (const { start, end } of ranges
			.filter((one) => one.kind === kind)
			.sort((one, other) => one.start - other.start)) {
			covered += Math.max(0, end - Math.max(start, reached));
			reached = Math.max(reached, end);
		}
		return covered >= much!;
	});
}

/** One rule of the firewall of a guest. */
export const rule = (one: Loose): Loose => ({
	position: whole(one.pos),
	enabled: yes(one.enable),
	direction: one.type,
	action: one.action,
	macro: one.macro,
	network: one.iface,
	source: one.source,
	destination: one.dest,
	protocol: one.proto,
	source_port: one.sport,
	destination_port: one.dport,
	icmp_type: one['icmp-type'],
	log: one.log === 'nolog' ? undefined : one.log,
	comment: one.comment,
});

/** At most so many points, each with the middle of what it stands for, or with the highest value. */
export function thin(rows: Loose[], highest = false, most = 100) {
	const size = Math.ceil(rows.length / most) || 1;
	return Array.from({ length: Math.ceil(rows.length / size) }, (_, place) => {
		const some = rows.slice(place * size, (place + 1) * size);
		const names = new Set(some.flatMap((one) => Object.keys(one)));
		return Object.fromEntries(
			[...names].map((name) => {
				const values = some
					.map((one) => one[name])
					.filter((value) => value !== undefined && value !== null)
					.map(Number)
					.filter(Number.isFinite);
				return [
					name,
					name === 'time'
						? some[0]?.time
						: !values.length
							? undefined
							: highest
								? Math.max(...values)
								: values.reduce((sum, value) => sum + value, 0) / values.length,
				];
			}),
		) as Loose;
	});
}
