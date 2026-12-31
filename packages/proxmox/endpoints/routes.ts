import type { Route } from '../transport';

// https://pve.proxmox.com/pve-docs/api-viewer/
export const routes = {
	'users.list': {
		method: 'GET',
		path: '/api2/json/access/users',
		riskLevel: 'read',
		description:
			'Lists the users and their API tokens, with their groups and until when they are valid. No secrets.',
	},
	'backupJobs.list': {
		method: 'GET',
		path: '/api2/json/cluster/backup',
		riskLevel: 'read',
		description:
			'Lists the jobs that make backups by themselves: when, of which guests, where to, and how many are kept. A job without keep goes by the rule of its storage, which can delete older backups as well.',
	},
	'backupJobs.create': {
		method: 'POST',
		path: '/api2/json/cluster/backup',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Makes a job that makes backups by itself. After each run it DELETES OLDER BACKUPS of the same guests in this storage, as keep says, also those made by hand. It leaves protected ones.',
	},
	'backupJobs.update': {
		method: 'PUT',
		path: '/api2/json/cluster/backup/{job_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Changes a backup job. Fields left out stay. A smaller keep DELETES OLDER BACKUPS at the next run, and so does another storage, or other guests, for the backups that are there.',
	},
	'backupJobs.delete': {
		method: 'DELETE',
		path: '/api2/json/cluster/backup/{job_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a backup job, so nothing makes these backups any more. Those that are there stay.',
	},
	'backupJobs.listUncoveredGuests': {
		method: 'GET',
		path: '/api2/json/cluster/backup-info/not-backed-up',
		riskLevel: 'read',
		description:
			'Lists the guests that no backup job names. A job that is switched off counts as well, so look at backupJobs.list too.',
	},
	'ha.getStatus': {
		method: 'GET',
		path: '/api2/json/cluster/ha/status/current',
		riskLevel: 'read',
		description:
			'Reads how high availability is: which guests it looks after, where they are and in which state.',
	},
	'guests.list': {
		method: 'GET',
		path: '/api2/json/cluster/resources',
		query: [
			'contains',
			'kind',
			'status',
			'node',
			'pool',
			'tag',
			'template',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'Lists the virtual machines and containers of all nodes, by id, with their status and what they use. This list can be 10 seconds old.',
	},
	'storages.list': {
		method: 'GET',
		path: '/api2/json/cluster/resources',
		query: ['node', 'takes'],
		riskLevel: 'read',
		description:
			'Lists the storages of all nodes: what each one takes and how full it is.',
	},
	'cluster.getStatus': {
		method: 'GET',
		path: '/api2/json/cluster/status',
		riskLevel: 'read',
		description:
			'Reads which nodes the cluster has, which are online, and whether they are enough to decide (quorum)',
	},
	'nodes.list': {
		method: 'GET',
		path: '/api2/json/nodes',
		riskLevel: 'read',
		description: 'Lists the nodes, with their status and what they use.',
	},
	'vms.create': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a virtual machine with an empty disk, or from a disk image, such as the cloud image of a Linux system.',
	},
	'backups.restore': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Makes a guest from a backup: a new one, or in the place of a present one, which LOSES ALL ITS DISKS with overwrite. A copy has the same addresses and names inside as its original, so change those before both run. start_at_boot in the answer says whether it will also start together with the node.',
	},
	'guests.delete': {
		method: 'DELETE',
		path: '/api2/json/nodes/{node}/qemu/{vmid}',
		query: ['guest_name', 'remove_from_jobs'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a guest with ALL ITS DISKS, its snapshots, its firewall rules and its permissions. Its backups stay. It has to be off. A new guest with the same id would share its backups, so backup jobs would delete them in their turn.',
	},
	'guests.getFirewall': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/firewall/rules',
		riskLevel: 'read',
		description:
			'Reads the firewall of a guest: its rules in their order, what happens to the rest, and whether it works at all.',
	},
	'guests.addFirewallRule': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/firewall/rules',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a rule to the firewall of a guest, in front of all others. The first rule that fits counts.',
	},
	'guests.updateFirewallRule': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/firewall/rules/{position}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a rule of the firewall of a guest, or moves it. Fields left out stay, null takes one away.',
	},
	'guests.deleteFirewallRule': {
		method: 'DELETE',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/firewall/rules/{position}',
		query: ['digest'],
		riskLevel: 'destructive',
		description: 'Deletes a rule of the firewall of a guest.',
	},
	'guests.setFirewall': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/firewall/options',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches the firewall of a guest on or off, or changes how it treats traffic that fits no rule. Off lets everybody through, and DROP without rules lets nobody in.',
	},
	'vms.getGuestInfo': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/agent/get-osinfo',
		riskLevel: 'read',
		description:
			'Reads the system in a running virtual machine: its name, its version and how full its file systems are. It needs the QEMU guest agent.',
	},
	'guests.getAddresses': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/agent/network-get-interfaces',
		riskLevel: 'read',
		description:
			'Reads the IP addresses of a running guest. A virtual machine needs the QEMU guest agent for this.',
	},
	'vms.runCommand': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/agent/exec',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a program in a virtual machine AS ITS ADMINISTRATOR (root), and waits up to 10 seconds for the end. When the answer is not clear, it may still run, so look before you send it again. It can change or delete everything there. It needs the QEMU guest agent.',
	},
	'vms.getCommandResult': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/agent/exec-status',
		query: ['pid'],
		riskLevel: 'read',
		description:
			'Reads what became of a program that vms.runCommand did not see the end of. The end can only be read once.',
	},
	'guests.getMetrics': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/rrddata',
		query: ['period', 'highest'],
		riskLevel: 'read',
		description:
			'Reads what a guest used over time: processor, memory, disk and network. At most 100 points.',
	},
	'guests.getConfig': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/config',
		riskLevel: 'read',
		description:
			'Reads how a guest is set up: its disks, its network cards, all other settings, and the changes that wait for its next start. Passwords are shown as [hidden].',
	},
	'guests.updateSettings': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes settings of a guest. Fields left out stay, null takes one away. Some only count after the next start: pending shows them. For a virtual machine with cloud-init, a new name makes it NEW at the next start: other SSH host keys, and all updates are installed unless upgrade_packages is false.',
	},
	'guests.addDisk': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/config',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a new, empty disk for a guest. A container mounts it at mount_path. The system in a virtual machine has to format it.',
	},
	'guests.detachDisk': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes a disk out of a guest and keeps what is on it. It is then an unused disk of the guest, which guests.attachDisk puts back. One that the machine starts from also leaves boot_order, and does not come back there by itself.',
	},
	'vms.setCdrom': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts an ISO image into the CD drive of a virtual machine, or takes it out. A machine without a drive gets one.',
	},
	'guests.setNetwork': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/config',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a network card, or changes one. Fields left out stay. The wrong bridge or VLAN takes the guest off the network at once. For a virtual machine with cloud-init, a new hardware address makes it NEW at the next start: other SSH host keys, and all updates are installed unless upgrade_packages is false.',
	},
	'vms.setCloudInit': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/cloudinit',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the user, the password, the SSH keys and the address that cloud-init sets up in a virtual machine at its next start. ANY CHANGE makes the machine new for cloud-init, so it also gets OTHER SSH HOST KEYS then, and installs all updates unless upgrade_packages is false.',
	},
	'guests.get': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/current',
		riskLevel: 'read',
		description:
			'Reads how one virtual machine or container is right now: its status and what it uses.',
	},
	'guests.start': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/start',
		riskLevel: 'write',
		description: 'Starts a guest, or wakes one that was suspended to disk.',
	},
	'guests.stop': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/stop',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Cuts the power of a guest at once, so what it has not saved is lost. guests.shutdown is the gentle way.',
	},
	'vms.reset': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/reset',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Presses the reset button of a virtual machine, so what it has not saved is lost. guests.reboot is the gentle way.',
	},
	'guests.shutdown': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/shutdown',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Asks a guest to shut down in order, and waits for it. If Corsair reaches Proxmox VE through this guest, the connection is lost.',
	},
	'guests.reboot': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/reboot',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Shuts a guest down in order and starts it again, which also puts waiting changes into effect.',
	},
	'vms.suspend': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/suspend',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Pauses a virtual machine, so nobody can reach it. to_disk saves its memory and switches it off.',
	},
	'vms.resume': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/status/resume',
		riskLevel: 'write',
		description: 'Lets a paused virtual machine go on.',
	},
	'guests.clone': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/clone',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a new guest from a guest, a template or a snapshot. Both have the same addresses and names inside, so change those before both run. start_at_boot in the answer says whether it will also start together with the node.',
	},
	'guests.moveDisk': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/move_disk',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves a disk to another storage. A virtual machine can run meanwhile, a container has to be off.',
	},
	'guests.migrate': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/migrate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves a guest to another node of the cluster. A container that runs is shut down for it and started again.',
	},
	'guests.resizeDisk': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/resize',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Makes a disk larger, which cannot be undone. The system in a virtual machine still has to extend its partition.',
	},
	'guests.listSnapshots': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/snapshot',
		riskLevel: 'read',
		description: 'Lists the snapshots of a guest.',
	},
	'guests.createSnapshot': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/snapshot',
		body: 'json',
		riskLevel: 'write',
		description:
			'Keeps the present state of a guest, to go back to later. It is no backup, because it is on the same disk.',
	},
	'guests.deleteSnapshot': {
		method: 'DELETE',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/snapshot/{snapshot}',
		query: ['guest_name'],
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a snapshot. The guest stays as it is.',
	},
	'guests.rollbackSnapshot': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/snapshot/{snapshot}/rollback',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts a guest back to a snapshot. ALL THAT CHANGED SINCE THEN IS LOST, also its settings. A running guest is stopped at once for it.',
	},
	'guests.convertToTemplate': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/qemu/{vmid}/template',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Turns a guest into a template to make others from. It can never start again, and there is no way back. It has to be off.',
	},
	'containers.create': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/lxc',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a container from a template. storages.listContent shows the templates that are there, and storages.downloadTemplate gets others.',
	},
	'guests.removeNetwork': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/lxc/{vmid}/config',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Takes a network card out of a guest.',
	},
	'guests.attachDisk': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/lxc/{vmid}/config',
		body: 'json',
		riskLevel: 'write',
		description:
			'Puts an unused disk of a guest back in use, with what is on it. If the machine is to start from it, set boot_order with guests.updateSettings too.',
	},
	'guests.deleteUnusedDisk': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/lxc/{vmid}/config',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an unused disk with ALL THAT IS ON IT. Snapshots and backups that hold it stay.',
	},
	'backups.create': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/vzdump',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a backup of a guest now. Older backups stay. Mode stop shuts the guest down for a moment, and suspend pauses it. It fails when the storage keeps only so many and they are all there.',
	},
	'backups.getConfig': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/vzdump/extractconfig',
		query: ['file_id', 'node'],
		riskLevel: 'read',
		description:
			'Reads how the guest in a backup was set up. Passwords are shown as [hidden].',
	},
	'nodes.listServices': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/services',
		query: ['node'],
		riskLevel: 'read',
		description:
			'Lists the services of Proxmox VE on a node, and whether they run.',
	},
	'nodes.listNetworks': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/network',
		query: ['node'],
		riskLevel: 'read',
		description: 'Lists the network cards, bridges and VLANs of a node.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/tasks',
		query: [
			'node',
			'vmid',
			'state',
			'kind',
			'user',
			'since',
			'until',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'Lists what the server did and does, the newest of a page first: starts, backups, copies and the like, with who asked for it and how it ended. Tasks that still run are on the earlier pages, so one of them can be older than what a later page has.',
	},
	'tasks.stop': {
		method: 'DELETE',
		path: '/api2/json/nodes/{node}/tasks/{task_id}',
		riskLevel: 'destructive',
		description:
			'Stops a task that runs. What it had begun stays half done, so a guest can stay locked.',
	},
	'tasks.readLog': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/tasks/{task_id}/log',
		query: ['lines', 'contains'],
		riskLevel: 'read',
		description:
			'Reads the last lines of the log of a task, which say why it failed.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/tasks/{task_id}/status',
		riskLevel: 'read',
		description: 'Reads whether a task still runs, or how it ended.',
	},
	'backups.list': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/storage/{storage}/content',
		query: ['vmid', 'storage', 'node', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'Lists the backups in all storages, the newest first.',
	},
	'storages.listContent': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/storage/{storage}/content',
		query: ['node', 'kind', 'vmid', 'contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists what is in a storage: ISO images, templates, disk images, backups and the disks of guests.',
	},
	'backups.update': {
		method: 'PUT',
		path: '/api2/json/nodes/{node}/storage/{storage}/content/{file_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the notes of a backup, or whether it is protected against deleting.',
	},
	'backups.delete': {
		method: 'DELETE',
		path: '/api2/json/nodes/{node}/storage/{storage}/content/{file_id}',
		query: ['node'],
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a backup. A protected one is refused.',
	},
	'storages.deleteFile': {
		method: 'DELETE',
		path: '/api2/json/nodes/{node}/storage/{storage}/content/{file_id}',
		query: ['node'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an ISO image, a template, a disk image or a snippet. A guest that still has the ISO image in its drive cannot start then.',
	},
	'storages.downloadFromUrl': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/storage/{storage}/download-url',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a node download an ISO image, a template or a disk image from the internet into a storage. Whoever may read its task log sees the address.',
	},
	'nodes.listDisks': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/disks/list',
		query: ['node'],
		riskLevel: 'read',
		description:
			'Lists the disks in a node, with what they are used for and whether they are healthy.',
	},
	'nodes.getDiskHealth': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/disks/smart',
		query: ['disk', 'node'],
		riskLevel: 'read',
		description: 'Reads what a disk says about its own health (SMART)',
	},
	'nodes.listUpdates': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/apt/update',
		query: ['node', 'contains', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the updates that wait for a node. Installing them is done on the server itself.',
	},
	'nodes.refreshUpdates': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/apt/update',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a node look for updates now. It installs nothing. It fails when a package source refuses, such as the paid one without a subscription.',
	},
	'nodes.listCertificates': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/certificates/info',
		query: ['node'],
		riskLevel: 'read',
		description: 'Lists the certificates of a node, and how long they last.',
	},
	'nodes.getStatus': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/status',
		query: ['node'],
		riskLevel: 'read',
		description:
			'Reads how one node is right now: version, processor, memory, disk and load.',
	},
	'nodes.getMetrics': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/rrddata',
		query: ['period', 'highest', 'node'],
		riskLevel: 'read',
		description:
			'Reads what a node used over time: processor, memory, disk and network. At most 100 points.',
	},
	'nodes.readLog': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/journal',
		query: ['node', 'lines', 'contains', 'program', 'since', 'until'],
		riskLevel: 'read',
		description:
			'Reads the last lines of the log of a node. Logins and tokens in them are shown as [hidden]. Times are those of the clock of the node.',
	},
	'storages.listTemplates': {
		method: 'GET',
		path: '/api2/json/nodes/{node}/aplinfo',
		query: ['node', 'contains', 'section', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the container templates that Proxmox VE offers for download, such as Debian, Ubuntu and Alpine.',
	},
	'storages.downloadTemplate': {
		method: 'POST',
		path: '/api2/json/nodes/{node}/aplinfo',
		body: 'json',
		riskLevel: 'write',
		description:
			'Downloads a container template from the list of Proxmox VE into a storage.',
	},
	'pools.list': {
		method: 'GET',
		path: '/api2/json/pools',
		riskLevel: 'read',
		description: 'Lists the pools, which are groups of guests and storages.',
	},
	'pools.get': {
		method: 'GET',
		path: '/api2/json/pools',
		query: ['pool'],
		riskLevel: 'read',
		description: 'Reads which guests and storages are in a pool.',
	},
	'account.get': {
		method: 'GET',
		path: '/api2/json/version',
		riskLevel: 'read',
		description:
			'Reads which token is connected, what it may do and where, and the version of Proxmox VE. Start here when something is refused.',
	},
} as const satisfies Record<string, Route>;
