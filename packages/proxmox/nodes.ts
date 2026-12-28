import { file, there } from './backups';
import { metrics } from './guests';
import type { Loose } from './shapes';
import {
	given,
	holds,
	list,
	log,
	part,
	percent,
	record,
	task as shown,
	strings,
	time,
	volume,
	whole,
	words,
	yes,
} from './shapes';
import type { Id, Tools } from './tools';
import { entries, place, TASK } from './tools';
import type { Raw } from './transport';

const seconds = (value: Raw) =>
	value === undefined
		? undefined
		: Math.floor(Date.parse(String(value)) / 1000);
/** The server fills some fields with words when it knows nothing. */
const known = (value: Raw) =>
	/^(?:unknown|n\/a|)$/i.test(String(value ?? '')) ? undefined : value;

/** What a token may do. Places with the same permissions stand together. */
function may(all: Loose) {
	const sets = new Map<string, { paths: string[]; privileges: string[] }>();
	for (const [path, value] of Object.entries(all).sort(([one], [other]) =>
		one.localeCompare(other),
	)) {
		const privileges = Object.keys(record(value)).sort();
		const key = privileges.join();
		const same = sets.get(key);
		if (same) same.paths.push(path);
		else sets.set(key, { paths: [path], privileges });
	}
	return [...sets.values()];
}

export async function account(name: string, tools: Tools): Promise<Raw> {
	const version = await tools.one('/version');
	return {
		token_id: name,
		version: version.version,
		permissions: may(await tools.one('/access/permissions')),
	};
}

const CONTENT: Record<string, string> = {
	iso: 'iso',
	template: 'vztmpl',
	image: 'import',
	backup: 'backup',
	vm_disk: 'images',
	container_disk: 'rootdir',
	snippet: 'snippets',
};
const kindOf = (content: string) =>
	Object.keys(CONTENT).find((name) => CONTENT[name] === content) ?? content;

export async function storages(
	id: Id,
	args: Loose,
	tools: Tools,
): Promise<Raw> {
	switch (id) {
		case 'storages.list': {
			const found = (
				await tools.rows('/cluster/resources', { type: 'storage' })
			)
				.filter(
					(one) =>
						(args.node === undefined || one.node === args.node) &&
						(args.takes === undefined ||
							String(one.content)
								.split(',')
								.includes(CONTENT[String(args.takes)]!)),
				)
				.map((one) => ({
					storage: one.storage,
					node: one.node,
					type: one.plugintype,
					shared: yes(one.shared),
					available: one.status === 'available',
					takes: words(one.content).map(kindOf).sort(),
					used_bytes: whole(one.disk),
					total_bytes: whole(one.maxdisk),
				}))
				.sort((one, other) =>
					`${one.storage}/${one.node}`.localeCompare(
						`${other.storage}/${other.node}`,
					),
				);
			return { storages: found };
		}
		case 'storages.listContent': {
			const { storage, node } = await tools.storage(args.storage, args.node);
			const rows = await tools.rows(
				`/nodes/${place(node)}/storage/${place(storage)}/content`,
				{
					content:
						args.kind === undefined ? undefined : CONTENT[String(args.kind)],
					vmid: args.vmid,
				},
			);
			return part(
				'files',
				rows
					.map((one) => volume(one, storage, node))
					.filter((one) => holds(args.contains, one.file_id, one.notes)),
				args,
			);
		}
		case 'storages.listTemplates': {
			const node = await tools.node(args.node);
			const rows = (await tools.rows(`/nodes/${place(node)}/aplinfo`))
				.filter(
					(one) =>
						(args.section === undefined || one.section === args.section) &&
						holds(args.contains, one.template, one.headline, one.description),
				)
				.map((one) => ({
					template: one.template,
					os: one.os,
					version: one.version,
					section: one.section,
					architecture: one.architecture,
					title: one.headline,
					description: one.description,
					page: one.infopage,
				}));
			return part(
				'templates',
				rows.sort((one, other) =>
					String(one.template).localeCompare(String(other.template)),
				),
				args,
			);
		}
		case 'storages.downloadTemplate': {
			const { storage, node } = await tools.storage(
				args.storage,
				args.node,
				'vztmpl',
			);
			const at = `/nodes/${place(node)}/storage/${place(storage)}/content`;
			const file_id = `${storage}:vztmpl/${args.template}`;
			const answer = { file_id, storage, node };
			if (await there(at, file_id, tools, { content: 'vztmpl' }))
				return { ...answer, changed: false, done: true };
			if (
				!(await tools.rows(`/nodes/${place(node)}/aplinfo`)).some(
					({ template }) => template === args.template,
				)
			)
				tools.stop(
					'the list of the server has no such template. storages.listTemplates shows it',
					404,
				);
			const task = await tools.run('POST', `/nodes/${place(node)}/aplinfo`, {
				storage,
				template: args.template,
			});
			if (
				task.done &&
				!(await tools.again(() =>
					there(at, file_id, tools, { content: 'vztmpl' }),
				))
			)
				return tools.unsure('the template is not in the storage');
			return { ...answer, changed: true, ...TASK(task) };
		}
		case 'storages.downloadFromUrl': {
			const content = CONTENT[String(args.kind)]!;
			const { storage, node } = await tools.storage(
				args.storage,
				args.node,
				content,
			);
			const at = `/nodes/${place(node)}/storage/${place(storage)}/content`;
			const file_id = `${storage}:${content}/${args.file_name}`;
			if (await there(at, file_id, tools, { content }))
				tools.stop(
					'the storage has a file of this name already. Choose another file_name',
				);
			const task = await tools.run(
				'POST',
				`/nodes/${place(node)}/storage/${place(storage)}/download-url`,
				{
					content,
					url: args.url,
					filename: args.file_name,
					checksum: args.checksum,
					'checksum-algorithm': args.checksum_algorithm,
					compression: args.compression,
				},
			);
			if (!task.done)
				return { file_id, storage, node, changed: true, ...TASK(task) };
			const made = await tools.again(() =>
				there(at, file_id, tools, { content }),
			);
			return made
				? {
						file_id,
						storage,
						node,
						size_bytes: whole(made.size),
						changed: true,
						...TASK(task),
					}
				: tools.unsure('the file is not in the storage');
		}
		default: {
			const name = String(args.file_id);
			if (!/^[^:/]+:(?:iso|vztmpl|import|snippets)\//.test(name))
				tools.stop(
					'only ISO images, templates, disk images and snippets can be deleted here. backups.delete is for backups, and guests.deleteUnusedDisk for disks',
				);
			const { storage, node, at, path } = await file(args, tools);
			const content = /:(\w+)\//.exec(name)?.[1];
			if (!(await there(at, name, tools, { content })))
				tools.stop(
					'there is no such file in this storage. storages.listContent shows them',
					404,
				);
			const task = await tools.run('DELETE', path);
			if (
				task.done &&
				(await tools.again(() => there(at, name, tools, { content })))
			)
				return tools.unsure('the file is still there');
			return { file_id: name, storage, node, changed: true, ...TASK(task) };
		}
	}
}

export async function nodes(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	if (id === 'nodes.list')
		return {
			nodes: (await tools.rows('/nodes'))
				.map((one) => ({
					node: one.node,
					status: one.status,
					cores: one.maxcpu,
					cpu_percent: percent(one.cpu),
					memory_used_bytes: one.mem,
					memory_total_bytes: one.maxmem,
					disk_used_bytes: one.disk,
					disk_total_bytes: one.maxdisk,
					uptime_seconds: one.uptime,
				}))
				.sort((one, other) =>
					String(one.node).localeCompare(String(other.node)),
				),
		};
	const node = await tools.node(args.node);
	const path = `/nodes/${place(node)}`;
	switch (id) {
		case 'nodes.getStatus': {
			const now = await tools.one(`${path}/status`);
			const [cpu, memory, swap, disk] = [
				record(now.cpuinfo),
				record(now.memory),
				record(now.swap),
				record(now.rootfs),
			];
			return {
				node,
				version: String(now.pveversion ?? '').split('/')[1],
				kernel: record(now['current-kernel']).release,
				boot_mode: record(now['boot-info']).mode,
				secure_boot:
					record(now['boot-info']).secureboot === undefined
						? undefined
						: yes(record(now['boot-info']).secureboot),
				cpu_model: cpu.model,
				sockets: whole(cpu.sockets),
				cores: whole(cpu.cores),
				threads: whole(cpu.cpus),
				cpu_percent: percent(now.cpu),
				io_wait_percent: percent(now.wait),
				load: Array.isArray(now.loadavg) ? now.loadavg.map(Number) : undefined,
				memory_used_bytes: memory.used,
				memory_total_bytes: memory.total,
				swap_used_bytes: swap.used,
				swap_total_bytes: swap.total,
				disk_used_bytes: disk.used,
				disk_total_bytes: disk.total,
				uptime_seconds: now.uptime,
			};
		}
		case 'nodes.getMetrics':
			return {
				node,
				points: metrics(
					await tools.rows(`${path}/rrddata`, {
						timeframe: args.period,
						cf: args.highest ? 'MAX' : 'AVERAGE',
					}),
					args.highest,
				),
			};
		case 'nodes.listDisks':
			return {
				node,
				disks: (await tools.rows(`${path}/disks/list`)).map((one) => ({
					disk: one.devpath,
					type: known(one.type),
					model: known(one.model),
					vendor: known(one.vendor),
					serial: known(one.serial),
					size_bytes: whole(one.size),
					used_for: known(one.used),
					health: known(one.health),
					// The server sends how much is left.
					life_left_percent: whole(known(one.wearout)),
				})),
			};
		case 'nodes.getDiskHealth': {
			const one = await tools.one(`${path}/disks/smart`, { disk: args.disk });
			return {
				node,
				disk: args.disk,
				type: one.type,
				health: known(one.health),
				attributes: list(one.attributes).map((each) => ({
					id: whole(each.id),
					name: each.name,
					value: whole(each.value),
					worst: whole(each.worst),
					threshold: whole(each.threshold),
					raw: each.raw === undefined ? undefined : String(each.raw),
					failed:
						each.fail === undefined || each.fail === '-'
							? undefined
							: String(each.fail),
				})),
				// Some disks only have a text.
				text: typeof one.text === 'string' ? one.text.trim() : undefined,
			};
		}
		case 'nodes.listServices':
			return {
				node,
				services: (await tools.rows(`${path}/services`))
					.map((one) => ({
						service: one.service,
						description: one.desc,
						active: one['active-state'],
						state: one.state,
						starts_at_boot:
							one['unit-state'] === undefined
								? undefined
								: /^enabled/.test(String(one['unit-state'])),
					}))
					.sort((one, other) =>
						String(one.service).localeCompare(String(other.service)),
					),
			};
		case 'nodes.listUpdates':
			return {
				node,
				...part(
					'updates',
					(await tools.rows(`${path}/apt/update`))
						.map((one) => ({
							package: one.Package,
							now: one.OldVersion,
							next: one.Version,
							title: one.Title,
							from: one.Origin,
							section: one.Section,
						}))
						.filter((one) => holds(args.contains, one.package, one.title)),
					args,
				),
			};
		case 'nodes.refreshUpdates':
			return {
				node,
				changed: true,
				...TASK(await tools.run('POST', `${path}/apt/update`, { notify: 0 })),
			};
		case 'nodes.listNetworks':
			return {
				node,
				networks: (await tools.rows(`${path}/network`))
					.map((one) => ({
						name: one.iface,
						type: one.type,
						active: yes(one.active),
						starts_at_boot: yes(one.autostart),
						ipv4: one.cidr,
						gateway4: one.gateway,
						ipv6: one.cidr6,
						gateway6: one.gateway6,
						ports: words(one.bridge_ports ?? one.slaves ?? one.ovs_ports),
						vlan_aware:
							one.type === 'bridge' ? yes(one.bridge_vlan_aware) : undefined,
						vlan: whole(one['vlan-id']),
						comment:
							typeof one.comments === 'string'
								? one.comments.trim()
								: undefined,
					}))
					.sort((one, other) =>
						String(one.name).localeCompare(String(other.name)),
					),
			};
		case 'nodes.listCertificates':
			return {
				node,
				certificates: (await tools.rows(`${path}/certificates/info`)).map(
					(one) => ({
						file: one.filename,
						subject: one.subject,
						issuer: one.issuer,
						names: strings(one.san),
						from: time(one.notbefore),
						until: time(one.notafter),
						fingerprint: one.fingerprint,
					}),
				),
			};
		default: {
			const { lines = 100, contains, program, since, until } = args;
			const filtered = contains !== undefined || program !== undefined;
			// Without a beginning, the server would read from the first line on.
			const found = await tools
				.read(`${path}/journal`, {
					since: seconds(since),
					until: seconds(until),
					lastentries:
						since === undefined
							? filtered
								? 5000
								: Number(lines) + 1
							: undefined,
				})
				.catch((error) => {
					if (error instanceof Error && /too large/.test(error.message))
						tools.stop(
							'the log has too much in this time. Choose a later since or an earlier until',
							413,
						);
					throw error;
				});
			if (!Array.isArray(found)) return tools.stop('the log could not be read');
			// The first and the last line are places in the log, for reading on.
			const rows = found
				.map(String)
				.filter((one) => !/^s=[0-9a-f]+;i=/.test(one));
			const kept = log(rows).filter(
				(one, place) =>
					holds(contains, one) &&
					(program === undefined || from(rows[place]!) === program),
			);
			return {
				node,
				lines: kept.slice(-Number(lines)),
				more: kept.length > Number(lines),
			};
		}
	}
}
/** The program that wrote a line such as "Dec 27 10:15:02 pve1 pvedaemon[1201]: text". */
const from = (line: string) =>
	/^\w{3} \d\d \d\d:\d\d:\d\d \S+ ([^:[]+)/.exec(line)?.[1]?.trim();

/** The node that runs a task stands in its id. */
const at = (id: Raw) =>
	`/nodes/${place(String(id).split(':')[1])}/tasks/${place(id)}`;

export async function tasks(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { task_id } = args;
	switch (id) {
		case 'tasks.list': {
			const { limit = 50, offset = 0, state } = args;
			const names =
				args.node === undefined
					? await tools.nodes()
					: [await tools.node(args.node)];
			const query = given({
				source: state === 'running' ? 'active' : 'all',
				statusfilter:
					state === undefined || state === 'running'
						? undefined
						: state === 'failed'
							? 'error'
							: state === 'warnings'
								? 'warning'
								: state,
				typefilter: args.kind,
				vmid: args.vmid,
				userfilter: args.user,
				since: seconds(args.since),
				until: seconds(args.until),
				// The tasks of several nodes have to be put in one order first.
				...(names.length === 1
					? { start: offset, limit }
					: { start: 0, limit: Number(limit) + Number(offset) }),
			});
			const unread: string[] = [];
			const found: Loose[] = [];
			let total = 0;
			for (const node of names)
				try {
					const page = await tools.page(`/nodes/${place(node)}/tasks`, query);
					const rows =
						entries(page.data) ?? tools.stop('the list could not be read');
					found.push(...rows.map(shown));
					total += whole(page.total) ?? rows.length;
				} catch (error) {
					if (names.length === 1) throw error;
					unread.push(node);
				}
			found.sort((one, other) =>
				String(other.started_at).localeCompare(String(one.started_at)),
			);
			return {
				total,
				tasks:
					names.length === 1
						? found
						: found.slice(Number(offset), Number(offset) + Number(limit)),
				unread_nodes: unread,
			};
		}
		case 'tasks.get':
			return tools.taskOf(String(task_id));
		case 'tasks.readLog': {
			const { lines = 100, contains } = args;
			const { total } = await tools.page(`${at(task_id)}/log`, {
				start: 0,
				limit: 1,
			});
			const most = contains === undefined ? Number(lines) : 5000;
			const start = Math.max(0, (whole(total) ?? 0) - most);
			const rows = log(
				(await tools.rows(`${at(task_id)}/log`, { start, limit: most })).map(
					({ t }) => String(t ?? ''),
				),
			).filter((one) => holds(contains, one));
			return {
				task_id,
				total: whole(total),
				lines: rows.slice(-Number(lines)),
			};
		}
		default: {
			const before = await tools.taskOf(String(task_id));
			if (before.state !== 'running') return { ...before, changed: false };
			await tools
				.settle(
					() => tools.taskOf(String(task_id)),
					(now) => now.state !== 'running',
					() => ({ method: 'DELETE', path: at(task_id), body: {} }),
				)
				.catch((error) => {
					// A task takes a moment to end.
					if (
						error instanceof Error &&
						/shows other values/.test(error.message)
					)
						return undefined;
					throw error;
				});
			for (let turn = 0; turn < 8; turn += 1) {
				const now = await tools.again(() => tools.taskOf(String(task_id)));
				if (now.state !== 'running') return { ...now, changed: true };
				await new Promise((resolve) => setTimeout(resolve, 1000));
			}
			return tools.unsure('the task still runs');
		}
	}
}

export async function rest(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	switch (id) {
		case 'cluster.getStatus': {
			const rows = await tools.rows('/cluster/status');
			const cluster = rows.find(({ type }) => type === 'cluster');
			return {
				cluster: cluster?.name,
				has_majority: cluster && yes(cluster.quorate),
				nodes: rows
					.filter(({ type }) => type === 'node')
					.map((one) => ({
						node: one.name,
						online: yes(one.online),
						address: one.ip,
						answers_here: yes(one.local),
					})),
			};
		}
		case 'ha.getStatus': {
			const rows = await tools.rows('/cluster/ha/status/current');
			const of = (kind: string) => rows.filter(({ type }) => type === kind);
			return {
				has_majority: of('quorum').length
					? yes(of('quorum')[0]!.quorate)
					: undefined,
				master: of('master')[0]?.node,
				nodes: of('lrm').map((one) => ({
					node: one.node,
					status: one.status,
					seen_at: time(one.timestamp),
				})),
				guests: of('service').map((one) => ({
					vmid: whole(String(one.sid ?? '').split(':')[1]),
					kind: String(one.sid).startsWith('ct:') ? 'container' : 'vm',
					node: one.node,
					state: one.state,
					wanted_state: one.request_state,
					status: one.status,
				})),
			};
		}
		case 'pools.list':
			return {
				pools: (await tools.rows('/pools')).map((one) => ({
					pool: one.poolid,
					comment: one.comment,
				})),
			};
		case 'pools.get': {
			const [one] = await tools.rows('/pools', { poolid: args.pool });
			if (!one)
				return tools.stop(
					'there is no pool of this name. pools.list shows them',
					404,
				);
			const members = list(one.members);
			return {
				pool: one.poolid ?? args.pool,
				comment: one.comment,
				guests: members
					.filter(({ type }) => type === 'qemu' || type === 'lxc')
					.map((each) => ({
						vmid: each.vmid,
						name: each.name,
						kind: each.type === 'lxc' ? 'container' : 'vm',
						node: each.node,
						status: each.status,
					})),
				storages: members
					.filter(({ type }) => type === 'storage')
					.map((each) => ({ storage: each.storage, node: each.node })),
			};
		}
		default:
			return {
				users: (await tools.rows('/access/users', { full: 1 })).map((one) => ({
					user: one.userid,
					name: [one.firstname, one.lastname].filter(Boolean).join(' '),
					email: one.email,
					comment: one.comment,
					enabled: one.enable === undefined || yes(one.enable),
					expires_at: time(one.expire),
					groups: words(one.groups),
					tokens: list(one.tokens).map((each) => ({
						name: each.tokenid,
						comment: each.comment,
						expires_at: time(each.expire),
						own_permissions: each.privsep === undefined || yes(each.privsep),
					})),
				})),
			};
	}
}
