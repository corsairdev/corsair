import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const LABEL = '[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?';
const vmid = z.number().int().min(100).max(999999999);
/** The name of a node, as nodes.list shows it. */
const node = z
	.string()
	.regex(new RegExp(`^${LABEL}$`), 'Give the name of a node, such as pve1');
const storage = z
	.string()
	.max(100)
	.regex(
		/^[A-Za-z][\w.-]*[A-Za-z0-9]$/,
		'Give the name of a storage, such as local-lvm',
	);
/** The name of a guest goes into its network settings, so it has the form of a host name. */
const guestName = z
	.string()
	.max(253)
	.regex(
		new RegExp(`^${LABEL}(?:\\.${LABEL})*$`),
		'Give a name such as web1, with letters, numbers and - only',
	);
/** The list of the server shows a virtual machine without a name as "VM 101". */
const presentName = z.union([guestName, z.string().regex(/^VM \d{3,9}$/)]);
const snapshot = z
	.string()
	.max(40)
	.regex(
		/^(?!current$)[A-Za-z][\w-]+$/i,
		'Give a name such as before-update: a letter first, then letters, numbers, _ and -',
	);
const pool = z
	.string()
	.max(100)
	.regex(
		/^[A-Za-z0-9][\w.-]*(?:\/[A-Za-z0-9][\w.-]*){0,2}$/,
		'Give the name of a pool',
	);
const tag = z
	.string()
	.max(100)
	.regex(
		/^[a-z0-9_][a-z0-9_.+-]*$/,
		'Give a tag in small letters, such as web',
	);
/** A comma would begin another setting in the text that the server keeps. */
const file = z
	.string()
	.max(500)
	.regex(
		/^[A-Za-z][\w.-]*[A-Za-z0-9]:(?!.*\.\.)[^\s\p{Cc},;\\%?#]+$/u,
		'Give an id such as local:iso/debian-13.iso',
	);
const diskSlot = z
	.string()
	.regex(
		/^(?:(?:scsi|virtio|sata|ide)\d{1,2}|rootfs|mp\d{1,3})$/,
		'Give a place such as scsi0, rootfs or mp0',
	);
const movableSlot = z
	.string()
	.regex(
		/^(?:(?:scsi|virtio|sata|ide)\d{1,2}|efidisk0|tpmstate0|rootfs|mp\d{1,3})$/,
		'Give a place such as scsi0, rootfs or mp0',
	);
const unusedSlot = z
	.string()
	.regex(/^unused\d{1,3}$/, 'Give a place such as unused0');
const cardSlot = z.string().regex(/^net\d{1,2}$/, 'Give a place such as net0');
const driveSlot = z
	.string()
	.regex(/^(?:ide|sata|scsi)\d{1,2}$/, 'Give a place such as ide2');
const bootSlot = z
	.string()
	.regex(
		/^(?:(?:scsi|virtio|sata|ide|net)\d{1,2})$/,
		'Give a place such as scsi0 or net0',
	);
const mountPath = z
	.string()
	.max(500)
	.regex(
		/^(?!.*\/\.{0,2}(?:\/|$))\/[^\s\p{Cc},\\]+$/u,
		'Give a folder such as /srv/data',
	);
const bridge = z
	.string()
	.regex(/^[A-Za-z][\w.-]{0,14}$/, 'Give the name of a bridge, such as vmbr0');
const vlan = z.number().int().min(1).max(4094);
const mac = z
	.string()
	.regex(
		/^[0-9A-Fa-f][02468ACEace](?::[0-9A-Fa-f]{2}){5}$/,
		'Give an address such as BC:24:11:00:00:01, which is not one for groups',
	);
const ipv4 = z.union([z.enum(['dhcp', 'manual']), z.cidrv4()]);
const ipv6 = z.union([z.enum(['auto', 'dhcp', 'manual']), z.cidrv6()]);
const cloudIpv4 = z.union([z.literal('dhcp'), z.cidrv4()]);
const cloudIpv6 = z.union([z.enum(['auto', 'dhcp']), z.cidrv6()]);
const ip = z.union([z.ipv4(), z.ipv6()]);
const domain = z
	.string()
	.max(253)
	.regex(
		new RegExp(`^${LABEL}(?:\\.${LABEL})*$`),
		'Give a domain such as example.org',
	);
const line = z
	.string()
	.min(1)
	.max(500)
	.regex(/^[^\p{Cc}]+$/u, 'Give one line');
const cpuType = z
	.string()
	.regex(/^[A-Za-z][\w-]{0,60}$/, 'Give a model such as host or x86-64-v2-AES');
const sshKey = z
	.string()
	.max(8000)
	.regex(
		/^(?:ssh-(?:ed25519|rsa)|ecdsa-sha2-nistp\d{3}|sk-[\w@.-]+) [A-Za-z0-9+/=]+(?: [^\p{Cc}]*)?$/u,
		'Give a public key on one line, such as ssh-ed25519 AAAA... kim',
	);
const loginName = z
	.string()
	.max(32)
	.regex(/^[a-z_][a-z0-9_-]*$/, 'Give a name such as kim');
/** The server does not take one that is shorter. */
const password = z
	.string()
	.min(5)
	.max(200)
	.regex(/^[^\p{Cc}]+$/u, 'Give one line')
	.refine(
		(value) => value !== '[hidden]',
		'A hidden password is shown like this. Give the password itself',
	);
const cloudInit = z
	.object({
		user: loginName
			.optional()
			.describe('Name to sign in with. The usual one of the image if left out'),
		password: password
			.optional()
			.describe('Password of this user. Keys are safer'),
		ssh_keys: z
			.array(sshKey)
			.min(1)
			.max(50)
			.optional()
			.describe('Public SSH keys of those who may sign in'),
		ipv4: cloudIpv4
			.optional()
			.describe(
				'dhcp, or an address such as 192.168.1.50/24. dhcp if left out',
			),
		gateway4: z.ipv4().optional().describe('Gateway for ipv4'),
		ipv6: cloudIpv6
			.optional()
			.describe('auto, dhcp or an address such as 2001:db8::50/64'),
		gateway6: z.ipv6().optional().describe('Gateway for ipv6'),
		dns_servers: z
			.array(ip)
			.min(1)
			.max(3)
			.optional()
			.describe('Name servers. Those of the node if left out'),
		search_domain: domain.optional().describe('Domain for short names'),
		upgrade_packages: z
			.boolean()
			.optional()
			.describe(
				'Whether the system installs its updates at the first start. true if left out',
			),
	})
	.strict();
const startup = z
	.object({
		order: z
			.number()
			.int()
			.min(0)
			.max(100000)
			.optional()
			.describe('Place in the order. Small numbers start first and stop last'),
		wait_seconds: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.optional()
			.describe('How long to wait before the next guest starts'),
		shutdown_seconds: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.optional()
			.describe('How long to wait for it to shut down'),
	})
	.strict()
	.refine(
		(value) => Object.values(value).some((one) => one !== undefined),
		'Give at least one value, or null',
	);
const howMany = z.number().int().min(1).max(100000).optional();
const keep = z
	.object({
		all: z
			.literal(true)
			.optional()
			.describe(
				'Keeps all of them for ever, until the storage is full. Alone only',
			),
		last: howMany.describe('How many of the newest to keep'),
		hourly: howMany.describe('For how many hours to keep one'),
		daily: howMany.describe('For how many days to keep one'),
		weekly: howMany.describe('For how many weeks to keep one'),
		monthly: howMany.describe('For how many months to keep one'),
		yearly: howMany.describe('For how many years to keep one'),
	})
	.strict()
	.refine(
		({ all, ...counts }) =>
			(all === true) !== Object.values(counts).some((one) => one !== undefined),
		'Give all, or how many to keep',
	);
const schedule = z
	.string()
	.max(128)
	.regex(
		/^[A-Za-z0-9*][A-Za-z0-9 .,:*/~-]*$/,
		'Give a time such as 03:00, sat 03:00 or mon..fri 22:30',
	);
/** The address stands in a log on the server, so it holds no login. */
const link = z
	.url({ protocol: /^https?$/ })
	.max(2000)
	.refine(
		(value) =>
			URL.canParse(value) &&
			!new URL(value).username &&
			!new URL(value).password,
		'Give an address without a login in it',
	);
const fileName = z
	.string()
	.max(200)
	.regex(
		/^[A-Za-z0-9_][A-Za-z0-9_.-]*$/,
		'Give a name with letters, numbers, . _ and - only',
	);
const place = z
	.string()
	.max(512)
	.regex(
		/^[A-Za-z0-9+:][\w.:/,+-]*$/,
		'Give an address, a subnet, a range such as 10.0.0.5-10.0.0.9, or several with commas',
	);
const ports = z
	.string()
	.max(200)
	.regex(
		/^\w[\w:,-]*$/,
		'Give a port such as 443, a range such as 8000:8010, or several with commas',
	);
const word = z.string().regex(/^[A-Za-z0-9][\w-]{0,40}$/, 'Give one word');
const taskId = z
	.string()
	.max(400)
	.regex(
		/^UPID:[A-Za-z0-9-]+:(?:[0-9A-Fa-f]+:){3}[\w-]+:[^:\s/\\%?#]*:[^:\s/\\%?#]+:$/,
		'Give an id such as UPID:pve1:0004F2A1:01B2C3D4:6B31B205:vzdump:101:corsair@pve!agent:',
	);
const jobId = z
	.string()
	.max(50)
	.regex(/^[A-Za-z0-9][\w-]*$/, 'Give an id from backupJobs.list');
const device = z
	.string()
	.max(100)
	.regex(
		/^\/dev\/[A-Za-z0-9]+(?:\/[A-Za-z0-9]+)*$/,
		'Give a disk such as /dev/sda',
	);

export const proxmoxEndpointInputSchemas = {
	'users.list': z.strictObject({}),
	'backupJobs.list': z.strictObject({}),
	'backupJobs.create': z
		.strictObject({
			schedule: schedule.describe(
				'When it runs, by the clock of the node, such as 03:00, sat 03:00 or mon..fri 22:30',
			),
			storage: storage.describe('Storage for the backups, from storages.list'),
			enabled: z.boolean().describe('false keeps the job without running it'),
			keep: keep.describe(
				'Which backups stay. After each run, all others of the same guest in this storage are deleted, except protected ones',
			),
			vmids: z
				.array(vmid)
				.min(1)
				.max(1000)
				.optional()
				.describe('Only these guests'),
			pool: pool.optional().describe('All guests of this pool'),
			all_guests: z
				.literal(true)
				.optional()
				.describe('true takes all guests, also those that come later'),
			except_vmids: z
				.array(vmid)
				.max(1000)
				.optional()
				.describe('All but these. Only for a job that covers all guests'),
			mode: z
				.enum(['snapshot', 'suspend', 'stop'])
				.optional()
				.describe(
					'snapshot lets the guest run, suspend pauses it, stop shuts it down for the start of the backup. snapshot if left out',
				),
			comment: line.optional().describe('Note'),
			node: node
				.optional()
				.describe('Runs only on this node. All nodes if left out'),
		})
		.refine(
			({ vmids, pool, all_guests }) =>
				[vmids, pool, all_guests].filter((value) => value !== undefined)
					.length === 1,
			'Give one of vmids, pool and all_guests',
		)
		.refine(
			({ except_vmids, all_guests }) =>
				except_vmids === undefined || all_guests,
			'except_vmids goes with all_guests',
		),
	'backupJobs.update': z
		.strictObject({
			job_id: jobId.describe('Id of the job, from backupJobs.list'),
			schedule: schedule
				.optional()
				.describe(
					'When it runs, by the clock of the node, such as 03:00, sat 03:00 or mon..fri 22:30',
				),
			storage: storage
				.optional()
				.describe('Storage for the backups, from storages.list'),
			enabled: z
				.boolean()
				.optional()
				.describe('false keeps the job without running it'),
			keep: keep
				.optional()
				.describe(
					'Which backups stay. After each run, all others of the same guest in this storage are deleted, except protected ones',
				),
			vmids: z
				.array(vmid)
				.min(1)
				.max(1000)
				.optional()
				.describe('Only these guests'),
			pool: pool.optional().describe('All guests of this pool'),
			all_guests: z
				.literal(true)
				.optional()
				.describe('true takes all guests, also those that come later'),
			except_vmids: z
				.array(vmid)
				.max(1000)
				.optional()
				.describe('All but these. Only for a job that covers all guests'),
			mode: z
				.enum(['snapshot', 'suspend', 'stop'])
				.optional()
				.describe(
					'snapshot lets the guest run, suspend pauses it, stop shuts it down for the start of the backup',
				),
			comment: line.nullable().optional().describe('Note. null takes it away'),
			node: node
				.nullable()
				.optional()
				.describe('Runs only on this node. null is all nodes'),
		})
		.refine(
			({ job_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			({ vmids, pool, all_guests }) =>
				[vmids, pool, all_guests].filter((value) => value !== undefined)
					.length < 2,
			'Give only one of vmids, pool and all_guests',
		)
		.refine(
			({ except_vmids, vmids, pool }) =>
				except_vmids === undefined || (!vmids && !pool),
			'except_vmids goes with all_guests',
		),
	'backupJobs.delete': z.strictObject({
		job_id: jobId.describe('Id of the job, from backupJobs.list'),
	}),
	'backupJobs.listUncoveredGuests': z.strictObject({}),
	'ha.getStatus': z.strictObject({}),
	'guests.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in the name or the id'),
		kind: z.enum(['vm', 'container']).optional().describe('Only this kind'),
		status: z
			.enum(['running', 'stopped'])
			.optional()
			.describe('Only those in this status'),
		node: node.optional().describe('Only those on this node'),
		pool: pool.optional().describe('Only those in this pool'),
		tag: tag.optional().describe('Only those with this tag'),
		template: z
			.boolean()
			.optional()
			.describe('false leaves templates out, true gives only those'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most guests to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'storages.list': z.strictObject({
		node: node.optional().describe('Only those of this node'),
		takes: z
			.enum([
				'vm_disk',
				'container_disk',
				'backup',
				'iso',
				'template',
				'image',
				'snippet',
			])
			.optional()
			.describe('Only those that take this'),
	}),
	'cluster.getStatus': z.strictObject({}),
	'nodes.list': z.strictObject({}),
	'vms.create': z
		.strictObject({
			name: guestName.describe('Name'),
			storage: storage.describe('Storage for its disks, from storages.list'),
			disk_gb: z
				.number()
				.int()
				.min(1)
				.max(131072)
				.optional()
				.describe('Size of the empty disk in GB. Give this or image'),
			image: file
				.optional()
				.describe(
					'Disk image to copy, from storages.listContent with kind image. The disk has its size, and guests.resizeDisk makes it larger',
				),
			cores: z.number().int().min(1).max(1024).describe('Processor cores'),
			memory_mb: z
				.number()
				.int()
				.min(16)
				.max(16777216)
				.describe('Memory in MB'),
			iso: file
				.optional()
				.describe(
					'ISO image to install from, from storages.listContent with kind iso',
				),
			bridge: bridge
				.optional()
				.describe(
					'Bridge for its network card, from nodes.listNetworks. Without it there is no card',
				),
			vlan: vlan.optional().describe('VLAN'),
			firewall: z
				.boolean()
				.optional()
				.describe(
					'Whether the firewall of the guest looks at this card. true if left out',
				),
			node: node
				.optional()
				.describe('Name of the node. The only one if left out'),
			vmid: vmid
				.optional()
				.describe('Id for it. The next free one if left out'),
			os_type: z
				.enum([
					'l26',
					'win11',
					'win10',
					'win8',
					'win7',
					'l24',
					'solaris',
					'other',
				])
				.optional()
				.describe('System in it. l26 is Linux, also if left out'),
			cpu_type: cpuType
				.optional()
				.describe(
					'Processor model that it sees. x86-64-v2-AES if left out. host is the fastest, and ties it to this kind of processor',
				),
			uefi: z
				.boolean()
				.optional()
				.describe('true starts it with UEFI, which Windows 11 needs'),
			secure_boot: z
				.boolean()
				.optional()
				.describe('true starts only signed systems. It needs uefi'),
			tpm: z
				.boolean()
				.optional()
				.describe('true adds a TPM 2.0, which Windows 11 needs'),
			cloud_init: cloudInit
				.optional()
				.describe(
					'Sets up the system at its first start. Only images with cloud-init know this',
				),
			guest_agent: z
				.boolean()
				.optional()
				.describe('true if the QEMU guest agent is in the system, or will be'),
			start_at_boot: z
				.boolean()
				.optional()
				.describe(
					'Whether it starts together with the node. false if left out',
				),
			start: z
				.boolean()
				.optional()
				.describe('true starts it right away. false if left out'),
			tags: z.array(tag).min(1).max(50).optional().describe('Tags'),
			pool: pool.optional().describe('Pool to put it into, from pools.list'),
			description: z.string().max(8000).optional().describe('Notes'),
		})
		.refine(
			({ disk_gb, image }) => (disk_gb === undefined) !== (image === undefined),
			'Give disk_gb or image',
		)
		.refine(
			({ secure_boot, uefi }) => !secure_boot || uefi,
			'secure_boot needs uefi',
		)
		.refine(
			({ vlan, bridge }) => vlan === undefined || bridge !== undefined,
			'vlan needs bridge',
		)
		.refine(
			({ cloud_init: { ipv4, gateway4, ipv6, gateway6 } = {} }) =>
				(gateway4 === undefined || (ipv4 !== undefined && ipv4 !== 'dhcp')) &&
				(gateway6 === undefined ||
					(ipv6 !== undefined && !['auto', 'dhcp'].includes(ipv6))),
			'A gateway goes with a fixed address',
		),
	'backups.restore': z.strictObject({
		file_id: file.describe('Backup, from backups.list'),
		overwrite: z
			.boolean()
			.describe(
				'true DELETES THE PRESENT GUEST with this vmid and all its disks first. false makes a new guest',
			),
		vmid: vmid
			.optional()
			.describe(
				'Id for the new guest, or the guest to overwrite. The next free one if left out, for a new guest',
			),
		guest_name: presentName
			.optional()
			.describe(
				'Present name of the guest to overwrite, to make sure that it is the right one. The backup has to be of a guest with the same name',
			),
		privileged: z
			.literal(true)
			.optional()
			.describe(
				'true says that the backup is of a privileged container, whose root is ROOT ON THE NODE TOO, if it breaks out. Needed for such a backup',
			),
		storage: storage
			.optional()
			.describe(
				'Storage for the disks. A container needs it. The storages in the backup if left out',
			),
		new_mac_addresses: z
			.boolean()
			.optional()
			.describe(
				'Whether the network cards get new addresses. If left out, they do when the original guest is still there',
			),
		start: z
			.boolean()
			.optional()
			.describe(
				'true starts it afterwards. false if left out. Not while the original runs',
			),
		node: node
			.optional()
			.describe(
				'Node for a new guest. Needed when several can reach the backup, otherwise the one where it is',
			),
	}),
	'guests.delete': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		remove_from_jobs: z
			.boolean()
			.optional()
			.describe(
				'true also takes it out of backup jobs, replication and high availability. A backup job for this guest alone is deleted then',
			),
	}),
	'guests.getFirewall': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.addFirewallRule': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		direction: z
			.enum(['in', 'out'])
			.describe('in is traffic to the guest, out is traffic from it'),
		action: z
			.enum(['ACCEPT', 'DROP', 'REJECT'])
			.describe('What happens to it. REJECT says no, DROP says nothing'),
		enabled: z
			.boolean()
			.describe('Whether the rule counts. false only keeps it for later'),
		macro: word
			.optional()
			.describe(
				'Name of a ready rule, such as SSH, HTTPS or Ping. It sets the protocol and the port',
			),
		source: place
			.optional()
			.describe(
				'Where it comes from: an address, a subnet, a range, or the name of an alias or IP set',
			),
		destination: place.optional().describe('Where it goes to'),
		protocol: word.optional().describe('Such as tcp, udp or icmp'),
		source_port: ports
			.optional()
			.describe('Port it comes from. It needs protocol tcp or udp'),
		destination_port: ports
			.optional()
			.describe('Port it goes to, such as 443. It needs protocol tcp or udp'),
		icmp_type: word
			.optional()
			.describe('Such as echo-request. It needs protocol icmp'),
		network: cardSlot
			.optional()
			.describe('Only for this network card, such as net0'),
		log: z
			.enum([
				'nolog',
				'emerg',
				'alert',
				'crit',
				'err',
				'warning',
				'notice',
				'info',
				'debug',
			])
			.optional()
			.describe('How loud the log is about it. nolog if left out'),
		comment: line.optional().describe('Note'),
	}),
	'guests.updateFirewallRule': z
		.strictObject({
			vmid: vmid.describe(
				'Id of the virtual machine or container, from guests.list',
			),
			position: segment.describe(
				'Place of the rule, from guests.getFirewall. The first one is 0',
			),
			digest: z
				.string()
				.regex(/^[0-9a-f]{40,64}$/)
				.describe(
					'digest from guests.getFirewall. It makes sure that the rules are still those you saw',
				),
			direction: z
				.enum(['in', 'out'])
				.optional()
				.describe('in is traffic to the guest, out is traffic from it'),
			action: z
				.enum(['ACCEPT', 'DROP', 'REJECT'])
				.optional()
				.describe('What happens to it. REJECT says no, DROP says nothing'),
			enabled: z
				.boolean()
				.optional()
				.describe('Whether the rule counts. false only keeps it for later'),
			macro: word
				.nullable()
				.optional()
				.describe(
					'Name of a ready rule, such as SSH, HTTPS or Ping. It sets the protocol and the port',
				),
			source: place
				.nullable()
				.optional()
				.describe(
					'Where it comes from: an address, a subnet, a range, or the name of an alias or IP set',
				),
			destination: place.nullable().optional().describe('Where it goes to'),
			protocol: word.nullable().optional().describe('Such as tcp, udp or icmp'),
			source_port: ports
				.nullable()
				.optional()
				.describe('Port it comes from. It needs protocol tcp or udp'),
			destination_port: ports
				.nullable()
				.optional()
				.describe('Port it goes to, such as 443. It needs protocol tcp or udp'),
			icmp_type: word
				.nullable()
				.optional()
				.describe('Such as echo-request. It needs protocol icmp'),
			network: cardSlot
				.nullable()
				.optional()
				.describe('Only for this network card, such as net0'),
			comment: line.nullable().optional().describe('Note'),
			log: z
				.enum([
					'nolog',
					'emerg',
					'alert',
					'crit',
					'err',
					'warning',
					'notice',
					'info',
					'debug',
				])
				.optional()
				.describe('How loud the log is about it'),
			move_to: z
				.number()
				.int()
				.min(0)
				.max(10000)
				.optional()
				.describe('New place of the rule. The first one is 0'),
		})
		.refine(
			({ vmid: _0, position: _1, digest: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'guests.deleteFirewallRule': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		position: segment.describe(
			'Place of the rule, from guests.getFirewall. The first one is 0',
		),
		digest: z
			.string()
			.regex(/^[0-9a-f]{40,64}$/)
			.describe(
				'digest from guests.getFirewall. It makes sure that the rules are still those you saw',
			),
	}),
	'guests.setFirewall': z
		.strictObject({
			vmid: vmid.describe(
				'Id of the virtual machine or container, from guests.list',
			),
			guest_name: presentName.describe(
				'Name of the guest as guests.list shows it, to make sure that it is the right one',
			),
			enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the firewall of this guest works. It also has to be on for the whole cluster, and for each card',
				),
			policy_in: z
				.enum(['ACCEPT', 'DROP', 'REJECT'])
				.optional()
				.describe('What happens to incoming traffic that fits no rule'),
			policy_out: z
				.enum(['ACCEPT', 'DROP', 'REJECT'])
				.optional()
				.describe('What happens to outgoing traffic that fits no rule'),
			mac_filter: z
				.boolean()
				.optional()
				.describe('Whether the guest may only use its own hardware address'),
			ip_filter: z
				.boolean()
				.optional()
				.describe('Whether the guest may only use its own IP addresses'),
			dhcp: z.boolean().optional().describe('Whether DHCP is let through'),
			log_level_in: z
				.enum([
					'nolog',
					'emerg',
					'alert',
					'crit',
					'err',
					'warning',
					'notice',
					'info',
					'debug',
				])
				.optional()
				.describe('How loud the log is about incoming traffic'),
			log_level_out: z
				.enum([
					'nolog',
					'emerg',
					'alert',
					'crit',
					'err',
					'warning',
					'notice',
					'info',
					'debug',
				])
				.optional()
				.describe('How loud the log is about outgoing traffic'),
		})
		.refine(
			({ vmid: _0, guest_name: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'vms.getGuestInfo': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.getAddresses': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'vms.runCommand': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		command: z
			.array(z.string().max(20_000))
			.min(1)
			.max(100)
			.describe(
				'The program and each of its arguments on its own. For pipes and the like, use a shell: ["/bin/sh", "-c", "df -h | head"]',
			),
		input: z
			.string()
			.max(60_000)
			.optional()
			.describe('Text that the program reads from its input'),
	}),
	'vms.getCommandResult': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		pid: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('pid from vms.runCommand'),
	}),
	'guests.getMetrics': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		period: z
			.enum(['hour', 'day', 'week', 'month', 'year'])
			.describe('How far back'),
		highest: z
			.boolean()
			.optional()
			.describe(
				'true gives the highest value of each stretch of time, not the mean',
			),
	}),
	'guests.getConfig': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.updateSettings': z
		.strictObject({
			vmid: vmid.describe(
				'Id of the virtual machine or container, from guests.list',
			),
			guest_name: presentName.describe(
				'Name of the guest as guests.list shows it, to make sure that it is the right one',
			),
			name: guestName.optional().describe('New name'),
			description: z
				.string()
				.max(8000)
				.optional()
				.describe('Notes. An empty text takes them away'),
			tags: z
				.array(tag)
				.max(50)
				.optional()
				.describe(
					'Tags, in the place of the present ones. An empty list takes them away',
				),
			cores: z
				.number()
				.int()
				.min(1)
				.max(1024)
				.optional()
				.describe(
					'Processor cores. For a virtual machine these are for each socket',
				),
			memory_mb: z
				.number()
				.int()
				.min(16)
				.max(16777216)
				.optional()
				.describe('Memory in MB'),
			start_at_boot: z
				.boolean()
				.optional()
				.describe('Whether it starts together with the node'),
			protection: z
				.boolean()
				.optional()
				.describe('true guards it and its disks against deleting'),
			startup: startup
				.nullable()
				.optional()
				.describe('Order in which guests start and stop. null takes it away'),
			cpu_limit: z
				.number()
				.min(0)
				.max(128)
				.nullable()
				.optional()
				.describe(
					'Most processor time, in cores. 0 or null is without a limit',
				),
			cpu_weight: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.nullable()
				.optional()
				.describe('Share of processor time when all want some. 100 is usual'),
			sockets: z
				.number()
				.int()
				.min(1)
				.max(4)
				.optional()
				.describe('Processor sockets of a virtual machine'),
			cpu_type: cpuType
				.optional()
				.describe(
					'Processor model that a virtual machine sees, such as host. The wrong one stops its system from starting',
				),
			min_memory_mb: z
				.number()
				.int()
				.min(0)
				.max(16777216)
				.nullable()
				.optional()
				.describe(
					'Memory in MB that a virtual machine always keeps, when others need some. 0 takes this away',
				),
			os_type: z
				.enum([
					'l26',
					'win11',
					'win10',
					'win8',
					'win7',
					'l24',
					'solaris',
					'other',
				])
				.optional()
				.describe('System in a virtual machine. l26 is Linux'),
			guest_agent: z
				.boolean()
				.optional()
				.describe(
					'Whether Proxmox VE talks to the QEMU guest agent in a virtual machine',
				),
			boot_order: z
				.array(bootSlot)
				.min(1)
				.max(20)
				.optional()
				.describe(
					'What a virtual machine starts from, the first one first. Others are left out',
				),
			swap_mb: z
				.number()
				.int()
				.min(0)
				.max(16777216)
				.optional()
				.describe('Swap of a container, in MB'),
			search_domain: domain
				.nullable()
				.optional()
				.describe('Domain for short names in a container'),
			dns_servers: z
				.array(ip)
				.max(3)
				.optional()
				.describe(
					'Name servers of a container. An empty list goes back to those of the node',
				),
		})
		.refine(
			({ vmid: _0, guest_name: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'guests.addDisk': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		storage: storage.describe('Storage for it, from storages.list'),
		size_gb: z.number().int().min(1).max(131072).describe('Size in GB'),
		mount_path: mountPath
			.optional()
			.describe(
				'Folder where a container shows it. Only for containers, which need it',
			),
		bus: z
			.enum(['scsi', 'virtio', 'sata', 'ide'])
			.optional()
			.describe(
				'How a virtual machine sees it. scsi if left out. ide and sata need a restart',
			),
		in_backups: z
			.boolean()
			.optional()
			.describe('Whether backups hold it. true if left out'),
	}),
	'guests.detachDisk': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		slot: diskSlot.describe('Place of the disk, from guests.getConfig'),
	}),
	'vms.setCdrom': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		iso: file
			.nullable()
			.describe(
				'ISO image, from storages.listContent with kind iso. null takes the present one out',
			),
		slot: driveSlot
			.optional()
			.describe('Drive, from guests.getConfig. The first one if left out'),
	}),
	'guests.setNetwork': z
		.strictObject({
			vmid: vmid.describe(
				'Id of the virtual machine or container, from guests.list',
			),
			guest_name: presentName.describe(
				'Name of the guest as guests.list shows it, to make sure that it is the right one',
			),
			slot: cardSlot
				.optional()
				.describe('Card to change, such as net0. A new card if left out'),
			bridge: bridge
				.optional()
				.describe('Bridge that it is connected to, from nodes.listNetworks'),
			vlan: vlan.nullable().optional().describe('VLAN. null takes it away'),
			firewall: z
				.boolean()
				.optional()
				.describe(
					'Whether the firewall of the guest looks at this card. true for a new card if left out',
				),
			connected: z.boolean().optional().describe('false pulls the cable'),
			model: z
				.enum(['virtio', 'e1000', 'e1000e', 'rtl8139', 'vmxnet3'])
				.optional()
				.describe(
					'Kind of card. Another one than virtio is for systems without its driver. Only for virtual machines',
				),
			mac: mac
				.optional()
				.describe('Hardware address. One is made up if left out'),
			name: z
				.string()
				.regex(/^[a-z][a-z0-9_.-]{0,14}$/)
				.optional()
				.describe('Name of the card in a container'),
			ipv4: ipv4
				.nullable()
				.optional()
				.describe(
					'Address of a container: dhcp, manual or one such as 192.168.1.50/24',
				),
			gateway4: z
				.ipv4()
				.nullable()
				.optional()
				.describe('Gateway of a container for ipv4'),
			ipv6: ipv6
				.nullable()
				.optional()
				.describe(
					'Address of a container: auto, dhcp, manual or one such as 2001:db8::50/64',
				),
			gateway6: z
				.ipv6()
				.nullable()
				.optional()
				.describe('Gateway of a container for ipv6'),
		})
		.refine(
			({ vmid: _0, slot: _1, guest_name: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'vms.setCloudInit': z
		.strictObject({
			vmid: vmid.describe(
				'Id of the virtual machine or container, from guests.list',
			),
			guest_name: presentName.describe(
				'Name of the guest as guests.list shows it, to make sure that it is the right one',
			),
			user: loginName
				.nullable()
				.optional()
				.describe(
					'Name to sign in with. null goes back to the usual one of the image',
				),
			password: password
				.optional()
				.describe('Password of this user. Keys are safer'),
			ssh_keys: z
				.array(sshKey)
				.max(50)
				.optional()
				.describe(
					'Public SSH keys of those who may sign in, in the place of the present ones. An empty list takes them away',
				),
			ipv4: cloudIpv4
				.optional()
				.describe(
					'dhcp, or an address such as 192.168.1.50/24. All four values about addresses take the place of the present ones together',
				),
			gateway4: z.ipv4().optional().describe('Gateway for ipv4'),
			ipv6: cloudIpv6
				.optional()
				.describe('auto, dhcp or an address such as 2001:db8::50/64'),
			gateway6: z.ipv6().optional().describe('Gateway for ipv6'),
			dns_servers: z
				.array(ip)
				.max(3)
				.optional()
				.describe(
					'Name servers, in the place of the present ones. An empty list goes back to those of the node',
				),
			search_domain: domain
				.nullable()
				.optional()
				.describe('Domain for short names'),
			upgrade_packages: z
				.boolean()
				.optional()
				.describe('Whether the system installs its updates at the first start'),
			drive_storage: storage
				.optional()
				.describe(
					'Storage for the drive that hands all this over, for a virtual machine that has none yet',
				),
		})
		.refine(
			({ vmid: _0, guest_name: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			({ ipv4, gateway4, ipv6, gateway6 }) =>
				(gateway4 === undefined || (ipv4 !== undefined && ipv4 !== 'dhcp')) &&
				(gateway6 === undefined ||
					(ipv6 !== undefined && !['auto', 'dhcp'].includes(ipv6))),
			'A gateway goes with a fixed address',
		),
	'guests.get': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.start': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.stop': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
	}),
	'vms.reset': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
	}),
	'guests.shutdown': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		timeout_seconds: z
			.number()
			.int()
			.min(1)
			.max(3600)
			.optional()
			.describe(
				'How long the guest may take, in seconds. 180 for a virtual machine and 60 for a container if left out',
			),
		force_after_timeout: z
			.boolean()
			.optional()
			.describe(
				'true cuts the power when the time is over. false leaves it running then',
			),
	}),
	'guests.reboot': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		timeout_seconds: z
			.number()
			.int()
			.min(1)
			.max(3600)
			.optional()
			.describe(
				'How long the guest may take, in seconds. 180 for a virtual machine and 60 for a container if left out',
			),
	}),
	'vms.suspend': z
		.strictObject({
			vmid: vmid.describe(
				'Id of the virtual machine or container, from guests.list',
			),
			guest_name: presentName.describe(
				'Name of the guest as guests.list shows it, to make sure that it is the right one',
			),
			to_disk: z
				.boolean()
				.optional()
				.describe(
					'true saves the memory to a disk and switches the machine off. false only pauses it, also if left out',
				),
			storage: storage
				.optional()
				.describe('Storage for the memory, with to_disk'),
		})
		.refine(
			({ to_disk, storage: place }) => place === undefined || to_disk,
			'storage goes with to_disk',
		),
	'vms.resume': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.clone': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		name: guestName.describe('Name of the new guest'),
		new_vmid: vmid
			.optional()
			.describe('Id for it. The next free one if left out'),
		snapshot: snapshot
			.optional()
			.describe('Copies this snapshot, and not the present state'),
		full_copy: z
			.boolean()
			.optional()
			.describe(
				'false makes a small copy that needs its template for ever. Only a template can have those, and they are its default',
			),
		storage: storage
			.optional()
			.describe('Storage for the disks. That of the original if left out'),
		target_node: node
			.optional()
			.describe(
				'Node for it. That of the original if left out, and for local disks',
			),
		pool: pool.optional().describe('Pool to put it into, from pools.list'),
		description: z.string().max(8000).optional().describe('Notes'),
	}),
	'guests.moveDisk': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		slot: movableSlot.describe('Place of the disk, from guests.getConfig'),
		storage: storage.describe('Storage to move it to'),
		delete_original: z
			.boolean()
			.optional()
			.describe(
				'true deletes the old copy after the move. false keeps it as an unused disk, also if left out',
			),
	}),
	'guests.migrate': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		target_node: node.describe('Node to move it to, from nodes.list'),
		while_running: z
			.boolean()
			.optional()
			.describe(
				'true also moves a guest that runs. A virtual machine goes on meanwhile, a container is started again',
			),
		target_storage: storage
			.optional()
			.describe('Storage there, if the present one is not there'),
	}),
	'guests.resizeDisk': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		slot: diskSlot.describe('Place of the disk, from guests.getConfig'),
		size_gb: z
			.number()
			.int()
			.min(1)
			.max(131072)
			.describe('New size in GB, which has to be larger'),
	}),
	'guests.listSnapshots': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
	}),
	'guests.createSnapshot': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		snapshot: snapshot.describe('Name'),
		description: z.string().max(8000).optional().describe('Notes'),
		with_memory: z
			.boolean()
			.optional()
			.describe(
				'true also keeps the memory of a running virtual machine, so it goes on from there. It takes longer',
			),
	}),
	'guests.deleteSnapshot': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		snapshot: snapshot.describe(
			'Name of the snapshot, from guests.listSnapshots',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
	}),
	'guests.rollbackSnapshot': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		snapshot: snapshot.describe(
			'Name of the snapshot, from guests.listSnapshots',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		start: z
			.boolean()
			.optional()
			.describe(
				'true starts the guest afterwards. With the memory kept, it runs in any case',
			),
	}),
	'guests.convertToTemplate': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
	}),
	'containers.create': z
		.strictObject({
			name: guestName.describe('Name'),
			template: file.describe(
				'Template to make it from, from storages.listContent with kind template. It has to be for the processor of the node, mostly amd64',
			),
			storage: storage.describe('Storage for its disk, from storages.list'),
			disk_gb: z
				.number()
				.int()
				.min(1)
				.max(131072)
				.describe('Size of its disk in GB'),
			cores: z.number().int().min(1).max(1024).describe('Processor cores'),
			memory_mb: z
				.number()
				.int()
				.min(16)
				.max(16777216)
				.describe('Memory in MB'),
			swap_mb: z
				.number()
				.int()
				.min(0)
				.max(16777216)
				.optional()
				.describe('Swap in MB, 512 if left out'),
			bridge: bridge
				.optional()
				.describe(
					'Bridge for its network card, from nodes.listNetworks. Without it there is no card',
				),
			vlan: vlan.optional().describe('VLAN'),
			firewall: z
				.boolean()
				.optional()
				.describe(
					'Whether the firewall of the guest looks at this card. true if left out',
				),
			ipv4: ipv4
				.optional()
				.describe(
					'dhcp, manual or an address such as 192.168.1.50/24. dhcp if left out',
				),
			gateway4: z.ipv4().optional().describe('Gateway for ipv4'),
			ipv6: ipv6
				.optional()
				.describe('auto, dhcp, manual or an address such as 2001:db8::50/64'),
			gateway6: z.ipv6().optional().describe('Gateway for ipv6'),
			dns_servers: z
				.array(ip)
				.min(1)
				.max(3)
				.optional()
				.describe('Name servers. Those of the node if left out'),
			search_domain: domain.optional().describe('Domain for short names'),
			password: password
				.optional()
				.describe(
					'Password of root. Without it and ssh_keys, only the console in the browser gets in',
				),
			ssh_keys: z
				.array(sshKey)
				.min(1)
				.max(50)
				.optional()
				.describe('Public SSH keys of those who may sign in as root'),
			nesting: z
				.boolean()
				.optional()
				.describe(
					'true lets it run containers itself, such as Docker, and new versions of systemd',
				),
			node: node
				.optional()
				.describe('Name of the node. The only one if left out'),
			vmid: vmid
				.optional()
				.describe('Id for it. The next free one if left out'),
			start_at_boot: z
				.boolean()
				.optional()
				.describe(
					'Whether it starts together with the node. false if left out',
				),
			start: z
				.boolean()
				.optional()
				.describe('true starts it right away. false if left out'),
			tags: z.array(tag).min(1).max(50).optional().describe('Tags'),
			pool: pool.optional().describe('Pool to put it into, from pools.list'),
			description: z.string().max(8000).optional().describe('Notes'),
		})
		.refine(
			({ bridge, vlan, ipv4, ipv6 }) =>
				bridge !== undefined ||
				[vlan, ipv4, ipv6].every((value) => value === undefined),
			'vlan, ipv4 and ipv6 need bridge',
		)
		.refine(
			({ ipv4, gateway4, ipv6, gateway6 }) =>
				(gateway4 === undefined || ipv4?.includes('/')) &&
				(gateway6 === undefined || ipv6?.includes('/')),
			'A gateway goes with a fixed address',
		),
	'guests.removeNetwork': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		guest_name: presentName.describe(
			'Name of the guest as guests.list shows it, to make sure that it is the right one',
		),
		slot: cardSlot.describe('Card, from guests.getConfig'),
	}),
	'guests.attachDisk': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		unused_slot: unusedSlot.describe('Unused disk, from guests.getConfig'),
		mount_path: mountPath
			.optional()
			.describe(
				'Folder where a container shows it. Only for containers, which need it',
			),
		bus: z
			.enum(['scsi', 'virtio', 'sata', 'ide'])
			.optional()
			.describe('How a virtual machine sees it. scsi if left out'),
		in_backups: z
			.boolean()
			.optional()
			.describe('Whether backups hold it. true if left out'),
	}),
	'guests.deleteUnusedDisk': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		slot: unusedSlot.describe('Unused disk, from guests.getConfig'),
		volume: file.describe(
			'Its volume, from guests.getConfig, to make sure that it is the right one',
		),
	}),
	'backups.create': z.strictObject({
		vmid: vmid.describe(
			'Id of the virtual machine or container, from guests.list',
		),
		storage: storage.describe(
			'Storage for it, from storages.list with takes backup',
		),
		mode: z
			.enum(['snapshot', 'suspend', 'stop'])
			.optional()
			.describe(
				'snapshot lets the guest run, suspend pauses it, stop shuts it down for the start of the backup. snapshot if left out. A container on a storage without snapshots is paused for a moment in any case',
			),
		compression: z
			.enum(['zstd', 'gzip', 'lzo', 'none'])
			.optional()
			.describe('zstd if left out'),
		protected: z
			.boolean()
			.optional()
			.describe('true guards it against deleting'),
		notes: z.string().min(1).max(500).optional().describe('Notes'),
	}),
	'backups.getConfig': z.strictObject({
		file_id: file.describe('Backup, from backups.list'),
		node: node
			.optional()
			.describe(
				'Node where the backup is, if each node has a storage of this name',
			),
	}),
	'nodes.listServices': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.listNetworks': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'tasks.list': z.strictObject({
		node: node
			.optional()
			.describe('Only this node. All nodes that are online if left out'),
		vmid: vmid.optional().describe('Only tasks of this guest'),
		state: z
			.enum(['running', 'ok', 'warnings', 'failed'])
			.optional()
			.describe('Only those that run, or ended like this'),
		kind: word
			.optional()
			.describe(
				'Only this kind, such as qmstart, vzstart, vzdump, qmclone or download',
			),
		user: z
			.string()
			.min(1)
			.max(100)
			.regex(/^[^\s\p{Cc}]+$/u)
			.optional()
			.describe('Only what this user started, such as root@pam'),
		since: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only those that began after this time'),
		until: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only those that began before this time'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most tasks to give, 50 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'tasks.stop': z.strictObject({
		task_id: taskId.describe(
			'Id of the task, from tasks.list or from the answer of a change',
		),
	}),
	'tasks.readLog': z.strictObject({
		task_id: taskId.describe(
			'Id of the task, from tasks.list or from the answer of a change',
		),
		lines: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many of the last lines to give, 100 if left out'),
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only lines with this text, among the last 5000'),
	}),
	'tasks.get': z.strictObject({
		task_id: taskId.describe(
			'Id of the task, from tasks.list or from the answer of a change',
		),
	}),
	'backups.list': z.strictObject({
		vmid: vmid.optional().describe('Only backups of this guest'),
		storage: storage.optional().describe('Only this storage'),
		node: node.optional().describe('Only storages of this node'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most backups to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'storages.listContent': z.strictObject({
		storage: storage.describe('Storage, from storages.list'),
		node: node
			.optional()
			.describe('Node, if each node has a storage of this name'),
		kind: z
			.enum([
				'iso',
				'template',
				'image',
				'backup',
				'vm_disk',
				'container_disk',
				'snippet',
			])
			.optional()
			.describe('Only this kind'),
		vmid: vmid.optional().describe('Only what belongs to this guest'),
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in the id or the notes'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most files to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'backups.update': z
		.strictObject({
			file_id: file.describe('Id of the backup, from backups.list'),
			notes: z
				.string()
				.max(8000)
				.optional()
				.describe('Notes. An empty text takes them away'),
			protected: z
				.boolean()
				.optional()
				.describe('true guards it against deleting, also by backup jobs'),
			node: node
				.optional()
				.describe(
					'Node where the backup is, if each node has a storage of this name',
				),
		})
		.refine(
			({ file_id: _0, node: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'backups.delete': z.strictObject({
		file_id: file.describe('Id of the backup, from backups.list'),
		node: node
			.optional()
			.describe(
				'Node where the backup is, if each node has a storage of this name',
			),
	}),
	'storages.deleteFile': z.strictObject({
		file_id: file.describe('Id of the file, from storages.listContent'),
		node: node
			.optional()
			.describe(
				'Node where the file is, if each node has a storage of this name',
			),
	}),
	'storages.downloadFromUrl': z
		.strictObject({
			storage: storage.describe('Storage, from storages.list'),
			url: link.describe(
				'Address of the file. One with http:// needs a checksum',
			),
			kind: z
				.enum(['iso', 'template', 'image'])
				.describe(
					'iso ends in .iso or .img, template in .tar.gz, .tar.xz or .tar.zst, image in .qcow2, .raw, .vmdk or .ova',
				),
			file_name: fileName.describe(
				'Name for it in the storage, with its ending',
			),
			checksum: z
				.string()
				.regex(/^[0-9A-Fa-f]{32,128}$/)
				.optional()
				.describe(
					'Checksum that the file must have. It goes with checksum_algorithm',
				),
			checksum_algorithm: z
				.enum(['md5', 'sha1', 'sha224', 'sha256', 'sha384', 'sha512'])
				.optional()
				.describe('Kind of checksum'),
			compression: z
				.enum(['gz', 'lzo', 'zst', 'bz2'])
				.optional()
				.describe('Unpacks an ISO image that is packed like this'),
			node: node
				.optional()
				.describe(
					'Node that downloads it, if each node has a storage of this name',
				),
		})
		.refine(
			({ kind, file_name }) =>
				({
					iso: /\.(?:iso|img)$/i,
					template: /\.tar\.(?:gz|xz|zst|bz2)$/i,
					image: /\.(?:qcow2|raw|vmdk|ova)$/i,
				})[kind].test(file_name),
			'The ending of file_name does not go with this kind',
		)
		.refine(
			({ checksum, checksum_algorithm }) =>
				(checksum === undefined) === (checksum_algorithm === undefined),
			'checksum and checksum_algorithm go together',
		)
		.refine(
			({ url, checksum }) => url.startsWith('https:') || checksum !== undefined,
			'An address with http:// needs a checksum',
		)
		.refine(
			({ kind, compression }) => compression === undefined || kind === 'iso',
			'compression is for ISO images',
		),
	'nodes.listDisks': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.getDiskHealth': z.strictObject({
		disk: device.describe('Disk, from nodes.listDisks'),
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.listUpdates': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only packages with this text in the name or the title'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most updates to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'nodes.refreshUpdates': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.listCertificates': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.getStatus': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.getMetrics': z.strictObject({
		period: z
			.enum(['hour', 'day', 'week', 'month', 'year'])
			.describe('How far back'),
		highest: z
			.boolean()
			.optional()
			.describe(
				'true gives the highest value of each stretch of time, not the mean',
			),
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
	}),
	'nodes.readLog': z.strictObject({
		node: node
			.optional()
			.describe('Name of the node. The only one if left out'),
		lines: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many of the last lines to give, 100 if left out'),
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Only lines with this text, among the last 5000 or those of the time given',
			),
		program: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Only lines of this program, such as pvedaemon, kernel or sshd',
			),
		since: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only from this time on'),
		until: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only up to this time'),
	}),
	'storages.listTemplates': z.strictObject({
		node: node
			.optional()
			.describe('Node that is asked. The only one if left out'),
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in the name or the description'),
		section: z
			.enum(['system', 'turnkeylinux', 'mail'])
			.optional()
			.describe('system has plain systems, turnkeylinux ready servers'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most templates to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'storages.downloadTemplate': z.strictObject({
		template: fileName.describe(
			'Name of the template, from storages.listTemplates. Its architecture has to be that of the node, mostly amd64',
		),
		storage: storage.describe(
			'Storage that takes templates, from storages.list',
		),
		node: node
			.optional()
			.describe(
				'Node that downloads it, if each node has a storage of this name',
			),
	}),
	'pools.list': z.strictObject({}),
	'pools.get': z.strictObject({
		pool: pool.describe('Name of the pool, from pools.list'),
	}),
	'account.get': z.strictObject({}),
};

export const proxmoxEndpointOutputSchemas = {
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({
				user: text.nullish(),
				comment: text.nullish(),
				enabled: flag.nullish(),
				groups: z.array(open).nullish(),
				tokens: z
					.array(
						z.looseObject({
							name: text.nullish(),
							own_permissions: flag.nullish(),
						}),
					)
					.nullish(),
				email: text.nullish(),
			}),
		),
	}),
	'backupJobs.list': z.looseObject({
		jobs: z.array(
			z.looseObject({
				job_id: text.nullish(),
				enabled: flag.nullish(),
				schedule: text.nullish(),
				next_run_at: text.nullish(),
				guests: text.nullish(),
				vmids: z.array(count).nullish(),
				node: text.nullish(),
				storage: text.nullish(),
				mode: text.nullish(),
				keep: z
					.looseObject({ last: count.nullish(), weekly: count.nullish() })
					.nullish(),
				comment: text.nullish(),
			}),
		),
	}),
	'backupJobs.create': z.looseObject({
		job_id: text.nullish(),
		enabled: flag.nullish(),
		schedule: text.nullish(),
		next_run_at: text.nullish(),
		guests: text.nullish(),
		storage: text.nullish(),
		mode: text.nullish(),
		keep: z
			.looseObject({
				last: count.nullish(),
				weekly: count.nullish(),
				hourly: count.nullish(),
				daily: count.nullish(),
				monthly: count.nullish(),
				yearly: count.nullish(),
			})
			.nullish(),
		changed: flag,
		except_vmids: z.array(count).nullish(),
		vmids: z.array(count).nullish(),
		node: text.nullish(),
		comment: text.nullish(),
		pool: text.nullish(),
	}),
	'backupJobs.update': z.looseObject({
		job_id: text.nullish(),
		enabled: flag.nullish(),
		schedule: text.nullish(),
		next_run_at: text.nullish(),
		guests: text.nullish(),
		except_vmids: z.array(count).nullish(),
		storage: text.nullish(),
		mode: text.nullish(),
		keep: z
			.looseObject({ all: flag.nullish(), last: count.nullish() })
			.nullish(),
		changed: flag,
		vmids: z.array(count).nullish(),
	}),
	'backupJobs.delete': z.looseObject({
		job_id: text.nullish(),
		enabled: flag.nullish(),
		schedule: text.nullish(),
		guests: text.nullish(),
		except_vmids: z.array(count).nullish(),
		storage: text.nullish(),
		mode: text.nullish(),
		keep: z
			.looseObject({
				last: count.nullish(),
				hourly: count.nullish(),
				daily: count.nullish(),
				weekly: count.nullish(),
				monthly: count.nullish(),
				yearly: count.nullish(),
			})
			.nullish(),
		changed: flag,
	}),
	'backupJobs.listUncoveredGuests': z.looseObject({
		guests: z.array(
			z.looseObject({
				vmid: count.nullish(),
				name: text.nullish(),
				kind: text.nullish(),
			}),
		),
	}),
	'ha.getStatus': z.looseObject({
		has_majority: flag.nullish(),
		nodes: z.array(open).nullish(),
		guests: z.array(open).nullish(),
	}),
	'guests.list': z.looseObject({
		total: count.nullish(),
		guests: z.array(
			z.looseObject({
				vmid: count.nullish(),
				name: text.nullish(),
				kind: text.nullish(),
				node: text.nullish(),
				status: text.nullish(),
				template: flag.nullish(),
				tags: z.array(text).nullish(),
				pool: text.nullish(),
				cores: count.nullish(),
				cpu_percent: count.nullish(),
				memory_used_bytes: count.nullish(),
				memory_total_bytes: count.nullish(),
				disk_total_bytes: count.nullish(),
				uptime_seconds: count.nullish(),
			}),
		),
	}),
	'storages.list': z.looseObject({
		storages: z.array(
			z.looseObject({
				storage: text.nullish(),
				node: text.nullish(),
				type: text.nullish(),
				shared: flag.nullish(),
				available: flag.nullish(),
				takes: z.array(text).nullish(),
				used_bytes: count.nullish(),
				total_bytes: count.nullish(),
			}),
		),
	}),
	'cluster.getStatus': z.looseObject({
		cluster: text.nullish(),
		has_majority: flag.nullish(),
		nodes: z
			.array(
				z.looseObject({
					node: text.nullish(),
					online: flag.nullish(),
					address: text.nullish(),
					answers_here: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'nodes.list': z.looseObject({
		nodes: z.array(
			z.looseObject({
				node: text.nullish(),
				status: text.nullish(),
				cores: count.nullish(),
				cpu_percent: count.nullish(),
				memory_used_bytes: count.nullish(),
				memory_total_bytes: count.nullish(),
				disk_used_bytes: count.nullish(),
				disk_total_bytes: count.nullish(),
				uptime_seconds: count.nullish(),
			}),
		),
	}),
	'vms.create': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		status: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'backups.restore': z.looseObject({
		vmid: count.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		backup_of: count.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		start_at_boot: flag.nullish(),
	}),
	'guests.delete': z.looseObject({
		vmid: count.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
		name: text.nullish(),
	}),
	'guests.getFirewall': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		enabled: flag.nullish(),
		cluster_enabled: flag.nullish(),
		networks_without_firewall: z.array(open).nullish(),
		policy_in: text.nullish(),
		policy_out: text.nullish(),
		mac_filter: flag.nullish(),
		ip_filter: flag.nullish(),
		dhcp: flag.nullish(),
		log_level_in: text.nullish(),
		log_level_out: text.nullish(),
		digest: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					position: count.nullish(),
					enabled: flag.nullish(),
					direction: text.nullish(),
					action: text.nullish(),
					protocol: text.nullish(),
					icmp_type: text.nullish(),
					macro: text.nullish(),
					network: text.nullish(),
					source: text.nullish(),
					destination: text.nullish(),
					source_port: text.nullish(),
					destination_port: text.nullish(),
					log: text.nullish(),
					comment: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'guests.addFirewallRule': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		enabled: flag.nullish(),
		cluster_enabled: flag.nullish(),
		networks_without_firewall: z.array(open).nullish(),
		policy_in: text.nullish(),
		policy_out: text.nullish(),
		mac_filter: flag.nullish(),
		ip_filter: flag.nullish(),
		dhcp: flag.nullish(),
		digest: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					position: count.nullish(),
					enabled: flag.nullish(),
					direction: text.nullish(),
					action: text.nullish(),
					macro: text.nullish(),
					protocol: text.nullish(),
					icmp_type: text.nullish(),
					network: text.nullish(),
					source: text.nullish(),
					destination: text.nullish(),
					source_port: text.nullish(),
					destination_port: text.nullish(),
					log: text.nullish(),
					comment: text.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
		log_level_in: text.nullish(),
		log_level_out: text.nullish(),
	}),
	'guests.updateFirewallRule': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		enabled: flag.nullish(),
		cluster_enabled: flag.nullish(),
		networks_without_firewall: z.array(open).nullish(),
		policy_in: text.nullish(),
		policy_out: text.nullish(),
		mac_filter: flag.nullish(),
		ip_filter: flag.nullish(),
		dhcp: flag.nullish(),
		log_level_in: text.nullish(),
		log_level_out: text.nullish(),
		digest: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					position: count.nullish(),
					enabled: flag.nullish(),
					direction: text.nullish(),
					action: text.nullish(),
					network: text.nullish(),
					source: text.nullish(),
					destination: text.nullish(),
					protocol: text.nullish(),
					destination_port: text.nullish(),
					icmp_type: text.nullish(),
					macro: text.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'guests.deleteFirewallRule': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		enabled: flag.nullish(),
		cluster_enabled: flag.nullish(),
		networks_without_firewall: z.array(open).nullish(),
		policy_in: text.nullish(),
		policy_out: text.nullish(),
		mac_filter: flag.nullish(),
		ip_filter: flag.nullish(),
		dhcp: flag.nullish(),
		log_level_in: text.nullish(),
		log_level_out: text.nullish(),
		digest: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					position: count.nullish(),
					enabled: flag.nullish(),
					direction: text.nullish(),
					action: text.nullish(),
					protocol: text.nullish(),
					icmp_type: text.nullish(),
					macro: text.nullish(),
					network: text.nullish(),
					source: text.nullish(),
					destination: text.nullish(),
					source_port: text.nullish(),
					destination_port: text.nullish(),
					log: text.nullish(),
					comment: text.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'guests.setFirewall': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		enabled: flag.nullish(),
		cluster_enabled: flag.nullish(),
		networks_without_firewall: z.array(open).nullish(),
		policy_in: text.nullish(),
		policy_out: text.nullish(),
		mac_filter: flag.nullish(),
		ip_filter: flag.nullish(),
		dhcp: flag.nullish(),
		log_level_in: text.nullish(),
		log_level_out: text.nullish(),
		digest: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					position: count.nullish(),
					enabled: flag.nullish(),
					direction: text.nullish(),
					action: text.nullish(),
					protocol: text.nullish(),
					icmp_type: text.nullish(),
					macro: text.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'vms.getGuestInfo': z.looseObject({
		vmid: count.nullish(),
		hostname: text.nullish(),
		system: text.nullish(),
		system_id: text.nullish(),
		version: text.nullish(),
		kernel: text.nullish(),
		machine: text.nullish(),
		timezone: text.nullish(),
		filesystems: z
			.array(
				z.looseObject({
					mount_path: text.nullish(),
					type: text.nullish(),
					total_bytes: count.nullish(),
					used_bytes: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'guests.getAddresses': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		interfaces: z
			.array(
				z.looseObject({
					name: text.nullish(),
					mac: text.nullish(),
					addresses: z
						.array(
							z.looseObject({
								address: text.nullish(),
								prefix: count.nullish(),
								family: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'vms.runCommand': z.looseObject({
		vmid: count.nullish(),
		pid: count,
		finished: flag.nullish(),
		exit_code: count.nullish(),
		error_output: text.nullish(),
		cut_off: flag.nullish(),
		output: text.nullish(),
	}),
	'vms.getCommandResult': z.looseObject({
		vmid: count.nullish(),
		pid: count.nullish(),
		finished: flag.nullish(),
		exit_code: count.nullish(),
		output: text.nullish(),
		cut_off: flag.nullish(),
	}),
	'guests.getMetrics': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		points: z
			.array(
				z.looseObject({
					at: text.nullish(),
					disk_used_bytes: count.nullish(),
					disk_write_bytes_per_second: count.nullish(),
					cpu_percent: count.nullish(),
					network_in_bytes_per_second: count.nullish(),
					disk_total_bytes: count.nullish(),
					disk_read_bytes_per_second: count.nullish(),
					network_out_bytes_per_second: count.nullish(),
					memory_used_bytes: count.nullish(),
					memory_total_bytes: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'guests.getConfig': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		description: text.nullish(),
		tags: z.array(text).nullish(),
		template: flag.nullish(),
		disks: z
			.array(
				z.looseObject({
					slot: text.nullish(),
					use: text.nullish(),
					storage: text.nullish(),
					volume: text.nullish(),
					size: text.nullish(),
					in_backups: flag.nullish(),
					mount_path: text.nullish(),
				}),
			)
			.nullish(),
		networks: z
			.array(
				z.looseObject({
					slot: text.nullish(),
					model: text.nullish(),
					mac: text.nullish(),
					bridge: text.nullish(),
					firewall: flag.nullish(),
					connected: flag.nullish(),
					name: text.nullish(),
					ipv4: text.nullish(),
					gateway4: text.nullish(),
					ipv6: text.nullish(),
				}),
			)
			.nullish(),
		settings: z
			.array(z.looseObject({ setting: text.nullish(), value: text.nullish() }))
			.nullish(),
		pending: z
			.array(
				z.looseObject({
					setting: text.nullish(),
					now: text.nullish(),
					next: text.nullish(),
					removed: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'guests.updateSettings': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		description: text.nullish(),
		tags: z.array(text).nullish(),
		template: flag.nullish(),
		disks: z
			.array(
				z.looseObject({
					slot: text.nullish(),
					use: text.nullish(),
					storage: text.nullish(),
					volume: text.nullish(),
					size: text.nullish(),
					in_backups: flag.nullish(),
					mount_path: text.nullish(),
				}),
			)
			.nullish(),
		networks: z
			.array(
				z.looseObject({
					slot: text.nullish(),
					mac: text.nullish(),
					bridge: text.nullish(),
					firewall: flag.nullish(),
					connected: flag.nullish(),
					model: text.nullish(),
					name: text.nullish(),
					ipv4: text.nullish(),
					gateway4: text.nullish(),
					ipv6: text.nullish(),
				}),
			)
			.nullish(),
		settings: z
			.array(z.looseObject({ setting: text.nullish(), value: text.nullish() }))
			.nullish(),
		pending: z
			.array(
				z.looseObject({
					setting: text.nullish(),
					now: text.nullish(),
					next: text.nullish(),
					removed: flag.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'guests.addDisk': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		use: text.nullish(),
		storage: text.nullish(),
		volume: text.nullish(),
		size: text.nullish(),
		mount_path: text.nullish(),
		in_backups: flag.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
	}),
	'guests.detachDisk': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		volume: text.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
		unused_slot: text.nullish(),
	}),
	'vms.setCdrom': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		slot: text.nullish(),
		iso: text.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
	}),
	'guests.setNetwork': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		mac: text.nullish(),
		bridge: text.nullish(),
		vlan: count.nullish(),
		firewall: flag.nullish(),
		connected: flag.nullish(),
		ipv4: text.nullish(),
		ipv6: text.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
		model: text.nullish(),
	}),
	'vms.setCloudInit': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
	}),
	'guests.get': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		status: text.nullish(),
		template: flag.nullish(),
		tags: z.array(text).nullish(),
		cores: count.nullish(),
		cpu_percent: count.nullish(),
		memory_used_bytes: count.nullish(),
		memory_total_bytes: count.nullish(),
		disk_total_bytes: count.nullish(),
		uptime_seconds: count.nullish(),
		disk_read_bytes: count.nullish(),
		disk_written_bytes: count.nullish(),
		network_in_bytes: count.nullish(),
		network_out_bytes: count.nullish(),
		disk_used_bytes: count.nullish(),
		swap_used_bytes: count.nullish(),
		swap_total_bytes: count.nullish(),
		agent_enabled: flag.nullish(),
	}),
	'guests.start': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.stop': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'vms.reset': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.shutdown': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.reboot': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'vms.suspend': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'vms.resume': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.clone': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		copy_of: count.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
		start_at_boot: flag.nullish(),
	}),
	'guests.moveDisk': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		use: text.nullish(),
		storage: text.nullish(),
		volume: text.nullish(),
		size: text.nullish(),
		mount_path: text.nullish(),
		in_backups: flag.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
		original_slot: text.nullish(),
	}),
	'guests.migrate': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.resizeDisk': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		use: text.nullish(),
		storage: text.nullish(),
		volume: text.nullish(),
		size: text.nullish(),
		mount_path: text.nullish(),
		in_backups: flag.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.listSnapshots': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		snapshots: z.array(
			z.looseObject({
				snapshot: text.nullish(),
				created_at: text.nullish(),
				with_memory: flag.nullish(),
				latest: flag.nullish(),
				description: text.nullish(),
				after: text.nullish(),
			}),
		),
	}),
	'guests.createSnapshot': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		snapshot: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.deleteSnapshot': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		snapshot: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.rollbackSnapshot': z.looseObject({
		snapshot: text.nullish(),
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		status: text.nullish(),
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.convertToTemplate': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'containers.create': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		status: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'guests.removeNetwork': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
	}),
	'guests.attachDisk': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		use: text.nullish(),
		storage: text.nullish(),
		volume: text.nullish(),
		size: text.nullish(),
		mount_path: text.nullish(),
		in_backups: flag.nullish(),
		changed: flag,
		waits_for_restart: flag.nullish(),
	}),
	'guests.deleteUnusedDisk': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		node: text.nullish(),
		slot: text.nullish(),
		volume: text.nullish(),
		changed: flag,
	}),
	'backups.create': z.looseObject({
		vmid: count.nullish(),
		name: text.nullish(),
		storage: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
		file_id: text.nullish(),
		size_bytes: count.nullish(),
	}),
	'backups.getConfig': z.looseObject({
		file_id: text.nullish(),
		vmid: count.nullish(),
		kind: text.nullish(),
		name: text.nullish(),
		tags: z.array(open).nullish(),
		template: flag.nullish(),
		disks: z
			.array(
				z.looseObject({
					slot: text.nullish(),
					use: text.nullish(),
					storage: text.nullish(),
					volume: text.nullish(),
					size: text.nullish(),
					in_backups: flag.nullish(),
					mount_path: text.nullish(),
				}),
			)
			.nullish(),
		networks: z
			.array(
				z.looseObject({
					slot: text.nullish(),
					model: text.nullish(),
					mac: text.nullish(),
					bridge: text.nullish(),
					firewall: flag.nullish(),
					connected: flag.nullish(),
					name: text.nullish(),
					ipv4: text.nullish(),
					gateway4: text.nullish(),
					ipv6: text.nullish(),
				}),
			)
			.nullish(),
		settings: z
			.array(z.looseObject({ setting: text.nullish(), value: text.nullish() }))
			.nullish(),
	}),
	'nodes.listServices': z.looseObject({
		node: text.nullish(),
		services: z.array(
			z.looseObject({
				service: text.nullish(),
				description: text.nullish(),
				active: text.nullish(),
				state: text.nullish(),
				starts_at_boot: flag.nullish(),
			}),
		),
	}),
	'nodes.listNetworks': z.looseObject({
		node: text.nullish(),
		networks: z.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				active: flag.nullish(),
				starts_at_boot: flag.nullish(),
				ports: z.array(text).nullish(),
				ipv4: text.nullish(),
				gateway4: text.nullish(),
				vlan_aware: flag.nullish(),
			}),
		),
	}),
	'tasks.list': z.looseObject({
		total: count.nullish(),
		tasks: z
			.array(
				z.looseObject({
					task_id: text.nullish(),
					kind: text.nullish(),
					about: text.nullish(),
					node: text.nullish(),
					user: text.nullish(),
					started_at: text.nullish(),
					ended_at: text.nullish(),
					state: text.nullish(),
					reason: text.nullish(),
				}),
			)
			.nullish(),
		unread_nodes: z.array(open).nullish(),
	}),
	'tasks.stop': z.looseObject({
		task_id: text.nullish(),
		kind: text.nullish(),
		about: text.nullish(),
		node: text.nullish(),
		user: text.nullish(),
		started_at: text.nullish(),
		state: text.nullish(),
		reason: text.nullish(),
		changed: flag,
	}),
	'tasks.readLog': z.looseObject({
		task_id: text.nullish(),
		total: count.nullish(),
		lines: z.array(text).nullish(),
	}),
	'tasks.get': z.looseObject({
		task_id: text.nullish(),
		kind: text.nullish(),
		about: text.nullish(),
		node: text.nullish(),
		user: text.nullish(),
		started_at: text.nullish(),
		state: text.nullish(),
	}),
	'backups.list': z.looseObject({
		total: count.nullish(),
		backups: z
			.array(
				z.looseObject({
					file_id: text.nullish(),
					storage: text.nullish(),
					node: text.nullish(),
					size_bytes: count.nullish(),
					created_at: text.nullish(),
					vmid: count.nullish(),
					notes: text.nullish(),
					protected: flag.nullish(),
					kind: text.nullish(),
				}),
			)
			.nullish(),
		unread_storages: z.array(open).nullish(),
	}),
	'storages.listContent': z.looseObject({
		total: count.nullish(),
		files: z.array(
			z.looseObject({
				file_id: text.nullish(),
				storage: text.nullish(),
				node: text.nullish(),
				kind: text.nullish(),
				format: text.nullish(),
				size_bytes: count.nullish(),
				created_at: text.nullish(),
			}),
		),
	}),
	'backups.update': z.looseObject({
		file_id: text.nullish(),
		storage: text.nullish(),
		node: text.nullish(),
		size_bytes: count.nullish(),
		created_at: text.nullish(),
		vmid: count.nullish(),
		notes: text.nullish(),
		protected: flag.nullish(),
		kind: text.nullish(),
		changed: flag,
	}),
	'backups.delete': z.looseObject({
		file_id: text.nullish(),
		vmid: count.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'storages.deleteFile': z.looseObject({
		file_id: text.nullish(),
		storage: text.nullish(),
		node: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'storages.downloadFromUrl': z.looseObject({
		file_id: text.nullish(),
		storage: text.nullish(),
		node: text.nullish(),
		size_bytes: count.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'nodes.listDisks': z.looseObject({
		node: text.nullish(),
		disks: z.array(
			z.looseObject({
				disk: text.nullish(),
				vendor: text.nullish(),
				size_bytes: count.nullish(),
				used_for: text.nullish(),
			}),
		),
	}),
	'nodes.getDiskHealth': z.looseObject({
		node: text.nullish(),
		disk: text.nullish(),
		attributes: z.array(open).nullish(),
	}),
	'nodes.listUpdates': z.looseObject({
		node: text.nullish(),
		total: count.nullish(),
		updates: z.array(
			z.looseObject({
				package: text.nullish(),
				now: text.nullish(),
				next: text.nullish(),
				title: text.nullish(),
				from: text.nullish(),
				section: text.nullish(),
			}),
		),
	}),
	'nodes.refreshUpdates': z.looseObject({
		node: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'nodes.listCertificates': z.looseObject({
		node: text.nullish(),
		certificates: z.array(
			z.looseObject({
				file: text.nullish(),
				subject: text.nullish(),
				issuer: text.nullish(),
				names: z.array(text).nullish(),
				from: text.nullish(),
				until: text.nullish(),
				fingerprint: text.nullish(),
			}),
		),
	}),
	'nodes.getStatus': z.looseObject({
		node: text.nullish(),
		version: text.nullish(),
		kernel: text.nullish(),
		boot_mode: text.nullish(),
		cpu_model: text.nullish(),
		sockets: count.nullish(),
		cores: count.nullish(),
		threads: count.nullish(),
		cpu_percent: count.nullish(),
		io_wait_percent: count.nullish(),
		load: z.array(count).nullish(),
		memory_used_bytes: count.nullish(),
		memory_total_bytes: count.nullish(),
		swap_used_bytes: count.nullish(),
		swap_total_bytes: count.nullish(),
		disk_used_bytes: count.nullish(),
		disk_total_bytes: count.nullish(),
		uptime_seconds: count.nullish(),
	}),
	'nodes.getMetrics': z.looseObject({
		node: text.nullish(),
		points: z
			.array(
				z.looseObject({
					at: text.nullish(),
					network_out_bytes_per_second: count.nullish(),
					disk_total_bytes: count.nullish(),
					cpu_percent: count.nullish(),
					memory_total_bytes: count.nullish(),
					swap_used_bytes: count.nullish(),
					io_wait_percent: count.nullish(),
					network_in_bytes_per_second: count.nullish(),
					memory_used_bytes: count.nullish(),
					disk_used_bytes: count.nullish(),
					swap_total_bytes: count.nullish(),
					load: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'nodes.readLog': z.looseObject({
		node: text.nullish(),
		lines: z.array(text).nullish(),
		more: flag.nullish(),
	}),
	'storages.listTemplates': z.looseObject({
		total: count.nullish(),
		templates: z.array(
			z.looseObject({
				template: text.nullish(),
				os: text.nullish(),
				version: text.nullish(),
				section: text.nullish(),
				architecture: text.nullish(),
				title: text.nullish(),
				page: text.nullish(),
			}),
		),
	}),
	'storages.downloadTemplate': z.looseObject({
		file_id: text.nullish(),
		storage: text.nullish(),
		node: text.nullish(),
		changed: flag,
		done: flag.nullish(),
		task_id: text.nullish(),
	}),
	'pools.list': z.looseObject({
		pools: z.array(
			z.looseObject({ pool: text.nullish(), comment: text.nullish() }),
		),
	}),
	'pools.get': z.looseObject({
		pool: text.nullish(),
		comment: text.nullish(),
		guests: z
			.array(
				z.looseObject({
					vmid: count.nullish(),
					name: text.nullish(),
					kind: text.nullish(),
					node: text.nullish(),
					status: text.nullish(),
				}),
			)
			.nullish(),
		storages: z.array(open).nullish(),
	}),
	'account.get': z.looseObject({
		token_id: text.nullish(),
		version: text.nullish(),
		permissions: z
			.array(
				z.looseObject({
					paths: z.array(text).nullish(),
					privileges: z.array(text).nullish(),
				}),
			)
			.nullish(),
	}),
};
