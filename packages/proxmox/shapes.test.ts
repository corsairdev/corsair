import { read } from './backups';
import {
	backupOf,
	bytes,
	card,
	disk,
	disks,
	everywhere,
	job,
	joined,
	keeping,
	keeps,
	line,
	log,
	network,
	parts,
	percent,
	said,
	settings,
	task,
	thin,
	tidy,
	time,
	volume,
	waiting,
	waits,
} from './shapes';

describe('settings of a guest', () => {
	it('takes a setting apart and puts it together again', () => {
		const all = parts('local-lvm:vm-100-disk-0,size=32G,ssd=1', 'file');
		expect([...all]).toEqual([
			['file', 'local-lvm:vm-100-disk-0'],
			['size', '32G'],
			['ssd', '1'],
		]);
		expect(joined(all, 'file')).toBe('local-lvm:vm-100-disk-0,size=32G,ssd=1');
		expect(joined(parts('1,type=virtio', 'enabled'))).toBe(
			'enabled=1,type=virtio',
		);
		expect([...parts(undefined, 'file')]).toEqual([]);
	});

	it.each([
		[
			'vm',
			'scsi0',
			'local-lvm:vm-100-disk-0,iothread=1,size=32G',
			{ use: 'disk', storage: 'local-lvm', size: '32G', in_backups: true },
		],
		[
			'vm',
			'scsi1',
			'local-lvm:vm-100-disk-1,backup=0,size=1G',
			{ use: 'disk', in_backups: false },
		],
		[
			'vm',
			'ide2',
			'local:iso/debian.iso,media=cdrom,size=1G',
			{ use: 'cdrom', volume: 'local:iso/debian.iso' },
		],
		[
			'vm',
			'ide2',
			'none,media=cdrom',
			{ use: 'cdrom', volume: undefined, storage: undefined },
		],
		[
			'vm',
			'ide0',
			'local-lvm:vm-100-cloudinit,media=cdrom',
			{ use: 'cloud_init' },
		],
		[
			'vm',
			'efidisk0',
			'local-lvm:vm-100-disk-1,efitype=4m,size=4M',
			{ use: 'firmware' },
		],
		[
			'vm',
			'unused0',
			'local-lvm:vm-100-disk-3',
			{
				use: 'unused',
				volume: 'local-lvm:vm-100-disk-3',
				in_backups: undefined,
			},
		],
		[
			'container',
			'rootfs',
			'local-lvm:vm-103-disk-0,size=8G',
			{ use: 'disk', mount_path: '/', in_backups: true },
		],
		[
			'container',
			'mp0',
			'local-lvm:vm-103-disk-1,mp=/srv/data,size=8G',
			{ mount_path: '/srv/data', in_backups: false },
		],
		[
			'container',
			'mp1',
			'/mnt/host,mp=/srv/host',
			{ mount_path: '/srv/host', storage: undefined, volume: '/mnt/host' },
		],
	] as const)('reads the disk of a %s at %s', (kind, slot, text, wanted) => {
		expect(disk(kind, slot, text)).toMatchObject({ slot, ...wanted });
	});

	it('reads network cards of both kinds', () => {
		expect(
			network(
				'vm',
				'net0',
				'virtio=BC:24:11:00:00:01,bridge=vmbr0,tag=20,link_down=1',
			),
		).toMatchObject({
			model: 'virtio',
			mac: 'BC:24:11:00:00:01',
			bridge: 'vmbr0',
			vlan: 20,
			firewall: false,
			connected: false,
		});
		expect(
			network(
				'container',
				'net0',
				'name=eth0,bridge=vmbr0,firewall=1,hwaddr=BC:24:11:00:00:02,ip=dhcp,gw6=2001:db8::1',
			),
		).toMatchObject({
			name: 'eth0',
			mac: 'BC:24:11:00:00:02',
			ipv4: 'dhcp',
			gateway6: '2001:db8::1',
			firewall: true,
			connected: true,
		});
		// A card keeps its address when another value of it is changed.
		expect(joined(card('e1000=BC:24:11:00:00:01,bridge=vmbr0'))).toBe(
			'bridge=vmbr0,model=e1000,macaddr=BC:24:11:00:00:01',
		);
	});

	it('sorts disks by number and hides what is secret', () => {
		const config = {
			scsi10: 'a:b',
			scsi2: 'a:c',
			name: 'web1',
			cipassword: '**********',
			env: 'API_KEY=hush',
			sshkeys: 'ssh-ed25519%20AAAA%20kim%0A',
			tags: 'web;test',
			cores: 2,
			digest: 'x',
		};
		expect(disks('vm', config).map(({ slot }) => slot)).toEqual([
			'scsi2',
			'scsi10',
		]);
		const all = settings('vm', config);
		expect(all.tags).toEqual(['web', 'test']);
		expect(all.settings).toEqual([
			{ setting: 'cipassword', value: '[hidden]' },
			{ setting: 'cores', value: '2' },
			{ setting: 'env', value: '[hidden]' },
			{ setting: 'sshkeys', value: 'ssh-ed25519 AAAA kim' },
		]);
		expect(settings('vm', { sshkeys: '%E0%A4%A' }).settings).toEqual([
			{ setting: 'sshkeys', value: '[hidden]' },
		]);
	});

	it('shows what waits for the next start', () => {
		expect(
			waiting(
				waits([
					{ key: 'cores', value: 1, pending: 2 },
					{ key: 'net1', value: 'virtio', delete: 1 },
					{ key: 'memory', value: 512 },
					{ key: 'cipassword', value: 'old', pending: 'new' },
				]),
			),
		).toEqual([
			{ setting: 'cores', now: '1', next: '2', removed: false },
			{ setting: 'net1', now: 'virtio', next: undefined, removed: true },
			{
				setting: 'cipassword',
				now: '[hidden]',
				next: '[hidden]',
				removed: false,
			},
		]);
	});

	it('reads the configuration in a backup, without its snapshots', () => {
		expect(
			read(
				'#Web server%0Aof the office\n#second line\n#100%\ncores: 2\nnet0: virtio=BC:24:11:00:00:01,bridge=vmbr0\n\n[before-update]\ncores: 1\n',
			),
		).toEqual({
			cores: '2',
			net0: 'virtio=BC:24:11:00:00:01,bridge=vmbr0',
			description: 'Web server\nof the office\nsecond line\n100%',
		});
		expect(read('')).toEqual({});
	});
});

describe('backups', () => {
	it.each([
		[
			'local:backup/vzdump-qemu-101-2026_12_01-03_00_00.vma.zst',
			{ kind: 'vm', vmid: 101 },
		],
		[
			'local:backup/vzdump-lxc-103-2026_12_01-03_00_00.tar.zst',
			{ kind: 'container', vmid: 103 },
		],
		['pbs:backup/vm/101/2026-12-01T03:00:00Z', { kind: 'vm', vmid: 101 }],
		[
			'pbs:backup/ct/103/2026-12-01T03:00:00Z',
			{ kind: 'container', vmid: 103 },
		],
		['local:iso/debian.iso', undefined],
	])('knows what %s is of', (name, wanted) =>
		expect(backupOf(name)).toEqual(wanted),
	);

	it('reads how many stay, and writes it', () => {
		expect(keeps('keep-last=3,keep-weekly=4')).toEqual({ last: 3, weekly: 4 });
		expect(keeps({ 'keep-all': 1 })).toEqual({ all: true });
		expect(keeps(undefined)).toBeUndefined();
		expect(keeping({ weekly: 4, last: 3 })).toBe('keep-last=3,keep-weekly=4');
		expect(keeping({ all: true })).toBe('keep-all=1');
	});

	it('reads a job, also an old one', () => {
		expect(
			job({
				id: 'backup-1',
				vmid: '101,102',
				schedule: '03:00',
				'prune-backups': { 'keep-last': '3' },
			}),
		).toMatchObject({
			enabled: true,
			guests: 'listed',
			vmids: [101, 102],
			mode: 'snapshot',
			keep: { last: 3 },
		});
		expect(
			job({
				id: 'a',
				all: 1,
				exclude: '105',
				enabled: 0,
				dow: 'sat',
				starttime: '03:00',
			}),
		).toMatchObject({
			enabled: false,
			guests: 'all',
			except_vmids: [105],
			schedule: 'sat 03:00',
		});
	});

	it('shows notes and protection only for backups', () => {
		expect(
			tidy(
				volume(
					{
						volid: 'local:iso/a.iso',
						content: 'iso',
						size: 5,
						notes: 'x',
						protected: 0,
					},
					'local',
					'pve1',
				),
			),
		).toEqual({
			file_id: 'local:iso/a.iso',
			storage: 'local',
			node: 'pve1',
			kind: 'iso',
			size_bytes: 5,
		});
	});
});

describe('tasks, numbers and logs', () => {
	it.each([
		[{ status: 'running' }, 'running'],
		[{ status: 'stopped', exitstatus: 'OK' }, 'ok'],
		[{ status: 'OK', endtime: 5 }, 'ok'],
		[{ status: 'stopped', exitstatus: 'WARNINGS: 2' }, 'warnings'],
		[{ status: 'stopped', exitstatus: 'job errors' }, 'failed'],
		[{ status: 'stopped' }, 'unknown'],
		[{}, 'running'],
		[{ endtime: 5 }, 'unknown'],
	])('knows how the task %j stands', (one, state) =>
		expect(task(one).state).toBe(state),
	);

	it('reads numbers without making some up', () => {
		expect([
			percent(0.1234567),
			percent(''),
			percent(null),
			percent(undefined),
			percent(0),
		]).toEqual([12.35, undefined, undefined, undefined, 0]);
		expect([
			bytes('32G'),
			bytes('512M'),
			bytes('100'),
			bytes('large'),
			bytes(undefined),
		]).toEqual([34359738368, 536870912, 100, undefined, undefined]);
		expect([time(0), time(1766916000), time('x')]).toEqual([
			undefined,
			'2025-12-28T10:00:00.000Z',
			undefined,
		]);
	});

	it('leaves the middle of many points', () => {
		const all = thin(
			Array.from({ length: 1000 }, (_, place) => ({
				time: place,
				cpu: place,
				mem: place === 0 ? undefined : 1,
			})),
		);
		expect(all).toHaveLength(100);
		expect(all[0]).toEqual({ time: 0, cpu: 4.5, mem: 1 });
		expect(thin([])).toEqual([]);
	});
	it('keeps the highest of many points when that is wanted', () => {
		const rows = Array.from({ length: 101 }, (_, place) => ({
			time: place,
			cpu: place % 2,
			mem: undefined,
		}));
		expect(thin(rows, true)[0]).toEqual({ time: 0, cpu: 1, mem: undefined });
		expect(thin(rows)[0]).toMatchObject({ cpu: 0.5 });
	});

	it.each([
		[
			'pvedaemon: root password="hush hush"',
			'pvedaemon: root password=[hidden]',
		],
		[
			'curl https://kim:hush@example.org/a?key=hush',
			'curl https://[hidden]@example.org/a?[hidden]',
		],
		[
			'GET /api with Authorization: PVEAPIToken=a@pve!b=hush',
			'GET /api with Authorization: [hidden]',
		],
		['got eyJhbGciOi.hush.hush here', 'got [hidden] here'],
		[
			'sudo: root : COMMAND=/usr/bin/x --password hush --verbose',
			'sudo: root : COMMAND=/usr/bin/x --password [hidden]',
		],
		['/usr/bin/x --api-token hush', '/usr/bin/x --api-token [hidden]'],
		['curl -u kim:hush https://example.org', 'curl -u kim:[hidden]'],
		['sshpass -p hush ssh kim@example.org', 'sshpass -p [hidden]'],
		['mount -o user=kim%hush //nas/x', 'mount -o user=kim%[hidden]'],
		[
			'ls -u /var/log: 5 files, user=kim, 40% full',
			'ls -u /var/log: 5 files, user=kim, 40% full',
		],
		[
			String.raw`{\"user\":\"bob\",\"password\":\"hunter2\"}`,
			String.raw`{\"user\":\"bob\",\"password\":[hidden]`,
		],
		[String.raw`\"api_key\":\"hunter2\"`, String.raw`\"api_key\":[hidden]`],
		[
			String.raw`{\\\"user\\\":\\\"bob\\\",\\\"password\\\":\\\"hunter2\\\"}`,
			String.raw`{\\\"user\\\":\\\"bob\\\",\\\"password\\\":[hidden]`,
		],
		[String.raw`root password \"hush\"`, 'root password [hidden]'],
		['a usual line about vm 101', 'a usual line about vm 101'],
		['token expired', 'token expired'],
		['\u001b[31mred\u001b[0m', 'red'],
	])('shows the line %j without its secrets', (raw, shown) =>
		expect(line(raw)).toBe(shown),
	);

	it('hides all lines of a key, and cuts long lines in time', () => {
		expect(
			log([
				'before',
				'-----BEGIN PRIVATE KEY-----',
				'hush',
				'-----END PRIVATE KEY-----',
				'after',
			]),
		).toEqual([
			'before',
			'-----BEGIN PRIVATE KEY-----',
			'[hidden]',
			'[hidden]',
			'after',
		]);
		const before = process.cpuUsage();
		expect(line('key'.repeat(200_000)).length).toBeLessThan(2100);
		expect(process.cpuUsage(before).user).toBeLessThan(500_000);
	});
	it('hides a key also when the lines begin or end in the middle of it', () => {
		const part =
			'MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7VJTUt9Us8cKj';
		expect(part).toHaveLength(64);
		expect(
			log(['hush', 'hush=', '-----END PRIVATE KEY-----', 'after']),
		).toEqual(['[hidden]', '[hidden]', '[hidden]', 'after']);
		expect(log(['before', part, 'aGk4bWU=', 'after that'])).toEqual([
			'before',
			'[hidden]',
			'[hidden]',
			'after that',
		]);
		expect(
			log([
				`Dec 27 10:15:02 pve1 app[12]: ${part}`,
				'Dec 27 10:15:02 pve1 app[12]: aGk4',
				'Dec 27 10:15:03 pve1 app[12]: ready to go',
			]),
		).toEqual([
			'[hidden]',
			'[hidden]',
			'Dec 27 10:15:03 pve1 app[12]: ready to go',
		]);
		// A checksum is no key.
		const sum =
			'9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08';
		expect(log([`checksum: ${sum}`])).toEqual([`checksum: ${sum}`]);
	});

	it('gives the first line of a refusal, without a full stop', () => {
		expect(said('\ncan not do this.\n  at line 5\n')).toBe('can not do this');
		expect(said({})).toBeUndefined();
	});
});

it('knows how much of the internet addresses take in', () => {
	for (const text of [
		'0.0.0.0/0',
		'64.0.0.0/2 128.0.0.0/2',
		'::/0',
		'2000::/3',
		'0.0.0.0-200.0.0.0',
	])
		expect(everywhere(text)).toBe(true);
	for (const text of [
		'0.0.0.0/2',
		'0.0.0.0/2,0.0.0.0/2',
		'10.0.0.0/8',
		'fd00::/8',
		'2001:db8::1-2001:db8::9',
		'office',
		'+dc/all',
		undefined,
	])
		expect(everywhere(text)).toBe(false);
});
