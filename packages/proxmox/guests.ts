import type { Kind, Loose } from './shapes';
import {
	bytes,
	card,
	disk,
	disks,
	given,
	holds,
	joined,
	list,
	network,
	networks,
	part,
	parts,
	percent,
	record,
	rule,
	settings,
	guest as shown,
	strings,
	thin,
	time,
	waiting,
	whole,
	words,
	yes,
} from './shapes';
import type { Guest, Id, Task, Tools } from './tools';
import { OLD, TASK } from './tools';
import type { Raw } from './transport';

/** Whoever approves a call sees the name in it, and not only a number. */
function named(vmid: Raw, { name, hostname }: Loose, given: Raw, tools: Tools) {
	if ((given ?? '') !== String(name ?? hostname ?? ''))
		tools.stop(
			`${vmid} has another name than the one given. guests.getConfig shows it`,
		);
}

const about = ({ vmid, kind, node, name }: Guest): Loose => ({
	vmid,
	name: name || undefined,
	kind,
	node,
});
const HA =
	'High availability looks after this guest, so the cluster does it in a moment';

/** The answer of a change that a task makes. */
async function ended(guest: Guest, task: Task, tools: Tools): Promise<Loose> {
	const now = await tools
		.maybe(() => tools.state(guest))
		.catch(() => undefined);
	return {
		...about(guest),
		changed: true,
		status: now?.status,
		...TASK(task),
		note: now?.managed ? HA : undefined,
	};
}

async function power(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const only = id.startsWith('vms.') ? 'vm' : undefined;
	const guest = await tools.guest(args.vmid, only);
	const { status, template } = await tools.state(guest);
	const same = { ...about(guest), changed: false, done: true, status };
	const go = async (what: string, body: Loose = {}) =>
		ended(
			guest,
			await tools.run('POST', `${guest.path}/status/${what}`, body),
			tools,
		);
	const running = status === 'running';
	const off = status === 'stopped' || status === 'hibernated';
	switch (id) {
		case 'guests.start':
			if (template)
				tools.stop('this is a template, which cannot start. Clone it first');
			if (running) return same;
			if (status === 'paused')
				return tools.stop(
					'this virtual machine is paused. vms.resume lets it go on',
				);
			return go('start');
		case 'guests.shutdown':
			if (off) return same;
			if (status === 'paused')
				return tools.stop(
					'this virtual machine is paused and cannot shut down. Use vms.resume first, or guests.stop',
				);
			return go('shutdown', {
				timeout: args.timeout_seconds,
				forceStop: args.force_after_timeout ? 1 : 0,
			});
		case 'guests.stop':
			return off
				? same
				: go('stop', {
						'overrule-shutdown': (await tools.state(guest)).managed
							? undefined
							: 1,
					});
		case 'guests.reboot': {
			if (!running)
				return tools.stop(
					`this guest is ${status}, so it cannot start anew. guests.start starts it`,
				);
			// The task ends when the guest is off. Another process of the server starts it then.
			const answer = await go('reboot', { timeout: args.timeout_seconds });
			if (!answer.done || answer.status !== 'stopped') return answer;
			const again = await tools
				.until(
					async () => (await tools.state(guest, tools.rest)).status,
					'running',
				)
				.catch(() => undefined);
			return {
				...answer,
				status: again ?? answer.status,
				note:
					again === 'running'
						? answer.note
						: (answer.note ??
							'It has shut down, and has not started again yet. guests.get shows when it runs'),
			};
		}
		case 'vms.reset':
			return off
				? tools.stop(
						'this virtual machine does not run. guests.start starts it',
					)
				: go('reset');
		case 'vms.suspend':
			if (args.to_disk ? off : off || status === 'paused')
				return status === 'stopped'
					? tools.stop('this virtual machine does not run')
					: same;
			return go('suspend', {
				todisk: args.to_disk ? 1 : 0,
				statestorage: args.to_disk ? args.storage : undefined,
			});
		default:
			if (running) return same;
			return status === 'stopped'
				? tools.stop(
						'this virtual machine is stopped, not paused. guests.start starts it',
					)
				: go('resume');
	}
}

/** Adds one part to a setting such as "enabled=1,type=virtio", or changes it. The other parts stay. */
function put(text: Raw, first: string, values: Record<string, Raw>) {
	const all = parts(text, first);
	for (const [name, value] of Object.entries(values)) {
		if (value === undefined) continue;
		if (value === null) all.delete(name);
		else
			all.set(
				name,
				typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
			);
	}
	return joined(all);
}

const SAME: Record<string, string> = {
	description: 'description',
	start_at_boot: 'onboot',
	protection: 'protection',
	cores: 'cores',
	memory_mb: 'memory',
	cpu_limit: 'cpulimit',
	cpu_weight: 'cpuunits',
};
const OF: Record<Kind, Record<string, string>> = {
	vm: {
		...SAME,
		name: 'name',
		sockets: 'sockets',
		min_memory_mb: 'balloon',
		os_type: 'ostype',
	},
	container: {
		...SAME,
		name: 'hostname',
		swap_mb: 'swap',
		search_domain: 'searchdomain',
	},
};
/** Settings that a mere number or word stands for, as the server sends them back. */
const plain = (value: Raw) =>
	typeof value === 'boolean' ? (value ? '1' : '0') : String(value ?? '');

/** The settings of a guest in the form of the server. null takes one away. */
function wanted(guest: Guest, args: Loose, config: Loose, tools: Tools) {
	const {
		vmid: _,
		tags,
		startup,
		cpu_type,
		guest_agent,
		boot_order,
		dns_servers,
		...rest
	} = args;
	const values: Loose = {};
	for (const [name, value] of Object.entries(rest)) {
		if (value === undefined) continue;
		const key = OF[guest.kind][name];
		if (!key)
			tools.stop(
				`${name} is only for ${guest.kind === 'vm' ? 'containers' : 'virtual machines'}, and this is a ${guest.kind === 'vm' ? 'virtual machine' : 'container'}`,
			);
		values[key!] = value;
	}
	const only = (name: string, kind: Kind) =>
		guest.kind !== kind &&
		tools.stop(
			`${name} is only for ${kind === 'vm' ? 'virtual machines' : 'containers'}`,
		);
	if (tags !== undefined)
		values.tags = strings(tags).length ? strings(tags).join(';') : null;
	if (startup !== undefined) {
		const { order, wait_seconds, shutdown_seconds } = record(startup);
		values.startup =
			startup === null
				? null
				: joined(
						new Map(
							Object.entries(
								given({ order, up: wait_seconds, down: shutdown_seconds }),
							).map(([name, value]) => [name, String(value)]),
						),
					);
	}
	if (cpu_type !== undefined && !only('cpu_type', 'vm'))
		values.cpu = put(config.cpu, 'cputype', { cputype: cpu_type });
	if (guest_agent !== undefined && !only('guest_agent', 'vm'))
		values.agent = put(config.agent, 'enabled', { enabled: guest_agent });
	if (dns_servers !== undefined && !only('dns_servers', 'container'))
		values.nameserver = strings(dns_servers).length
			? strings(dns_servers).join(' ')
			: null;
	if (boot_order !== undefined && !only('boot_order', 'vm')) {
		const missing = strings(boot_order).find(
			(slot) => config[slot] === undefined,
		);
		if (missing)
			tools.stop(
				`there is no ${missing} in this virtual machine. guests.getConfig shows its disks and network cards`,
			);
		values.boot = `order=${strings(boot_order).join(';')}`;
	}
	return values;
}

/** Whether a configuration has these values. What waits for the next start counts too. */
const has = (config: Loose, values: Loose) =>
	Object.entries(values).every(([name, value]) => {
		const now = config[name];
		if (value === null) return now === undefined;
		if (name === 'tags')
			return words(now).sort().join() === words(value).sort().join();
		if (name === 'memory')
			return plain(now).replace(/^current=/, '') === plain(value);
		if (name === 'description')
			return plain(now).trimEnd() === plain(value).trimEnd();
		if (['cpu', 'agent', 'startup'].includes(name)) {
			const first =
				{ cpu: 'cputype', agent: 'enabled', startup: 'order' }[name] ?? '';
			const [one, other] = [parts(now, first), parts(value, first)];
			return (
				one.size === other.size &&
				[...other].every(([key, text]) => one.get(key) === text)
			);
		}
		return (
			plain(now) === plain(value) || (now === undefined && value === false)
		);
	});

/** Whether two configurations are the same. The server notes its last change in both of these. */
const same = (one: Loose, other: Loose) =>
	[...new Set([...Object.keys(one), ...Object.keys(other)])].every(
		(name) =>
			name === 'digest' ||
			name === 'meta' ||
			JSON.stringify(one[name]) === JSON.stringify(other[name]),
	);

const SECRET = 'cipassword';
/** What waits for the next start for one setting. */
const queued = (waits: Loose[], name: string) => {
	const one = waits.find(({ key }) => key === name);
	return JSON.stringify(one && [one.pending, Number(one.delete) || 0]);
};
/** The request that puts back what waited before. A removal by force deletes the disk itself, so nobody but the person who wanted it asks for that again. */
function undo(names: string[], waited: Loose[]): Loose | undefined {
	const before = (name: string) => waited.find(({ key }) => key === name);
	const fresh = names.filter(
		(name) => !before(name) || Number(before(name)!.delete) > 1,
	);
	const gone = names.filter((name) => Number(before(name)?.delete) === 1);
	const old = names.filter(
		(name) => before(name)?.pending !== undefined && name !== SECRET,
	);
	return fresh.length + gone.length + old.length
		? {
				...Object.fromEntries(old.map((name) => [name, before(name)!.pending])),
				revert: fresh.join(',') || undefined,
				delete: gone.join(',') || undefined,
			}
		: undefined;
}

/** Sends settings of a guest. A virtual machine takes them in a task, a container within the request. */
export async function configure(
	guest: Guest,
	config: Loose,
	values: Loose,
	tools: Tools,
	isSo = (now: Loose) => has(now, values),
) {
	if (isSo(config))
		return { config, changed: false, pending: await tools.pending(guest) };
	const gone = Object.keys(values).filter((name) => values[name] === null);
	const body: Loose = {
		...Object.fromEntries(
			Object.entries(values)
				.filter(([, value]) => value !== null)
				.map(([name, value]) => [
					name,
					typeof value === 'boolean' ? (value ? 1 : 0) : value,
				]),
		),
		delete: gone.length ? gone.join(',') : undefined,
		digest: config.digest,
	};
	const look = () => tools.config(guest);
	const waited = await tools.pending(guest);
	const path = `${guest.path}/config`;
	// A setting that a running guest does not take stays behind for its next start, which could then fail.
	const failed = async (reason: string) => {
		if (OLD.test(reason)) return tools.kept(reason);
		const other = async () => {
			const waits = await tools.again(() => tools.pending(guest));
			return Object.keys(values)
				.filter((name) => queued(waits, name) !== queued(waited, name))
				.map((name) => ({
					name,
					waits: waits.some(({ key }) => key === name),
				}));
		};
		const now = await tools.again(look);
		// What somebody else has put there in the meantime is not touched.
		const back = undo(
			(await other())
				.map(({ name }) => name)
				.filter(
					(name) =>
						name === SECRET || isSo(now) || has(now, { [name]: values[name] }),
				),
			waited,
		);
		if (back) {
			const body = { ...back, digest: now.digest };
			// How this went can be seen afterwards.
			if (guest.kind === 'vm') {
				const task = await tools.run('POST', path, body).catch(() => undefined);
				if (task && !task.done)
					tools.unsure(
						`the server said no, and is still taking the change back. tasks.get shows how task ${task.task_id} ends`,
					);
			} else
				await tools
					.direct('PUT', path, body, async () => tools.unsure(reason))
					.catch(() => undefined);
		}
		const left = await other();
		const still = left.filter((one) => one.waits);
		if (still.length)
			tools.unsure(
				`${still.map(({ name }) => name).join(', ')} still waits for the next start of the guest, after the server said no: ${reason}`,
			);
		if (left.length)
			tools.unsure(
				`what waited for ${left.map(({ name }) => name).join(', ')} before does not wait any more, after the server said no: ${reason}`,
			);
		// The server never shows a password, so nobody can see which one it has now.
		if (values[SECRET] !== undefined && config[SECRET] !== undefined)
			tools.unsure(
				`the password may be the new one already, after the server said no: ${reason}`,
			);
		return same(await tools.again(look), config)
			? tools.kept(reason)
			: tools.unsure(
					`a part of it was done before the server said no: ${reason}. guests.getConfig shows how it is now`,
				);
	};
	if (guest.kind === 'vm') {
		const task = await tools.run('POST', path, body, failed);
		if (!task.done)
			return tools.unsure(
				`it takes long. tasks.get shows how task ${task.task_id} ends, and guests.getConfig what waits for the next start then`,
			);
	} else await tools.direct('PUT', path, body, failed);
	const after = await tools.again(look);
	if (!isSo(after))
		return tools.unsure('the configuration shows other values than those sent');
	const pending = await tools.again(
		() => tools.pending(guest),
		'it could not be read whether the change waits for the next start',
	);
	return { config: after, changed: true, pending };
}

const FREE: Record<string, number> = {
	scsi: 30,
	virtio: 15,
	sata: 5,
	ide: 3,
	mp: 255,
	net: 31,
	unused: 255,
};
/** The first place of this kind that nothing is in. */
const open = (config: Loose, bus: string) =>
	Array.from(
		{ length: (FREE[bus] ?? 0) + 1 },
		(_, place) => `${bus}${place}`,
	).find((slot) => config[slot] === undefined);

/** A place for a drive. Some kinds of machine only have ide0 and ide2. */
export const spare = (config: Loose) =>
	['ide2', 'ide0'].find((slot) => config[slot] === undefined) ??
	open(config, 'sata');

/** One disk of a guest, by its place. */
function find(guest: Guest, config: Loose, slot: Raw, tools: Tools) {
	const name = String(slot);
	if (config[name] === undefined)
		tools.stop(
			`this guest has nothing at ${name}. guests.getConfig shows its disks`,
		);
	return disk(guest.kind, name, config[name]);
}

const where = (pending: Loose[], slot: string) =>
	pending.some(({ key }) => key === slot);

async function storage(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid);
	const config = await tools.config(guest);
	const { kind } = guest;
	const slot = String(args.slot);
	const answer = (more: Loose) => ({ ...about(guest), ...more });
	if (id === 'guests.addDisk' || id === 'guests.attachDisk') {
		const old =
			id === 'guests.attachDisk'
				? find(guest, config, args.unused_slot, tools)
				: undefined;
		if (old && old.use !== 'unused')
			tools.stop(`${args.unused_slot} is in use already`);
		const bus = kind === 'container' ? 'mp' : String(args.bus ?? 'scsi');
		if (kind === 'container' && args.bus !== undefined)
			tools.stop('bus is for virtual machines only');
		if ((kind === 'container') !== (args.mount_path !== undefined))
			tools.stop(
				kind === 'container'
					? 'a container needs mount_path, the folder where the disk shows up'
					: 'mount_path is for containers only. A virtual machine sees a new disk, which its own system has to format',
			);
		const free =
			open(config, bus) ?? tools.stop(`all places for ${bus} are taken`);
		if (
			kind === 'container' &&
			disks(kind, config).some((one) => one.mount_path === args.mount_path)
		)
			tools.stop('something is mounted at this path already');
		if (!old)
			await tools.storage(
				args.storage,
				guest.node,
				kind === 'vm' ? 'images' : 'rootdir',
			);
		const kept = args.in_backups === false ? 0 : 1;
		const value = joined(
			new Map<string, string>(
				Object.entries({
					file: old ? String(old.volume) : `${args.storage}:${args.size_gb}`,
					...(kind === 'container' ? { mp: String(args.mount_path) } : {}),
					backup: String(kept),
				}),
			),
			'file',
		);
		const before = new Set(disks(kind, config).map(({ volume }) => volume));
		const isSo = (now: Loose) => {
			const { volume, use } = disk(kind, free, now[free]);
			return (
				use === 'disk' &&
				(old
					? volume === old.volume
					: Boolean(volume) && !before.has(volume as string))
			);
		};
		const done = await configure(guest, config, { [free]: value }, tools, isSo);
		return answer({
			...disk(kind, free, done.config[free]),
			changed: true,
			waits_for_restart: where(done.pending, free),
		});
	}
	const now = find(guest, config, slot, tools);
	if (id === 'guests.resizeDisk') {
		if (!['disk', 'unused'].includes(String(now.use)) || now.use === 'unused')
			tools.stop(`${slot} is not a disk that can grow`);
		const [want, have] = [Number(args.size_gb) * 1024 ** 3, bytes(now.size)];
		if (have === undefined)
			tools.stop(
				'the server does not say how large this disk is, so it cannot be told whether it would grow',
			);
		if (want === have) return answer({ ...now, changed: false });
		if (want < have!)
			tools.stop(`the disk has ${now.size} already, and it can only grow`);
		const task = await tools.run('PUT', `${guest.path}/resize`, {
			disk: slot,
			size: `${args.size_gb}G`,
			digest: config.digest,
		});
		if (!task.done) return answer({ ...now, changed: true, ...TASK(task) });
		const after = disk(
			kind,
			slot,
			(await tools.again(() => tools.config(guest)))[slot],
		);
		return bytes(after.size) === want
			? answer({ ...after, changed: true, ...TASK(task) })
			: tools.unsure('the disk still shows its old size');
	}
	if (id === 'guests.moveDisk') {
		if (!['disk', 'firmware'].includes(String(now.use)))
			tools.stop(`${slot} is not a disk that can be moved`);
		if (now.storage === args.storage) return answer({ ...now, changed: false });
		await tools.storage(
			args.storage,
			guest.node,
			kind === 'vm' ? 'images' : 'rootdir',
		);
		if (kind === 'container' && (await tools.state(guest)).status === 'running')
			tools.stop(
				'the container runs. Its disks can only be moved while it is off',
			);
		const task = await tools.run(
			'POST',
			`${guest.path}/${kind === 'vm' ? 'move_disk' : 'move_volume'}`,
			{
				[kind === 'vm' ? 'disk' : 'volume']: slot,
				storage: args.storage,
				delete: args.delete_original ? 1 : 0,
				digest: config.digest,
			},
		);
		if (!task.done) return answer({ ...now, changed: true, ...TASK(task) });
		const after = await tools.again(() => tools.config(guest));
		const moved = disk(kind, slot, after[slot]);
		return moved.storage === args.storage
			? answer({
					...moved,
					changed: true,
					original_slot: disks(kind, after).find(
						(one) => one.use === 'unused' && one.volume === now.volume,
					)?.slot,
					...TASK(task),
				})
			: tools.unsure('the disk is still in its old storage');
	}
	if (id === 'guests.deleteUnusedDisk') {
		if (now.use !== 'unused')
			tools.stop(
				`${slot} is in use. guests.detachDisk takes a disk out of the guest first`,
			);
		if (now.volume !== args.volume)
			tools.stop(
				`${slot} is another volume than the one given. guests.getConfig shows it`,
			);
		const done = await configure(guest, config, { [slot]: null }, tools);
		return answer({ slot, volume: now.volume, changed: done.changed });
	}
	// Taking a disk out.
	if (slot === 'rootfs') tools.stop('a container cannot be without its rootfs');
	if (now.use !== 'disk')
		tools.stop(
			now.use === 'unused'
				? 'this disk is out of the guest already'
				: `${slot} is no disk. vms.setCdrom looks after drives for CDs`,
		);
	const done = await configure(guest, config, { [slot]: null }, tools);
	const waits = where(done.pending, slot);
	const unused = disks(kind, done.config).find(
		(one) => one.use === 'unused' && one.volume === now.volume,
	)?.slot;
	return answer({
		slot,
		volume: now.volume,
		changed: true,
		unused_slot: unused,
		waits_for_restart: waits,
	});
}

async function cards(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid);
	const config = await tools.config(guest);
	const slot =
		args.slot === undefined
			? (open(config, 'net') ??
				tools.stop('all places for network cards are taken'))
			: String(args.slot);
	const { kind } = guest;
	const answer = (done: {
		config: Loose;
		changed: boolean;
		pending: Loose[];
	}) => ({
		...about(guest),
		...(done.config[slot] === undefined
			? { slot }
			: network(kind, slot, done.config[slot])),
		changed: done.changed,
		waits_for_restart: where(done.pending, slot),
	});
	if (id === 'guests.removeNetwork') {
		if (config[slot] === undefined)
			tools.stop(
				`this guest has no network card at ${slot}. guests.getConfig shows them`,
			);
		return answer(await configure(guest, config, { [slot]: null }, tools));
	}
	const fresh = config[slot] === undefined;
	const {
		bridge,
		vlan,
		firewall,
		connected,
		model,
		mac,
		name,
		ipv4,
		gateway4,
		ipv6,
		gateway6,
	} = args;
	if (fresh && bridge === undefined)
		tools.stop(
			'a new network card needs bridge. nodes.listNetworks shows the bridges',
		);
	for (const [field, value] of Object.entries({
		name,
		ipv4,
		gateway4,
		ipv6,
		gateway6,
	}))
		if (value !== undefined && kind === 'vm')
			tools.stop(
				`${field} is for containers only. vms.setCloudInit sets the address of a virtual machine that has cloud-init`,
			);
	if (model !== undefined && kind === 'container')
		tools.stop('model is for virtual machines only');
	await tools.bridge(bridge, guest.node);
	const all = kind === 'vm' ? card(config[slot]) : parts(config[slot], 'name');
	const set = (field: string, value: Raw) => {
		if (value === undefined) return;
		if (value === null) all.delete(field);
		else
			all.set(
				field,
				typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
			);
	};
	if (fresh) {
		if (kind === 'vm') set('model', model ?? 'virtio');
		else set('name', name ?? `eth${slot.slice(3)}`);
	} else {
		set('model', model);
		set('name', name);
	}
	set(
		kind === 'vm' ? 'macaddr' : 'hwaddr',
		typeof mac === 'string' ? mac.toUpperCase() : mac,
	);
	set('bridge', bridge);
	set('tag', vlan);
	set('firewall', firewall ?? (fresh ? true : undefined));
	set(
		'link_down',
		connected === undefined ? undefined : connected ? null : true,
	);
	set('ip', ipv4);
	set('gw', gateway4);
	set('ip6', ipv6);
	set('gw6', gateway6);
	const isSo = (now: Loose) => {
		if (now[slot] === undefined) return false;
		const has = kind === 'vm' ? card(now[slot]) : parts(now[slot], 'name');
		return (
			[...all].every(
				([field, value]) =>
					String(has.get(field)).toLowerCase() === value.toLowerCase(),
			) &&
			[...has.keys()].every(
				(field) =>
					all.has(field) || ['macaddr', 'hwaddr', 'type'].includes(field),
			)
		);
	};
	return answer(
		await configure(guest, config, { [slot]: joined(all) }, tools, isSo),
	);
}

async function snapshots(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid);
	const look = async () => tools.rows(`${guest.path}/snapshot`);
	const all = await look();
	const real = all.filter(({ name }) => name !== 'current');
	const at = all.find(({ name }) => name === 'current')?.parent;
	if (id === 'guests.listSnapshots')
		return {
			...about(guest),
			snapshots: real.map((one) => ({
				snapshot: one.name,
				description:
					typeof one.description === 'string'
						? one.description.trimEnd()
						: undefined,
				created_at: time(one.snaptime),
				after: one.parent,
				with_memory: guest.kind === 'vm' ? yes(one.vmstate) : undefined,
				latest: one.name === at,
			})),
		};
	const { snapshot } = args;
	const there = real.some(({ name }) => name === snapshot);
	const path = `${guest.path}/snapshot/${snapshot}`;
	if (id === 'guests.createSnapshot') {
		if (there) tools.stop('there is a snapshot of this name already');
		if (args.with_memory && guest.kind === 'container')
			tools.stop('with_memory is for virtual machines only');
		if (
			args.with_memory &&
			!['running', 'paused'].includes((await tools.state(guest)).status)
		)
			tools.stop(
				'this virtual machine does not run, so it has no memory to keep. Leave with_memory out',
			);
		const task = await tools.run('POST', `${guest.path}/snapshot`, {
			snapname: snapshot,
			description: args.description,
			vmstate: args.with_memory ? 1 : undefined,
		});
		if (
			task.done &&
			!(await tools.again(look)).some(({ name }) => name === snapshot)
		)
			return tools.unsure('the snapshot is not there');
		return { ...about(guest), snapshot, changed: true, ...TASK(task) };
	}
	if (!there)
		tools.stop(
			'there is no snapshot of this name. guests.listSnapshots shows them',
			404,
		);
	named(args.vmid, await tools.config(guest), args.name, tools);
	if (id === 'guests.deleteSnapshot') {
		const task = await tools.run('DELETE', path);
		if (
			task.done &&
			(await tools.again(look)).some(({ name }) => name === snapshot)
		)
			return tools.unsure('the snapshot is still there');
		return { ...about(guest), snapshot, changed: true, ...TASK(task) };
	}
	const task = await tools.run('POST', `${path}/rollback`, {
		start: args.start ? 1 : 0,
	});
	return { snapshot, ...(await ended(guest, task, tools)) };
}

const RULE: Record<string, string> = {
	enabled: 'enable',
	direction: 'type',
	action: 'action',
	macro: 'macro',
	network: 'iface',
	source: 'source',
	destination: 'dest',
	protocol: 'proto',
	source_port: 'sport',
	destination_port: 'dport',
	icmp_type: 'icmp-type',
	log: 'log',
	comment: 'comment',
};
const OPTION: Record<string, string> = {
	enabled: 'enable',
	policy_in: 'policy_in',
	policy_out: 'policy_out',
	mac_filter: 'macfilter',
	ip_filter: 'ipfilter',
	dhcp: 'dhcp',
	log_level_in: 'log_level_in',
	log_level_out: 'log_level_out',
};
const sent = (names: Record<string, string>, args: Loose) =>
	Object.fromEntries(
		Object.entries(names)
			.filter(([name]) => args[name] !== undefined)
			.map(([name, key]) => [
				key,
				typeof args[name] === 'boolean' ? (args[name] ? 1 : 0) : args[name],
			]),
	) as Loose;

async function firewall(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid);
	const path = `${guest.path}/firewall`;
	const look = () => tools.rows(`${path}/rules`);
	const options = () => tools.one(`${path}/options`);
	const answer = async (rules: Loose[]) => {
		const now = await tools.again(options);
		const cluster = await tools
			.maybe(() => tools.one('/cluster/firewall/options'))
			.catch(() => undefined);
		const config = await tools
			.maybe(() => tools.config(guest))
			.catch(() => undefined);
		return {
			...about(guest),
			enabled: yes(now.enable),
			cluster_enabled: cluster && yes(cluster.enable),
			networks_without_firewall:
				config &&
				networks(guest.kind, config)
					.filter((one) => !one.firewall)
					.map((one) => one.slot),
			policy_in: now.policy_in ?? 'DROP',
			policy_out: now.policy_out ?? 'ACCEPT',
			mac_filter: now.macfilter === undefined || yes(now.macfilter),
			ip_filter: yes(now.ipfilter),
			dhcp: yes(now.dhcp),
			log_level_in: now.log_level_in,
			log_level_out: now.log_level_out,
			digest: rules[0]?.digest,
			rules: rules.map(rule),
		};
	};
	if (id === 'guests.getFirewall') return answer(await look());
	if (id === 'guests.setFirewall') {
		const values = sent(OPTION, args);
		const before = await options();
		if (
			args.enabled === true &&
			!yes(before.enable) &&
			before.policy_in === undefined &&
			args.policy_in === undefined
		)
			tools.stop(
				'say what happens to traffic that fits no rule with policy_in. Without it, all that comes in is dropped',
			);
		const done = await tools.settle(
			options,
			(now) =>
				Object.entries(values).every(
					([name, value]) => plain(now[name]) === plain(value),
				),
			(now) => ({
				method: 'PUT',
				path: `${path}/options`,
				body: { ...values, digest: now.digest },
			}),
		);
		return {
			...(await answer(await tools.again(look))),
			changed: done.changed,
		};
	}
	const rules = await look();
	const same = (one: Loose, other: Loose) =>
		Object.values(RULE).every((key) => plain(one[key]) === plain(other[key]));
	if (id === 'guests.addFirewallRule') {
		const body = sent(RULE, args);
		if (
			![args.source, args.destination, args.protocol, args.macro].some(
				(value) => value !== undefined,
			) &&
			args.direction !== 'group'
		)
			tools.stop(
				'this rule would hold for all traffic. Give at least one of source, destination, protocol and macro, or set the policy with guests.setFirewall',
			);
		// The same rule can stand there more than once, so what counts is one more of them.
		const like = (all: Loose[]) =>
			all.filter((one) =>
				Object.entries(body).every(
					([key, value]) => plain(one[key]) === plain(value),
				),
			).length;
		return {
			...(await answer(
				await tools.make(look, rules, (now) => like(now) > like(rules), {
					method: 'POST',
					path: `${path}/rules`,
					body,
				}),
			)),
			changed: true,
		};
	}
	const { digest } = args;
	const position = Number(args.position);
	const place = args.move_to === undefined ? undefined : Number(args.move_to);
	if (rules.length && rules[0]!.digest !== digest)
		tools.stop(
			'the rules have changed since then, so the positions may be others. Read them again with guests.getFirewall',
		);
	const old = rules.find((one) => Number(one.pos) === position);
	if (!old)
		return tools.stop(
			'there is no rule at this position. guests.getFirewall shows them',
		);
	if (id === 'guests.deleteFirewallRule') {
		const like = (all: Loose[]) => all.filter((one) => same(one, old)).length;
		return {
			...(await answer(
				await tools.make(look, rules, (now) => like(now) < like(rules), {
					method: 'DELETE',
					path: `${path}/rules/${position}`,
					body: { digest },
				}),
			)),
			changed: true,
		};
	}
	const values = sent(RULE, args);
	const gone = Object.keys(values).filter((name) => values[name] === null);
	const next: Loose = {
		...old,
		...Object.fromEntries(
			Object.entries(values).map(([name, value]) => [
				name,
				value === null ? undefined : value,
			]),
		),
	};
	if (
		![next.source, next.dest, next.proto, next.macro].some(
			(value) => value !== undefined,
		) &&
		next.type !== 'group'
	)
		tools.stop(
			'this rule would then hold for all traffic. Leave at least one of source, destination, protocol and macro',
		);
	if (place !== undefined && place >= rules.length)
		tools.stop(
			`there are only ${rules.length} rules, so the last position is ${rules.length - 1}`,
		);
	let now = rules;
	let changed = false;
	if (Object.keys(values).length) {
		const body = {
			...Object.fromEntries(
				Object.entries(values).filter(([, value]) => value !== null),
			),
			delete: gone.length ? gone.join(',') : undefined,
			digest,
		};
		({ now, changed } = await tools.settle(
			look,
			(all) => same(all[position] ?? {}, next),
			() => ({ method: 'PUT', path: `${path}/rules/${position}`, body }),
		));
	}
	if (place !== undefined && place !== position) {
		// The server puts it in front of the rule that is at the new place now. The digest is of the rules that were just seen.
		const body = {
			moveto: place > position ? place + 1 : place,
			digest: now[0]?.digest,
		};
		now = await tools
			.make(look, now, (all) => same(all[place] ?? {}, next), {
				method: 'PUT',
				path: `${path}/rules/${position}`,
				body,
			})
			.catch((error) => {
				if (changed)
					tools.unsure(
						'the rule has its new values and may still be at its old place',
					);
				throw error;
			});
		changed = true;
	}
	return { ...(await answer(now)), changed };
}

const POINTS: Record<string, [string, (value: Raw) => Raw]> = {
	cpu: ['cpu_percent', percent],
	mem: ['memory_used_bytes', whole],
	memused: ['memory_used_bytes', whole],
	maxmem: ['memory_total_bytes', whole],
	memtotal: ['memory_total_bytes', whole],
	disk: ['disk_used_bytes', whole],
	rootused: ['disk_used_bytes', whole],
	maxdisk: ['disk_total_bytes', whole],
	roottotal: ['disk_total_bytes', whole],
	diskread: ['disk_read_bytes_per_second', whole],
	diskwrite: ['disk_write_bytes_per_second', whole],
	netin: ['network_in_bytes_per_second', whole],
	netout: ['network_out_bytes_per_second', whole],
	iowait: ['io_wait_percent', percent],
	loadavg: ['load', (value) => Math.round(Number(value) * 100) / 100],
	swapused: ['swap_used_bytes', whole],
	swaptotal: ['swap_total_bytes', whole],
};
/** Values over time. Points at which nothing was measured are left out. */
export const metrics = (rows: Loose[], highest: Raw) =>
	thin(
		rows.filter((one) => Object.keys(one).length > 1),
		highest === true,
	).map((one) => ({
		at: time(one.time),
		...Object.fromEntries(
			Object.entries(one)
				.filter(([name, value]) => POINTS[name] && value !== undefined)
				.map(([name, value]) => [POINTS[name]![0], POINTS[name]![1](value)]),
		),
	}));

/** Addresses, as a container or the agent in a virtual machine tells them. */
const interfaces = (rows: Loose[]) =>
	rows.map((one) => ({
		name: one.name,
		mac: one['hardware-address'] ?? one.hwaddr,
		addresses: list(one['ip-addresses']).map((ip) => ({
			address: ip['ip-address'],
			prefix: whole(ip.prefix),
			family:
				ip['ip-address-type'] === 'ipv6' || ip['ip-address-type'] === 'inet6'
					? 'ipv6'
					: 'ipv4',
		})),
	}));

async function move(args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid);
	const { target_node, target_storage, while_running } = args;
	if (guest.node === target_node)
		return { ...about(guest), changed: false, done: true };
	await tools.node(target_node);
	const { status } = await tools.state(guest);
	const runs = status !== 'stopped' && status !== 'hibernated';
	if (runs && !while_running)
		tools.stop(
			guest.kind === 'vm'
				? 'this virtual machine runs. while_running moves it without a stop'
				: 'this container runs. while_running shuts it down, moves it and starts it again',
		);
	const { local_disks, not_allowed_nodes } = await tools.one(
		`${guest.path}/migrate`,
		{ target: guest.kind === 'vm' ? target_node : undefined },
	);
	const why = record(record(not_allowed_nodes)[String(target_node)]);
	const missing = strings(why.unavailable_storages);
	if (missing.length && target_storage === undefined)
		tools.stop(
			`the other node has no storage ${missing.join(', ')}. Choose one there with target_storage`,
		);
	const body: Loose =
		guest.kind === 'vm'
			? {
					target: target_node,
					online: runs ? 1 : 0,
					targetstorage: target_storage,
					'with-local-disks': list(local_disks).length ? 1 : undefined,
				}
			: {
					target: target_node,
					restart: runs ? 1 : undefined,
					'target-storage': target_storage,
				};
	const task = await tools.run('POST', `${guest.path}/migrate`, body);
	if (!task.done) return { ...about(guest), changed: true, ...TASK(task) };
	const now = await tools.again(
		() => tools.guest(args.vmid),
		'the guest could not be found again',
	);
	return now.node === target_node || guest.ha
		? ended(now, task, tools)
		: tools.unsure('the guest is still at its old node');
}

export async function guests(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	switch (id) {
		case 'guests.list': {
			const found = (await tools.guests())
				.map(shown)
				.filter(
					(one) =>
						holds(args.contains, one.name, one.vmid) &&
						(['kind', 'status', 'node', 'pool', 'template'] as const).every(
							(name) => args[name] === undefined || one[name] === args[name],
						) &&
						(args.tag === undefined ||
							strings(one.tags).includes(String(args.tag))),
				);
			return part(
				'guests',
				found.sort((one, other) => Number(one.vmid) - Number(other.vmid)),
				args,
			);
		}
		case 'guests.get': {
			const guest = await tools.guest(args.vmid);
			const now = await tools.one(`${guest.path}/status/current`);
			const { status } = await tools.state(guest);
			const { ha, agent, diskread, diskwrite, netin, netout, swap, maxswap } =
				now;
			return {
				...shown({
					...now,
					vmid: guest.vmid,
					type: guest.kind === 'vm' ? 'qemu' : 'lxc',
					node: guest.node,
					maxcpu: now.cpus,
					template: now.template,
					hastate: record(ha).state,
				}),
				status,
				agent_enabled: guest.kind === 'vm' ? yes(agent) : undefined,
				swap_used_bytes: guest.kind === 'container' ? swap : undefined,
				swap_total_bytes: guest.kind === 'container' ? maxswap : undefined,
				disk_read_bytes: diskread,
				disk_written_bytes: diskwrite,
				network_in_bytes: netin,
				network_out_bytes: netout,
			};
		}
		case 'guests.getConfig': {
			const guest = await tools.guest(args.vmid);
			const [config, pending] = [
				await tools.config(guest),
				await tools.pending(guest),
			];
			return {
				...about(guest),
				...settings(guest.kind, config),
				pending: waiting(pending),
			};
		}
		case 'guests.getMetrics': {
			const guest = await tools.guest(args.vmid);
			return {
				...about(guest),
				points: metrics(
					await tools.rows(`${guest.path}/rrddata`, {
						timeframe: args.period,
						cf: args.highest ? 'MAX' : 'AVERAGE',
					}),
					args.highest,
				),
			};
		}
		case 'guests.getAddresses': {
			const guest = await tools.guest(args.vmid);
			if (guest.kind === 'container') {
				if ((await tools.state(guest)).status !== 'running')
					tools.stop('this container does not run, so it has no addresses now');
				return {
					...about(guest),
					interfaces: interfaces(await tools.rows(`${guest.path}/interfaces`)),
				};
			}
			const { result } = await tools.one(
				`${guest.path}/agent/network-get-interfaces`,
			);
			return { ...about(guest), interfaces: interfaces(list(result)) };
		}
		case 'guests.start':
		case 'guests.shutdown':
		case 'guests.stop':
		case 'guests.reboot':
		case 'vms.reset':
		case 'vms.suspend':
		case 'vms.resume':
			return power(id, args, tools);
		case 'guests.migrate':
			return move(args, tools);
		case 'guests.clone': {
			const guest = await tools.guest(args.vmid);
			const {
				snapshot,
				full_copy,
				storage: to,
				target_node,
				pool,
				description,
				name,
			} = args;
			const { template } = await tools.config(guest);
			if (full_copy === false && !yes(template))
				tools.stop(
					'only a template can have small copies. Leave full_copy out',
				);
			if (to !== undefined && yes(template) && !full_copy)
				tools.stop('storage is for a full copy only. Set full_copy');
			const newid = await tools.free(args.new_vmid);
			const task = await tools.run('POST', `${guest.path}/clone`, {
				newid,
				[guest.kind === 'vm' ? 'name' : 'hostname']: name,
				snapname: snapshot,
				full: full_copy === undefined ? undefined : full_copy ? 1 : 0,
				storage: to,
				target: target_node,
				pool,
				description,
			});
			if (task.done)
				await tools.again(
					() => tools.guest(newid),
					'the new guest is not in the list',
				);
			return {
				vmid: newid,
				name,
				kind: guest.kind,
				node: target_node ?? guest.node,
				copy_of: guest.vmid,
				changed: true,
				...TASK(task),
			};
		}
		case 'guests.convertToTemplate': {
			const guest = await tools.guest(args.vmid);
			const config = await tools.config(guest);
			named(args.vmid, config, args.name, tools);
			if (yes(config.template))
				return { ...about(guest), changed: false, done: true };
			if ((await tools.state(guest)).status !== 'stopped')
				tools.stop('this guest is not off. guests.shutdown stops it');
			const task = await (guest.kind === 'vm'
				? tools.run('POST', `${guest.path}/template`)
				: tools.hidden(guest, `${guest.path}/template`, 'vztemplate'));
			if (
				task.done &&
				!yes((await tools.again(() => tools.config(guest))).template)
			)
				return tools.unsure('it is still no template');
			return { ...about(guest), changed: true, ...TASK(task) };
		}
		case 'guests.delete': {
			const guest = await tools.guest(args.vmid);
			const config = await tools.config(guest);
			named(args.vmid, config, args.name, tools);
			if (
				!['stopped', 'hibernated'].includes((await tools.state(guest)).status)
			)
				tools.stop('this guest is not off. guests.shutdown stops it');
			if (yes(config.protection))
				tools.stop(
					'this guest is protected against deleting. guests.updateSettings takes protection away',
				);
			const task = await tools.run('DELETE', guest.path, {
				purge: args.remove_from_jobs ? 1 : 0,
				'destroy-unreferenced-disks': 0,
			});
			if (
				task.done &&
				(await tools.again(() => tools.guests())).some(
					(one) => Number(one.vmid) === guest.vmid,
				)
			)
				return tools.unsure('the guest is still there');
			return { ...about(guest), changed: true, ...TASK(task) };
		}
		case 'guests.updateSettings': {
			const guest = await tools.guest(args.vmid);
			const config = await tools.config(guest);
			const done = await configure(
				guest,
				config,
				wanted(guest, args, config, tools),
				tools,
			);
			return {
				...about(guest),
				...settings(guest.kind, done.config),
				pending: waiting(done.pending),
				changed: done.changed,
			};
		}
		case 'guests.setNetwork':
		case 'guests.removeNetwork':
			return cards(id, args, tools);
		case 'guests.listSnapshots':
		case 'guests.createSnapshot':
		case 'guests.deleteSnapshot':
		case 'guests.rollbackSnapshot':
			return snapshots(id, args, tools);
		case 'guests.getFirewall':
		case 'guests.setFirewall':
		case 'guests.addFirewallRule':
		case 'guests.updateFirewallRule':
		case 'guests.deleteFirewallRule':
			return firewall(id, args, tools);
		default:
			return storage(id, args, tools);
	}
}
