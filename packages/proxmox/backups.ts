import type { Loose } from './shapes';
import {
	backupOf,
	given,
	job,
	keeping,
	line,
	part,
	record,
	settings,
	strings,
	volume,
	yes,
} from './shapes';
import type { Id, Tools } from './tools';
import { called, place, TASK } from './tools';
import type { Raw } from './transport';

/** The storage that a file is in stands in front of its name. */
const storageOf = (file: Raw) => String(file).split(':')[0];

/** A file of a storage, and where it can be reached. */
export async function file(args: Loose, tools: Tools) {
	const { storage, node, shared, nodes } = await tools.storage(
		storageOf(args.file_id),
		args.node,
	);
	const at = `/nodes/${place(node)}/storage/${place(storage)}/content`;
	return {
		storage,
		node,
		several: shared && nodes.length > 1,
		at,
		path: `${at}/${place(args.file_id)}`,
	};
}

/** Whether a storage has a file. */
export const there = async (
	at: string,
	name: Raw,
	tools: Tools,
	query: Loose = {},
) => (await tools.rows(at, query)).find(({ volid }) => volid === name);

const backup = (one: Loose, storage: Raw, node: Raw): Loose => {
	const { kind: _, format: __, ...rest } = volume(one, storage, node);
	return {
		...rest,
		kind: backupOf(one.volid)?.kind,
		encrypted: one.encrypted ? true : undefined,
		verified: record(one.verification).state,
	};
};

/** The backups in all storages that take them, the newest first. */
async function all(args: Loose, tools: Tools): Promise<Raw> {
	const places = (await tools.backupPlaces()).filter(
		(one) =>
			(args.storage === undefined || one.storage === args.storage) &&
			(args.node === undefined || one.node === args.node),
	);
	if (args.storage !== undefined && !places.length)
		tools.stop(
			'there is no storage of this name for backups that this token may see. storages.list shows them',
		);
	const {
		found: rows,
		unread,
		problem,
	} = await tools.backups(places, args.vmid);
	if (places.length === 1 && unread.length) throw problem;
	const found = rows.map(({ one, storage, node }) =>
		backup(one, storage, node),
	);
	return {
		...part(
			'backups',
			found.sort((one, other) =>
				String(other.created_at ?? '').localeCompare(
					String(one.created_at ?? ''),
				),
			),
			args,
		),
		unread_storages: unread,
	};
}

/** The configuration that a backup holds is a text, with one setting on each line. */
export function read(text: string): Loose {
	const config: Loose = {};
	const about: string[] = [];
	for (const one of text.split('\n')) {
		// What comes after the first name in brackets belongs to a snapshot.
		if (/^\[/.test(one)) break;
		const [, comment] = /^#(.*)$/.exec(one) ?? [];
		if (comment !== undefined) {
			if (!/^(?:qmdump#|vzdump#)/.test(comment)) about.push(comment);
			continue;
		}
		const [, name, value] = /^([\w.-]+):\s?(.*)$/.exec(one) ?? [];
		if (name) config[name] = value;
	}
	if (about.length)
		config.description = about
			.map((one) => {
				try {
					return decodeURIComponent(one);
				} catch {
					return one;
				}
			})
			.join('\n');
	return config;
}

/** In a note the server fills in {{node}} and the like, and takes \ for the start of a sign. */
const literal = (text: Raw) =>
	text === undefined
		? undefined
		: String(text).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n');

async function make(args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid);
	const { storage } = await tools.storage(args.storage, guest.node, 'backup');
	if (/\{\{/.test(String(args.notes ?? '')))
		tools.stop(
			'the notes cannot have {{ in them, because the server would fill something in there',
		);
	const at = `/nodes/${place(guest.node)}/storage/${place(storage)}/content`;
	const look = () => tools.rows(at, { content: 'backup', vmid: guest.vmid });
	const before = new Set((await look()).map(({ volid }) => volid));
	const task = await tools.run('POST', `/nodes/${place(guest.node)}/vzdump`, {
		vmid: guest.vmid,
		storage,
		mode: args.mode ?? 'snapshot',
		compress: args.compression === 'none' ? '0' : (args.compression ?? 'zstd'),
		// Without this the server would delete older backups, if the storage says so.
		remove: 0,
		protected: args.protected ? 1 : undefined,
		'notes-template': literal(args.notes),
	});
	const answer = {
		vmid: guest.vmid,
		name: guest.name,
		storage,
		changed: true,
		...TASK(task),
	};
	if (!task.done) return answer;
	const made = (await tools.again(look)).filter(
		({ volid }) => !before.has(volid),
	);
	return made.length
		? { ...answer, file_id: made.at(-1)!.volid, size_bytes: made.at(-1)!.size }
		: tools.unsure('the new backup is not in the storage');
}

const within = (node: string, volume: Raw, tools: Tools) =>
	tools.read(`/nodes/${place(node)}/vzdump/extractconfig`, { volume });

async function restore(args: Loose, tools: Tools): Promise<Raw> {
	const of =
		backupOf(args.file_id) ??
		tools.stop('this is not a backup. backups.list shows them');
	const { overwrite, storage } = args;
	if (overwrite && args.vmid === undefined)
		tools.stop('say with vmid which guest to overwrite');
	if (of.kind === 'container' && storage === undefined)
		tools.stop('a container needs storage, the place for its disks');
	const old = overwrite ? await tools.guest(args.vmid) : undefined;
	if (args.privileged && of.kind === 'vm')
		tools.stop('privileged is for containers only');
	if (old && args.node !== undefined && args.node !== old.node)
		tools.stop(`the guest to overwrite is on another node, ${old.node}`);
	const from = await file(
		{ file_id: args.file_id, node: old?.node ?? args.node },
		tools,
	);
	if (!old && args.node === undefined && from.several)
		tools.stop(
			'several nodes can reach this backup. Say with node where the new guest is to be',
		);
	if (!(await there(from.at, args.file_id, tools, { content: 'backup' })))
		tools.stop(
			'there is no such backup in this storage. backups.list shows them',
			404,
		);
	const text = await tools.maybe(() => within(from.node, args.file_id, tools));
	const saved = typeof text === 'string' ? read(text) : undefined;
	if (old) {
		if (old.kind !== of.kind)
			tools.stop(
				`the backup is of a ${of.kind === 'vm' ? 'virtual machine' : 'container'}, and ${args.vmid} is not one`,
			);
		if (args.guest_name === undefined)
			tools.stop(
				'guest_name has to be the present name of the guest that is overwritten. guests.list shows it',
			);
		const config = await tools.config(old);
		const { protection } = config;
		// An id can have belonged to another guest before, and the server does not always notice.
		if (!saved)
			return tools.stop(
				'the settings in this backup could not be read, so nobody knows whether it is of this guest. Restore it as a new guest with overwrite false',
			);
		const [was, is] = [
			called(saved, of.kind, of.vmid),
			called(config, old.kind, old.vmid),
		];
		if (was !== is)
			tools.stop(
				`this backup is of ${line(was).slice(0, 100)}, and ${old.vmid} is ${is} now. Restore it as a new guest with overwrite false. A guest that only has a new name can get its old one back first`,
			);
		if (!['stopped', 'hibernated'].includes((await tools.state(old)).status))
			tools.stop('the guest to overwrite is not off. guests.shutdown stops it');
		if (yes(protection))
			tools.stop(
				'the guest to overwrite is protected. guests.updateSettings takes protection away',
			);
	} else if (args.guest_name !== undefined)
		tools.stop('guest_name is only for a guest that is overwritten');
	if (of.kind === 'container') {
		if (!saved)
			return tools.stop(
				'the settings in this backup could not be read, so nobody knows whether the container is privileged',
			);
		const privileged = !yes(saved.unprivileged);
		if (privileged && !args.privileged)
			tools.stop(
				'this backup is of a privileged container: root in it is ROOT ON THE NODE TOO, if it breaks out. Give privileged true if that is meant',
			);
		if (!privileged && args.privileged)
			tools.stop(
				'this backup is not of a privileged container. Leave privileged out',
			);
	}
	const original = old
		? undefined
		: (await tools.guests()).find((one) => Number(one.vmid) === of.vmid);
	if (
		args.start &&
		original &&
		!['stopped', 'hibernated'].includes(
			(await tools.state(await tools.guest(of.vmid))).status,
		)
	)
		tools.stop(
			`${of.vmid}, the original, is not off. Both have the same addresses and names inside, so restore this one without start, and change those first`,
		);
	const { vmid, unread_storages } = old
		? { vmid: old.vmid, unread_storages: undefined }
		: await tools.free(args.vmid, of.kind, of.vmid);
	if (storage !== undefined)
		await tools.storage(
			storage,
			from.node,
			of.kind === 'vm' ? 'images' : 'rootdir',
		);
	// Two guests with the same hardware addresses would disturb each other.
	const unique = args.new_mac_addresses ?? original !== undefined;
	const body: Loose = {
		vmid,
		storage,
		force: old ? 1 : undefined,
		unique: unique ? 1 : 0,
		start: args.start ? 1 : 0,
	};
	// The server compares the backup with the guest before it deletes anything.
	const failed = async (reason: string) => {
		if (/belongs to another guest/.test(reason))
			tools.kept(
				`the backup is of another guest than the one that is ${vmid} now. Restore it as a new guest with overwrite false`,
			);
	};
	const task =
		of.kind === 'vm'
			? await tools.run(
					'POST',
					`/nodes/${place(from.node)}/qemu`,
					{ ...body, archive: args.file_id },
					failed,
				)
			: await tools.run(
					'POST',
					`/nodes/${place(from.node)}/lxc`,
					{ ...body, ostemplate: args.file_id, restore: 1 },
					failed,
				);
	const answer = {
		vmid,
		kind: of.kind,
		node: from.node,
		backup_of: of.vmid,
		start_at_boot: saved && yes(saved.onboot),
		changed: true,
		...TASK(task),
		unread_storages,
	};
	if (!task.done) return answer;
	const now = await tools.again(
		() => tools.guest(vmid),
		'the restored guest is not in the list',
	);
	// The list shows a new guest without its name for a while.
	return {
		...answer,
		name: saved ? called(saved, of.kind, vmid) : now.name || undefined,
		...(await tools.born(now, task.task_id, args.start)),
	};
}

export async function backups(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	if (id === 'backups.list') return all(args, tools);
	if (id === 'backups.create') return make(args, tools);
	if (id === 'backups.restore') return restore(args, tools);
	const of =
		backupOf(args.file_id) ??
		tools.stop('this is not a backup. backups.list shows them');
	const { storage, node, at, path } = await file(args, tools);
	if (id === 'backups.getConfig') {
		const text = await within(node, args.file_id, tools);
		if (typeof text !== 'string')
			tools.stop('the configuration in this backup could not be read');
		return {
			file_id: args.file_id,
			vmid: of.vmid,
			kind: of.kind,
			...settings(of.kind, read(String(text))),
		};
	}
	const one = await there(at, args.file_id, tools, { content: 'backup' });
	if (!one)
		return tools.stop(
			'there is no such backup in this storage. backups.list shows them',
			404,
		);
	if (id === 'backups.delete') {
		if (yes(one.protected))
			tools.stop(
				'this backup is protected. backups.update takes protection away',
			);
		const task = await tools.run('DELETE', path);
		if (
			task.done &&
			(await tools.again(() =>
				there(at, args.file_id, tools, { content: 'backup' }),
			))
		)
			return tools.unsure('the backup is still there');
		return {
			file_id: args.file_id,
			vmid: of.vmid,
			changed: true,
			...TASK(task),
		};
	}
	// The list has only the first line of the notes.
	const look = () => tools.one(path);
	const done = await tools.settle(
		look,
		(now) =>
			(args.notes === undefined ||
				String(now.notes ?? '').trimEnd() === String(args.notes).trimEnd()) &&
			(args.protected === undefined || yes(now.protected) === args.protected),
		() => ({
			method: 'PUT',
			path,
			body: {
				notes: args.notes,
				protected:
					args.protected === undefined ? undefined : args.protected ? 1 : 0,
			},
		}),
	);
	return {
		...backup(
			{ ...one, notes: done.now.notes, protected: done.now.protected },
			storage,
			node,
		),
		changed: done.changed,
	};
}

/** What a job is to look like, in the form of the server. */
function values(args: Loose): Loose {
	const {
		schedule,
		storage,
		mode,
		comment,
		node,
		enabled,
		keep,
		vmids,
		pool,
		all_guests,
		except_vmids,
	} = args;
	const except =
		except_vmids === undefined
			? undefined
			: strings(except_vmids).length
				? strings(except_vmids).join(',')
				: null;
	return given({
		schedule,
		storage,
		mode,
		comment,
		node,
		enabled: enabled === undefined ? undefined : enabled ? 1 : 0,
		'prune-backups': keep === undefined ? undefined : keeping(keep),
		vmid: vmids === undefined ? undefined : strings(vmids).join(','),
		pool,
		all: all_guests ? 1 : undefined,
		exclude: except,
	});
}
/** Whether a job is as wanted. The order of the guests does not count. */
const fits = (now: Loose, args: Loose) => {
	const have = job(now);
	const order = (value: Raw) => strings(value).sort().join();
	return (
		(
			[
				'schedule',
				'storage',
				'mode',
				'comment',
				'node',
				'enabled',
				'pool',
			] as const
		).every(
			(name) =>
				args[name] === undefined ||
				(have[name] ?? null) === (args[name] ?? null),
		) &&
		(args.keep === undefined || keeping(have.keep) === keeping(args.keep)) &&
		(args.vmids === undefined || order(have.vmids) === order(args.vmids)) &&
		(args.except_vmids === undefined ||
			order(have.except_vmids) === order(args.except_vmids)) &&
		(!args.all_guests || have.guests === 'all')
	);
};

/** Whether a job saves a guest. */
const covers =
	({ vmids, pool, except_vmids }: Loose) =>
	(one: Loose) =>
		strings(vmids).length
			? strings(vmids).includes(String(one.vmid))
			: !strings(except_vmids).includes(String(one.vmid)) &&
				(!pool || one.pool === pool);

export async function jobs(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const look = () => tools.rows('/cluster/backup');
	if (id === 'backupJobs.list') return { jobs: (await look()).map(job) };
	if (id === 'backupJobs.listUncoveredGuests')
		return {
			guests: (await tools.rows('/cluster/backup-info/not-backed-up')).map(
				(one) => ({
					vmid: one.vmid,
					name: one.name,
					kind: one.type === 'lxc' ? 'container' : 'vm',
				}),
			),
		};
	const find = (name: Raw) => async () =>
		(await look()).find((one) => one.id === name) ?? {};
	const check = async (before: Loose = {}) => {
		if (args.node) await tools.node(args.node);
		// Without a node, a job runs on all of them, each with its own storage of this name.
		const node =
			(args.node === undefined ? before.node : args.node) ?? undefined;
		const name = args.storage ?? before.storage;
		const moves = args.storage !== undefined || args.node !== undefined;
		const reach =
			moves && name !== undefined
				? (await tools.storage(name, node, 'backup', node === undefined)).nodes
				: undefined;
		const listed = args.vmids ?? args.except_vmids;
		const chooses = (listed ?? args.pool ?? args.all_guests) !== undefined;
		const guests =
			listed !== undefined || ((moves || chooses) && node === undefined)
				? await tools.guests()
				: [];
		const known = new Set(guests.map(({ vmid }) => Number(vmid)));
		const missing = strings(listed)
			.map(Number)
			.find((vmid) => !known.has(vmid));
		if (missing !== undefined)
			tools.stop(
				`there is no virtual machine or container ${missing} that this token may see`,
			);
		if (name === undefined || node !== undefined) return;
		// Each node saves its own guests, so each one that has some of this job needs the storage. Exceptions stay until others are given.
		const old = job(before);
		const next =
			args.vmids || args.pool
				? args
				: {
						...(args.all_guests ? {} : old),
						except_vmids: args.except_vmids ?? old.except_vmids,
					};
		const fresh = guests.filter(
			(one) => covers(next)(one) && (moves || !covers(old)(one)),
		);
		const there = reach ?? (fresh.length ? await tools.places(name) : []);
		// A storage that this token may not see says nothing.
		const lost = there.length
			? fresh.find((one) => !there.includes(one.node))
			: undefined;
		if (lost)
			tools.stop(
				`${lost.node} has no storage of this name that this token may see, and the job covers guest ${lost.vmid} there. Choose another storage, or say which node`,
			);
	};
	if (id === 'backupJobs.create') {
		await check();
		const name = `backup-${crypto.randomUUID().slice(0, 13)}`;
		const { now } = await tools.settle(
			find(name),
			(one) => one.id === name && fits(one, args),
			() => ({
				method: 'POST',
				path: '/cluster/backup',
				body: { id: name, mode: 'snapshot', compress: 'zstd', ...values(args) },
			}),
		);
		return { ...job(now), changed: true };
	}
	const { job_id } = args;
	const look1 = find(job_id);
	const before = await look1();
	if (before.id === undefined)
		tools.stop(
			'there is no backup job with this id. backupJobs.list shows them',
			404,
		);
	const path = `/cluster/backup/${place(job_id)}`;
	if (id === 'backupJobs.delete') {
		await tools.settle(
			look1,
			(one) => one.id === undefined,
			() => ({ method: 'DELETE', path, body: {} }),
		);
		return { ...job(before), next_run_at: undefined, changed: true };
	}
	// The server drops exceptions of a pool without a word, and takes none beside single guests.
	const other = before.pool
		? 'a pool'
		: before.vmid
			? 'single guests'
			: undefined;
	if (other && strings(args.except_vmids).length && !args.all_guests)
		tools.stop(
			`except_vmids is only for a job that covers all guests, and this one is for ${other}. To back up all guests but these, give all_guests true too`,
		);
	await check(before);
	// Without a rule of its own, the server goes by that of the storage, which nobody has seen here.
	const { storage, vmids, pool, all_guests, except_vmids, node, enabled } =
		args;
	if (
		args.keep === undefined &&
		before['prune-backups'] === undefined &&
		!fits(before, {
			storage,
			vmids,
			pool,
			all_guests,
			except_vmids,
			node,
			enabled: enabled || undefined,
		})
	)
		tools.stop(
			'this job does not say which backups stay, so the server goes by the rule of the storage and may DELETE OLDER ONES after the next run. Say it with keep',
		);
	const all = values(args);
	const gone = Object.keys(all).filter((key) => all[key] === null);
	const body = {
		...Object.fromEntries(
			Object.entries(all).filter(([, value]) => value !== null),
		),
		delete: gone.length ? gone.join(',') : undefined,
	};
	const done = await tools.settle(
		look1,
		(one) => fits(one, args),
		() => ({ method: 'PUT', path, body }),
	);
	return { ...job(done.now), changed: done.changed };
}
