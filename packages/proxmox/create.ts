import { configure, spare } from './guests';
import type { Loose } from './shapes';
import {
	disk,
	disks,
	given,
	joined,
	list,
	record,
	strings,
	whole,
	yes,
} from './shapes';
import type { Id, Tools } from './tools';
import { TASK } from './tools';
import type { Raw } from './transport';

const pairs = (values: Loose, first?: string) =>
	joined(
		new Map(
			Object.entries(given(values)).map(([name, value]) => [
				name,
				String(value),
			]),
		),
		first,
	);
const on = (value: Raw) => (value === undefined ? undefined : value ? 1 : 0);
/** The server wants keys written like a part of an address. */
const keys = (value: Raw) =>
	value === undefined
		? undefined
		: strings(value).length
			? encodeURIComponent(
					strings(value)
						.map((one) => one.trim())
						.join('\n'),
				)
			: null;
const servers = (value: Raw) =>
	value === undefined
		? undefined
		: strings(value).length
			? strings(value).join(' ')
			: null;

const init = ({
	user,
	password,
	ssh_keys,
	dns_servers,
	search_domain,
	upgrade_packages,
}: Loose): Loose => ({
	ciuser: user,
	cipassword: password,
	sshkeys: keys(ssh_keys),
	nameserver: servers(dns_servers),
	searchdomain: search_domain,
	ciupgrade: on(upgrade_packages),
});
const address = ({ ipv4, gateway4, ipv6, gateway6 }: Loose) =>
	pairs({ ip: ipv4, gw: gateway4, ip6: ipv6, gw6: gateway6 }) || undefined;

/** What the server has made, as far as it is there already. */
async function made(
	{ vmid, unread_storages }: Awaited<ReturnType<Tools['free']>>,
	start: Raw,
	task: Parameters<typeof TASK>[0],
	tools: Tools,
	more: Loose,
) {
	if (!task.done)
		return { vmid, ...more, changed: true, ...TASK(task), unread_storages };
	const guest = await tools.again(
		() => tools.guest(vmid),
		'the new guest is not in the list',
	);
	return {
		vmid,
		...more,
		node: guest.node,
		changed: true,
		...TASK(task),
		...(await tools.born(guest, task.task_id, start)),
		unread_storages,
	};
}

async function vm(args: Loose, tools: Tools): Promise<Raw> {
	const node = await tools.node(args.node);
	const {
		storage,
		disk_gb,
		image,
		iso,
		uefi,
		tpm,
		secure_boot,
		cloud_init,
		bridge,
		vlan,
		firewall = true,
		name,
		cores,
		memory_mb,
		os_type = 'l26',
		cpu_type = 'x86-64-v2-AES',
		tags,
	} = args;
	await tools.storage(storage, node, 'images');
	await tools.bridge(bridge, node);
	const id = await tools.free(args.vmid, 'vm');
	const body = {
		vmid: id.vmid,
		name,
		cores,
		memory: memory_mb,
		cpu: cpu_type,
		ostype: os_type,
		scsihw: 'virtio-scsi-single',
		scsi0:
			image === undefined
				? `${storage}:${disk_gb},iothread=1`
				: `${storage}:0,import-from=${image},iothread=1`,
		ide2: iso === undefined ? undefined : `${iso},media=cdrom`,
		// A disk that is empty comes first and is skipped, so the system on the ISO starts only once.
		boot: `order=scsi0${iso === undefined ? '' : ';ide2'}`,
		net0:
			bridge === undefined
				? undefined
				: pairs({ model: 'virtio', bridge, tag: vlan, firewall: on(firewall) }),
		bios: uefi ? 'ovmf' : undefined,
		machine: uefi ? 'q35' : undefined,
		efidisk0: uefi
			? `${storage}:1,efitype=4m,pre-enrolled-keys=${secure_boot ? 1 : 0}`
			: undefined,
		tpmstate0: tpm ? `${storage}:1,version=v2.0` : undefined,
		agent: on(args.guest_agent),
		onboot: on(args.start_at_boot),
		pool: args.pool,
		description: args.description,
		tags: tags === undefined ? undefined : strings(tags).join(';'),
		start: on(args.start),
		...(cloud_init === undefined
			? {}
			: {
					ide0: `${storage}:cloudinit`,
					...init(record(cloud_init)),
					ipconfig0: address(record(cloud_init)) ?? 'ip=dhcp',
				}),
	};
	return made(
		id,
		args.start,
		await tools.run('POST', `/nodes/${node}/qemu`, body),
		tools,
		{ name, kind: 'vm', node },
	);
}

async function container(args: Loose, tools: Tools): Promise<Raw> {
	const node = await tools.node(args.node);
	const {
		storage,
		disk_gb,
		template,
		bridge,
		vlan,
		firewall = true,
		name,
		cores,
		memory_mb,
		swap_mb = 512,
		nesting,
		ipv4 = 'dhcp',
		gateway4,
		ipv6,
		gateway6,
		dns_servers,
		search_domain,
		password,
		ssh_keys,
		tags,
	} = args;
	await tools.storage(storage, node, 'rootdir');
	await tools.bridge(bridge, node);
	const id = await tools.free(args.vmid, 'container');
	const body = {
		vmid: id.vmid,
		hostname: name,
		ostemplate: template,
		rootfs: `${storage}:${disk_gb}`,
		cores,
		memory: memory_mb,
		swap: swap_mb,
		// Root in any other container is root on the node too, if it breaks out.
		unprivileged: 1,
		features: nesting ? 'nesting=1' : undefined,
		net0:
			bridge === undefined
				? undefined
				: pairs({
						name: 'eth0',
						bridge,
						tag: vlan,
						firewall: on(firewall),
						ip: ipv4,
						gw: gateway4,
						ip6: ipv6,
						gw6: gateway6,
					}),
		nameserver: servers(dns_servers),
		searchdomain: search_domain,
		password,
		'ssh-public-keys':
			ssh_keys === undefined ? undefined : strings(ssh_keys).join('\n'),
		onboot: on(args.start_at_boot),
		pool: args.pool,
		description: args.description,
		tags: tags === undefined ? undefined : strings(tags).join(';'),
		start: on(args.start),
	};
	return made(
		id,
		args.start,
		await tools.run('POST', `/nodes/${node}/lxc`, body),
		tools,
		{ name, kind: 'container', node },
	);
}

async function cdrom(args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid, 'vm');
	const config = await tools.config(guest);
	const drives = disks('vm', config).filter(({ use }) => use === 'cdrom');
	const slot = String(
		args.slot ??
			drives[0]?.slot ??
			spare(config) ??
			tools.stop('there is no place left for a drive'),
	);
	const now =
		config[slot] === undefined ? undefined : disk('vm', slot, config[slot]);
	if (now && now.use !== 'cdrom') tools.stop(`${slot} is not a drive for CDs`);
	if (!now && args.iso === null)
		return { vmid: guest.vmid, slot, changed: false };
	const wanted = args.iso ?? undefined;
	const isSo = (one: Loose) =>
		one[slot] !== undefined &&
		disk('vm', slot, one[slot]).use === 'cdrom' &&
		disk('vm', slot, one[slot]).volume === wanted;
	const done = await configure(
		guest,
		config,
		{ [slot]: `${wanted ?? 'none'},media=cdrom` },
		tools,
		isSo,
	);
	return {
		vmid: guest.vmid,
		name: guest.name,
		slot,
		iso: wanted,
		changed: done.changed,
		waits_for_restart: done.pending.some(({ key }) => key === slot),
	};
}

async function cloudInit(args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid, 'vm');
	const config = await tools.config(guest);
	const drive = disks('vm', config).find(({ use }) => use === 'cloud_init');
	const { drive_storage } = args;
	if (!drive && drive_storage === undefined)
		tools.stop(
			'this virtual machine has no drive for cloud-init. drive_storage makes one. The system in it needs cloud-init too',
		);
	const values = given(init(args));
	if (args.ipv4 !== undefined || args.ipv6 !== undefined)
		values.ipconfig0 = address(args);
	if (!drive) {
		await tools.storage(drive_storage, guest.node, 'images');
		values[spare(config) ?? tools.stop('there is no place left for a drive')] =
			`${drive_storage}:cloudinit`;
	}
	const { cipassword, ...open_ } = values;
	const isSo = (now: Loose) =>
		disks('vm', now).some(({ use }) => use === 'cloud_init') &&
		(cipassword === undefined || now.cipassword !== undefined) &&
		Object.entries(open_).every(
			([name, value]) =>
				/^(?:ide|sata)\d$/.test(name) ||
				(value === null
					? now[name] === undefined
					: String(now[name] ?? '').trim() === String(value).trim()),
		);
	// A password cannot be compared with the present one.
	const done = await configure(
		guest,
		config,
		values,
		tools,
		cipassword === undefined ? isSo : (now) => now !== config && isSo(now),
	);
	return {
		vmid: guest.vmid,
		name: guest.name,
		changed: done.changed,
		waits_for_restart: true,
	};
}

const output = (one: Loose): Loose => ({
	finished: yes(one.exited),
	exit_code: whole(one.exitcode),
	signal: whole(one.signal),
	output: one['out-data'],
	error_output: one['err-data'],
	cut_off: yes(one['out-truncated']) || yes(one['err-truncated']),
});

async function agent(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const guest = await tools.guest(args.vmid, 'vm');
	const path = `${guest.path}/agent`;
	const result = (pid: Raw, timeout?: number) =>
		tools.one(`${path}/exec-status`, { pid }, timeout);
	if (id === 'vms.getCommandResult') {
		const now = await result(args.pid).catch((error) => {
			if (
				error instanceof Error &&
				/PID \S+ does not exist/.test(error.message)
			)
				tools.stop(
					'the virtual machine does not know this pid. How a program ended can only be read once',
					404,
				);
			throw error;
		});
		return { vmid: guest.vmid, pid: args.pid, ...output(now) };
	}
	if (id === 'vms.getGuestInfo') {
		const ask = async (what: string) =>
			(await tools.one(`${path}/${what}`)).result;
		const os = record(await ask('get-osinfo'));
		const [host, zone, files] = [
			await tools.maybe(() => ask('get-host-name')),
			await tools.maybe(() => ask('get-timezone')),
			await tools.maybe(() => ask('get-fsinfo')),
		];
		return {
			vmid: guest.vmid,
			hostname: record(host)['host-name'],
			system: os['pretty-name'] ?? os.name,
			system_id: os.id,
			version: os['version-id'] ?? os.version,
			kernel: os['kernel-release'],
			machine: os.machine,
			timezone: record(zone).zone,
			filesystems: list(files).map((one) => ({
				mount_path: one.mountpoint,
				type: one.type,
				total_bytes: one['total-bytes'],
				used_bytes: one['used-bytes'],
			})),
		};
	}
	if ((await tools.state(guest)).status !== 'running')
		tools.stop('this virtual machine does not run');
	const pid = await tools.command(`${path}/exec`, {
		command: args.command,
		'input-data': args.input,
	});
	const start = Date.now();
	for (;;) {
		let now: Loose;
		try {
			now = output(
				await result(pid, Math.max(1000, 10_000 - (Date.now() - start))),
			);
		} catch {
			return { vmid: guest.vmid, pid, finished: false };
		}
		if (now.finished || Date.now() - start > 10_000)
			return { vmid: guest.vmid, pid, ...now };
		await new Promise((resolve) => setTimeout(resolve, 500));
	}
}

export async function create(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	switch (id) {
		case 'vms.create':
			return vm(args, tools);
		case 'containers.create':
			return container(args, tools);
		case 'vms.setCdrom':
			return cdrom(args, tools);
		case 'vms.setCloudInit':
			return cloudInit(args, tools);
		default:
			return agent(id, args, tools);
	}
}
