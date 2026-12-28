import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { send, server, token } from './client';
import type { routes } from './endpoints/routes';
import {
	proxmoxEndpointInputSchemas as inputs,
	proxmoxEndpointOutputSchemas as outputs,
} from './index';
import { ProxmoxAPIError } from './transport';

const SECRET = '11111111-2222-3333-4444-555555555555';
const options = JSON.stringify({
	baseUrl: 'https://pve.example.org',
	username: 'corsair@pve!agent',
	key: SECRET,
});
type Id = keyof typeof routes;
// The stand-in keeps whatever a test or a request puts there, as the server does; what comes out of it goes through the schemas.
type Loose = any;

/** A small Proxmox VE with one node. */
let all: Record<number, Loose>;
let stores: Loose[];
let files: Loose[];
let jobs: Loose[];
let tasks: Loose[];
let nodes: string[];
/** Answers a request before the stand-in does. */
let first: (at: string, body: Loose) => Response | undefined;
/** How the next tasks end, by their kind. A task without an end goes on. */
let ends: Record<string, string | undefined>;
/** What a change does to a guest, instead of what was asked for. */
let apply: (guest: Loose, body: Loose) => string | undefined;
let calls: {
	at: string;
	query: URLSearchParams;
	body: Loose;
	auth: string | null;
}[];
let clock: number;
/** The settings in a backup. */
let saved: string;
const realTimeout = globalThis.setTimeout;

const wrote = () =>
	calls
		.filter(({ at }) => !at.startsWith('GET'))
		.map(({ at, body }) => ({ at, body }));
const reply = (data: unknown, more: object = {}) =>
	Response.json({ data, ...more });
/** What the server says to a change that it makes within the request. */
const done = (_: unknown) => reply(null);
const no = (status: number, message: string, errors?: object) =>
	Response.json({ data: null, message: `${message}\n`, errors }, { status });
/** Fills in the name of the guest where an operation asks for it. Tests about the name give one themselves. */
const named = (id: Id, args: Loose) => {
	const guest = all[args.vmid];
	const asks = inputs[id]
		.safeParse(args)
		.error?.issues.some(({ path }) => path[0] === 'guest_name');
	return asks && guest && !('guest_name' in args)
		? { ...args, guest_name: guest.config.name ?? guest.config.hostname }
		: args;
};
const run = async (id: Id, args: object = {}) => {
	const result = await send(
		options,
		id,
		inputs[id].parse(named(id, args)) as Loose,
	);
	expect(outputs[id].safeParse(result).error).toBeUndefined();
	// Each operation has its own type; the tests look at single fields.
	return result as Loose;
};
const failure = async (
	id: Id,
	args: object = {},
	as = options,
): Promise<ApiError | ProxmoxAPIError> =>
	send(as, id, inputs[id].parse(named(id, args)) as Loose).then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(reason) => {
			// Whoever shows only the body of an error shows our words too.
			expect(reason.message).toContain(reason.body.message);
			expect(JSON.stringify([reason.message, reason.body])).not.toContain(
				SECRET,
			);
			return reason;
		},
	);
/** Refused, and nothing was changed. */
const refused = async (
	id: Id,
	args: object,
	why: string,
	status = 400,
	sent = 0,
) => {
	const reason = await failure(id, args);
	expect(reason.message).toContain(why);
	expect(reason.message).toContain('Nothing was changed');
	expect(reason).toBeInstanceOf(ApiError);
	expect((reason as ApiError).status).toBe(status);
	expect(wrote()).toHaveLength(sent);
};
/** It went out, and nobody knows for sure how it ended. Without a status, nobody tries it again alone. */
const unclear = async (id: Id, args: object, why: string) => {
	const reason = await failure(id, args);
	expect(reason.message).toContain(why);
	expect(reason).toBeInstanceOf(ProxmoxAPIError);
	expect('status' in reason).toBe(false);
	expect(reason.message).not.toContain('Nothing was changed');
};
/** It went out, the server said no afterwards, and nothing is left of it. */
const kept = async (id: Id, args: object, why: string) => {
	const reason = await failure(id, args);
	expect(reason.message).toContain(why);
	expect(reason.message).toContain('Nothing of this change is left');
	expect('status' in reason).toBe(false);
};
const taken = (id: Id, args: object) =>
	inputs[id].safeParse(named(id, args)).success;

const vm = (vmid: number, name: string, more: object = {}) => ({
	vmid,
	type: 'qemu',
	node: 'pve1',
	status: 'stopped',
	snapshots: [],
	rules: [],
	options: {},
	pending: {},
	config: {
		name,
		cores: 1,
		memory: '512',
		scsi0: `local-lvm:vm-${vmid}-disk-0,iothread=1,size=32G`,
		net0: 'virtio=BC:24:11:00:00:01,bridge=vmbr0,firewall=1',
		boot: 'order=scsi0',
	},
	...more,
});
const ct = (vmid: number, name: string, more: object = {}) => ({
	...vm(vmid, name),
	type: 'lxc',
	config: {
		hostname: name,
		cores: 1,
		memory: 512,
		rootfs: `local-lvm:vm-${vmid}-disk-0,size=8G`,
		net0: 'name=eth0,bridge=vmbr0,hwaddr=BC:24:11:00:00:02,ip=dhcp',
	},
	...more,
});
const BACKUP = 'local:backup/vzdump-qemu-101-2026_12_01-03_00_00.vma.zst';
const V = { vmid: 101 };

/** A removal that waits, and takes the disk itself with it. */
const FORCED = 'forced';

beforeEach(() => {
	calls = [];
	tasks = [];
	nodes = ['pve1'];
	first = () => undefined;
	ends = {};
	apply = () => undefined;
	clock = 1_800_000_000_000;
	saved =
		'name: web1\ncipassword: $5$hush\nscsi0: local-lvm:vm-101-disk-0,size=32G\n';
	all = {
		100: vm(100, 'win', { status: 'running' }),
		101: vm(101, 'web1'),
		103: ct(103, 'db1'),
	};
	stores = [
		{
			storage: 'local',
			node: 'pve1',
			status: 'available',
			content: 'iso,vztmpl,backup,import',
			shared: 0,
		},
		{
			storage: 'local-lvm',
			node: 'pve1',
			status: 'available',
			content: 'images,rootdir',
			shared: 0,
		},
	];
	files = [
		{
			volid: BACKUP,
			content: 'backup',
			vmid: 101,
			size: 5,
			ctime: 1_796_000_000,
			notes: 'Before',
		},
		{ volid: 'local:iso/debian.iso', content: 'iso', size: 5 },
	];
	jobs = [
		{
			id: 'backup-one',
			vmid: '101,103',
			schedule: 'sat 03:00',
			storage: 'local',
			enabled: 1,
			mode: 'snapshot',
			'prune-backups': { 'keep-last': '3' },
		},
	];
	jest.spyOn(Date, 'now').mockImplementation(() => clock);
	// Waiting takes no time here. Longer times are those of the HTTP client.
	jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
		work: () => void,
		ms = 0,
	) => {
		if (ms > 2000) return realTimeout(work, ms);
		clock += ms;
		return realTimeout(work, 0);
	}) as Loose);
});
afterEach(() => jest.restoreAllMocks());

const begin = (kind: string, id: Loose = '') => {
	const end = kind in ends ? ends[kind] : 'OK';
	const upid = `UPID:pve1:0000${1000 + tasks.length}:0001:${Math.floor(
		clock / 1000,
	)
		.toString(16)
		.toUpperCase()}:${kind}:${id}:corsair@pve!agent:`;
	tasks.unshift({
		upid,
		type: kind,
		id: String(id),
		node: 'pve1',
		user: 'corsair@pve',
		tokenid: 'agent',
		starttime: Math.floor(clock / 1000),
		...(end === undefined
			? {}
			: { status: end, endtime: Math.floor(clock / 1000) }),
	});
	return { upid, fine: end === 'OK' };
};
const start = (kind: string, id: Loose, work: () => void) => {
	const { upid, fine } = begin(kind, id);
	if (fine) work();
	return reply(upid);
};

function save(
	guest: Loose,
	{ digest: _, delete: gone, revert, ...values }: Loose,
) {
	const failed = apply(guest, { ...values, delete: gone, revert });
	for (const name of String(revert ?? '').split(','))
		delete guest.pending[name];
	if (failed) return failed;
	for (const name of String(gone ?? '')
		.split(',')
		.filter(Boolean))
		guest.config[name] = undefined;
	for (const [name, value] of Object.entries(values)) {
		// A new disk is asked for by its size, and then has a name.
		const [, storage, size] =
			/^([\w-]+):(\d+)(?:,|$)/.exec(String(value)) ?? [];
		guest.config[name] = size
			? `${storage}:vm-${guest.vmid}-disk-9,size=${size}G`
			: String(value);
	}
	return undefined;
}

function guestRoute(
	method: string,
	guest: Loose,
	rest: string,
	query: URLSearchParams,
	body: Loose,
): Response {
	const { vmid, config } = guest;
	// The configuration shows what waits for the next start as if it were so already.
	const now = {
		...config,
		...Object.fromEntries(
			Object.entries(guest.pending).map(([key, value]) => [
				key,
				value === FORCED ? undefined : (value ?? undefined),
			]),
		),
		digest: 'd1',
	};
	if (rest === '/config' && method === 'GET') return reply(now);
	if (rest === '/config') {
		if (method === 'PUT')
			return ((words) => (words ? no(500, words) : reply(null)))(
				save(guest, body),
			);
		const failed = save(guest, body);
		ends.qmconfig = failed ?? 'OK';
		return start('qmconfig', vmid, () => undefined);
	}
	if (rest === '/pending')
		return reply(
			[...new Set([...Object.keys(config), ...Object.keys(guest.pending)])].map(
				(key) => ({
					key,
					value: config[key],
					...(guest.pending[key] === null
						? { delete: 1 }
						: guest.pending[key] === FORCED
							? { delete: 2 }
							: { pending: guest.pending[key] }),
				}),
			),
		);
	if (rest === '/status/current')
		return reply({
			vmid,
			name: config.name,
			cpus: 1,
			qmpstatus: guest.status,
			...guest.now,
			status: guest.status === 'paused' ? 'running' : guest.status,
			...(config.template ? { template: 1 } : {}),
			ha: { managed: guest.ha ? 1 : 0 },
		});
	const [, turn] = /^\/status\/(\w+)$/.exec(rest) ?? [];
	if (turn)
		return start(`${guest.type === 'lxc' ? 'vz' : 'qm'}${turn}`, vmid, () => {
			guest.status =
				{
					start: 'running',
					resume: 'running',
					reset: 'running',
					suspend: 'paused',
				}[turn] ?? 'stopped';
		});
	if (rest === '/snapshot' && method === 'GET')
		return reply([
			...guest.snapshots,
			{ name: 'current', parent: guest.snapshots.at(-1)?.name },
		]);
	if (rest === '/snapshot')
		return start('qmsnapshot', vmid, () =>
			guest.snapshots.push({ name: body.snapname, snaptime: 5 }),
		);
	if (/^\/snapshot\/[^/]+$/.test(rest))
		return start('qmdelsnapshot', vmid, () => {
			guest.snapshots = guest.snapshots.filter(
				(one: Loose) => !rest.endsWith(one.name),
			);
		});
	if (rest === '/firewall/options' && method === 'GET')
		return reply(guest.options);
	if (rest === '/firewall/options')
		return done(Object.assign(guest.options, body, { digest: undefined }));
	const digest = createHash('sha1')
		.update(JSON.stringify(guest.rules))
		.digest('hex');
	const rules = () =>
		guest.rules.map((one: Loose, pos: number) => ({ ...one, pos, digest }));
	if (
		rest.startsWith('/firewall/rules') &&
		![undefined, digest].includes(
			body.digest ?? query.get('digest') ?? undefined,
		)
	)
		return no(
			500,
			'detected modified configuration - file changed by other user? Try again.',
		);
	if (rest === '/firewall/rules' && method === 'GET') return reply(rules());
	if (rest === '/firewall/rules') return done(guest.rules.unshift(body));
	const [, at] = /^\/firewall\/rules\/(\d+)$/.exec(rest) ?? [];
	if (at && method === 'DELETE') return done(guest.rules.splice(Number(at), 1));
	if (at) {
		const { moveto, delete: gone, digest: _, ...values } = body;
		if (moveto === undefined) {
			Object.assign(guest.rules[at], values);
			for (const name of String(gone ?? '').split(','))
				delete guest.rules[at][name];
		} else {
			const [one] = guest.rules.splice(Number(at), 1);
			guest.rules.splice(moveto > Number(at) ? moveto - 1 : moveto, 0, one);
		}
		return reply(null);
	}
	if (rest === '/clone')
		return start('qmclone', vmid, () => {
			all[body.newid] = vm(body.newid, body.name);
		});
	if (rest === '/template')
		return guest.type === 'lxc'
			? (start('vztemplate', vmid, () => {
					config.template = 1;
				}),
				reply(null))
			: start('qmtemplate', vmid, () => {
					config.template = 1;
				});
	if (rest === '/resize')
		return start('resize', vmid, () => {
			config[body.disk] = String(config[body.disk]).replace(
				/size=\w+/,
				`size=${body.size}`,
			);
		});
	if (rest === '/move_disk')
		return start('qmmove', vmid, () => {
			config[body.disk] = String(config[body.disk]).replace(
				/^[\w-]+/,
				body.storage,
			);
		});
	if (rest === '/migrate' && method === 'GET')
		return reply(guest.migrate ?? {});
	if (rest === '/migrate')
		return start('qmigrate', vmid, () => {
			guest.node = body.target;
		});
	if (rest === '/agent/exec') return reply({ pid: 77 });
	if (rest === '/agent/exec-status')
		return reply(
			guest.ended ?? { exited: 1, exitcode: 0, 'out-data': 'fine\n' },
		);
	if (rest === '' && method === 'DELETE')
		return start('qmdestroy', vmid, () => {
			delete all[vmid];
		});
	return no(501, `no route ${method} ${rest} ${query}`);
}

function serve(
	method: string,
	path: string,
	query: URLSearchParams,
	body: Loose,
): Response {
	const [, , kind, id, rest = ''] =
		/^\/nodes\/(\w+)\/(qemu|lxc)\/(\d+)(\/.*)?$/.exec(path) ?? [];
	if (kind)
		return all[Number(id)]?.type === kind
			? guestRoute(method, all[Number(id)], rest, query, body)
			: no(500, `Configuration file for ${id} does not exist`);
	if (path === '/cluster/resources')
		return reply(
			query.get('type') === 'vm'
				? Object.values(all).map((one) => ({
						vmid: one.vmid,
						type: one.type,
						node: one.node,
						status: one.status,
						name: one.config.name ?? one.config.hostname,
						pool: one.pool,
						hastate: one.ha,
					}))
				: stores,
		);
	if (path === '/cluster/nextid')
		return all[Number(query.get('vmid'))]
			? no(400, 'Parameter verification failed.', { vmid: 'VM exists already' })
			: reply(query.get('vmid') ?? '105');
	if (path === '/cluster/firewall/options') return reply({ enable: 0 });
	if (path === '/nodes')
		return reply(nodes.map((node) => ({ node, status: 'online' })));
	if (path === '/version') return reply({ version: '9.3.1' });
	if (path === '/access/permissions')
		return reply({
			'/': { 'VM.Audit': 1, 'Sys.Audit': 1 },
			'/vms': { 'Sys.Audit': 1, 'VM.Audit': 1 },
			'/pool/a': { 'Pool.Audit': 1 },
		});
	if (path === '/nodes/pve1/network')
		return reply([
			{ iface: 'vmbr0', type: 'bridge' },
			{ vnet: 'office', type: 'vnet' },
		]);
	if (/^\/nodes\/pve1\/(qemu|lxc)$/.test(path)) {
		const container = path.endsWith('lxc');
		return start(
			body.archive || body.restore ? 'restore' : 'create',
			body.vmid,
			() => {
				all[body.vmid] = (container ? ct : vm)(
					body.vmid,
					body.name ?? body.hostname ?? 'web1',
				);
				if (body.start)
					start(container ? 'vzstart' : 'qmstart', body.vmid, () => {
						all[body.vmid].status = 'running';
					});
			},
		);
	}
	const [, task, what] =
		/^\/nodes\/pve1\/tasks\/([^/]+)(?:\/(\w+))?$/.exec(path) ?? [];
	if (task) {
		const one = tasks.find(({ upid }) => upid === decodeURIComponent(task));
		if (method === 'DELETE')
			return done(
				Object.assign(one, { status: 'unexpected status', endtime: 5 }),
			);
		if (what === 'log')
			return reply(
				Array.from({ length: 250 }, (_, n) => ({
					n: n + 1,
					t: `line ${n + 1}`,
				})).slice(
					Number(query.get('start')),
					Number(query.get('start')) + Number(query.get('limit')),
				),
				{ total: 250 },
			);
		return reply({
			...one,
			status: one.endtime ? 'stopped' : 'running',
			exitstatus: one.status,
		});
	}
	if (path === '/nodes/pve1/tasks')
		return reply(
			tasks
				.filter(
					(one) =>
						!query.get('typefilter') ||
						(one.type === query.get('typefilter') &&
							one.id === query.get('vmid')),
				)
				.slice(Number(query.get('start') ?? 0))
				.slice(0, Number(query.get('limit'))),
			{ total: tasks.length },
		);
	if (path === '/nodes/pve1/storage/local/content')
		return reply(
			files.filter(
				(one) =>
					(!query.get('content') || one.content === query.get('content')) &&
					(!query.get('vmid') || String(one.vmid) === query.get('vmid')),
			),
		);
	const [, file] =
		/^\/nodes\/pve1\/storage\/local\/content\/(.+)$/.exec(path) ?? [];
	if (file) {
		const one = files.find(({ volid }) => volid === decodeURIComponent(file));
		if (method === 'GET') return reply(one);
		if (method === 'PUT') return done(Object.assign(one, body));
		return start('imgdel', '', () => {
			files = files.filter((each) => each !== one);
		});
	}
	if (path === '/nodes/pve1/vzdump')
		return start('vzdump', body.vmid, () =>
			files.push({
				volid: `local:backup/vzdump-qemu-${body.vmid}-2027_01_15-08_00_00.vma.zst`,
				content: 'backup',
				vmid: body.vmid,
				size: 7,
			}),
		);
	if (path === '/nodes/pve1/vzdump/extractconfig') return reply(saved);
	if (path === '/nodes/pve1/journal')
		return reply([
			's=0a;i=1',
			'Dec 27 10:15:02 pve1 pvedaemon[12]: login token=hush',
			'Dec 27 10:15:03 pve1 sshd[13]: fine',
			's=0a;i=2',
		]);
	if (path === '/cluster/backup' && method === 'GET') return reply(jobs);
	if (path === '/cluster/backup') return done(jobs.push(body));
	const [, job] = /^\/cluster\/backup\/(.+)$/.exec(path) ?? [];
	if (job && method === 'DELETE')
		return done((jobs = jobs.filter((one) => one.id !== job)));
	if (job) {
		const one = jobs.find((each) => each.id === job);
		const { delete: gone, ...values } = body;
		// As update_job of Proxmox VE does it: exceptions stay when the job covers all guests again, and go when it is for a pool.
		const next = { ...one, ...values };
		for (const name of String(gone ?? '').split(',')) delete next[name];
		if (next.exclude !== undefined && !next.pool) next.all = 1;
		for (const name of values.vmid
			? ['pool', 'all', 'exclude']
			: values.all
				? ['vmid', 'pool']
				: next.pool
					? ['vmid', 'all', 'exclude']
					: [])
			delete next[name];
		if (next.vmid && (next.all || next.exclude))
			return no(400, "option conflicts with option 'vmid'");
		jobs[jobs.indexOf(one)] = next;
		return done(null);
	}
	return no(501, `no route ${method} ${path}`);
}

beforeEach(() => {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = new Request(input as string, init);
		const url = new URL(request.url);
		const text = await request.text();
		const body = text ? JSON.parse(text) : {};
		const path = url.pathname.replace(/^\/api2\/json/, '');
		const at = `${request.method} ${path}`;
		calls.push({
			at,
			query: url.searchParams,
			body,
			auth: request.headers.get('authorization'),
		});
		return (
			first(at, body) ?? serve(request.method, path, url.searchParams, body)
		);
	});
});

describe('address and token', () => {
	it.each([
		['https://pve.example.org', 'https://pve.example.org'],
		['pve.example.org', 'https://pve.example.org'],
		['https://pve.example.org:8006/', 'https://pve.example.org:8006'],
		['https://pve.example.org/#v1:0:18:4:::::::', 'https://pve.example.org'],
		[
			'https://pve.example.org/?console=kvm&vmid=100',
			'https://pve.example.org',
		],
		['https://pve.example.org/api2/json/version', 'https://pve.example.org'],
		[
			'https://pve.example.org/pve-docs/api-viewer/index.html',
			'https://pve.example.org',
		],
		['https://home.example.org/pve/', 'https://home.example.org/pve'],
		['http://127.0.0.1:18001', 'http://127.0.0.1:18001'],
		['http://[::1]:18001', 'http://[::1]:18001'],
	])('takes %s', (raw, wanted) => expect(server(raw)).toBe(wanted));

	it.each([
		'http://pve.example.org',
		'http://192.168.1.5:8006',
		'https://kim:x@pve.example.org',
		'https://pve.example.org\\@evil.example',
		'ftp://pve.example.org',
		'',
		'http://localhost.example.org',
	])('refuses %j', (raw) =>
		expect(() => server(raw)).toThrow('Invalid server URL'),
	);

	it.each([
		['corsair@pve!agent', SECRET],
		['corsair@pve!agent', `corsair@pve!agent=${SECRET}`],
		[
			'PVEAPIToken=corsair@pve!agent',
			`PVEAPIToken=corsair@pve!agent=${SECRET}`,
		],
	])('takes the token %s with %s', (name, key) =>
		expect(token(name, key)).toEqual({
			name: 'corsair@pve!agent',
			secret: SECRET,
		}),
	);

	it('sends it, and says what it may do', async () => {
		expect(await run('account.get')).toEqual({
			token_id: 'corsair@pve!agent',
			version: '9.3.1',
			permissions: [
				{ paths: ['/', '/vms'], privileges: ['Sys.Audit', 'VM.Audit'] },
				{ paths: ['/pool/a'], privileges: ['Pool.Audit'] },
			],
		});
		expect(calls[0]!.auth).toBe(`PVEAPIToken=corsair@pve!agent=${SECRET}`);
	});

	it('explains a name that is no token, before anything is sent', async () => {
		for (const username of ['root@pam', 'agent', 'corsair@pve!a b', '']) {
			const reason = await failure(
				'account.get',
				{},
				JSON.stringify({
					baseUrl: 'https://pve.example.org',
					username,
					key: SECRET,
				}),
			);
			expect(reason).toMatchObject({ status: 401 });
			expect(reason.message).toContain('user@realm!name');
		}
		expect(calls).toEqual([]);
	});
});

describe('what the server refuses', () => {
	const on = (at: string, answer: () => Response) => {
		first = (now) => (now === at ? answer() : undefined);
	};
	it.each([
		[
			() => new Response('', { status: 401 }),
			401,
			'the token was not accepted',
		],
		[
			() => no(403, 'Permission check failed (/, Sys.Audit)'),
			403,
			'the token may not do this: Permission check failed (/, Sys.Audit). account.get shows',
		],
		[
			() =>
				no(400, 'Parameter verification failed.', {
					type: 'value x is not one of these',
				}),
			400,
			'type: value x is not one of these',
		],
		[
			() => no(500, "storage 'x' does not exist"),
			404,
			"storage 'x' does not exist",
		],
		[() => new Response('', { status: 595 }), 503, 'the node does not answer'],
	])('reads: %#', async (answer, status, words) => {
		on('GET /nodes', answer);
		const reason = await failure('nodes.list');
		expect(reason).toMatchObject({ status });
		expect(reason.message).toContain(words);
		expect(reason.message).not.toContain('Nothing was changed');
	});

	it.each([
		[() => no(500, 'VM is locked (backup)'), 400, 'VM is locked (backup)'],
		[
			() => no(403, 'Permission check failed (/vms/101, VM.PowerMgmt)'),
			403,
			'VM.PowerMgmt',
		],
		[() => new Response('', { status: 595 }), 400, 'the node does not answer'],
	])('changes that were refused: %#', async (answer, status, words) => {
		on('POST /nodes/pve1/qemu/101/status/start', answer);
		await refused('guests.start', V, words, status, 1);
	});

	it.each([596, 597, 599, 502])(
		'does not know how a change ended after a %i',
		async (status) => {
			on(
				'POST /nodes/pve1/qemu/101/status/start',
				() => new Response('', { status }),
			);
			await unclear('guests.start', V, 'Check the outcome before retrying');
		},
	);

	it.each([
		"VM 101 qga command 'guest-exec' failed - got timeout",
		'client closed connection',
		'response is bigger than 1048576 bytes',
		'got lock timeout - aborting command',
	])(
		'does not know how a change ended when the server gave up on it: %s',
		async (words) => {
			on('POST /nodes/pve1/qemu/101/status/start', () => no(500, words));
			await unclear('guests.start', V, words);
		},
	);

	it.each([
		"can't lock file '/run/lock/qemu-server/lock-101.conf' - got timeout",
		'error with cfs lock: got lock request timeout',
		'unable to connect to VM 101 qga socket - timeout after 31 retries',
	])('knows that nothing began: %s', async (words) => {
		on('POST /nodes/pve1/qemu/101/status/start', () => no(500, words));
		await refused('guests.start', V, words, 400, 1);
	});

	it.each([
		['UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'is not one that others can check'],
		['DEPTH_ZERO_SELF_SIGNED_CERT', 'is not one that others can check'],
		['CERT_HAS_EXPIRED', 'has expired'],
		['ERR_TLS_CERT_ALTNAME_INVALID', 'is for another name'],
	])('says that the certificate was not accepted: %s', async (code, words) => {
		first = () => {
			throw new TypeError('fetch failed', {
				cause: Object.assign(new Error('https://pve.example.org'), { code }),
			});
		};
		const reason = await failure('account.get');
		expect(reason).toMatchObject({ status: 400 });
		expect(reason.message).toContain(`the certificate of the server ${words}`);
		expect(reason.message).not.toContain('pve.example.org');
		await refused('guests.start', V, words);
	});

	it('does not know it either when the server could not begin the task, or names none', async () => {
		on('POST /nodes/pve1/qemu/101/status/start', () =>
			no(500, 'unable to fork worker - no memory'),
		);
		await unclear('guests.start', V, 'unable to fork worker');
		on('POST /nodes/pve1/qemu/101/status/start', () => reply(null));
		await unclear('guests.start', V, 'named no task');
	});
});

describe('tasks', () => {
	it('waits for one, and says how it ended', async () => {
		expect(await run('guests.start', V)).toMatchObject({
			vmid: 101,
			kind: 'vm',
			node: 'pve1',
			changed: true,
			done: true,
			status: 'running',
		});
		ends.qmstop = 'WARNINGS: 1';
		expect((await run('guests.stop', { vmid: 100 })).warnings).toContain(
			'warnings',
		);
		ends.qmstart = 'no space left';
		all[101]!.status = 'stopped';
		await unclear(
			'guests.start',
			V,
			'the task failed: no space left. tasks.readLog shows more',
		);
	});

	it('does not take an end that the server does not tell for a good one', async () => {
		first = (at) =>
			/\/tasks\/.*status$/.test(at)
				? reply({ status: 'stopped', type: 'qmstart', node: 'pve1' })
				: undefined;
		await unclear('guests.start', V, 'does not say how task UPID:');
	});

	it('says how long to wait when a look before a change was refused for now', async () => {
		first = () =>
			new Response('', { status: 429, headers: { 'Retry-After': '90' } });
		expect(await failure('guests.start', V)).toMatchObject({
			status: 429,
			retryAfter: 90_000,
			message: expect.stringContaining('Nothing was changed'),
		});
		expect(wrote()).toEqual([]);
	});

	it('repeats no refusal that has the secret of the token in it', async () => {
		first = () => no(403, `no such token ${SECRET}`);
		expect((await failure('nodes.list')).message).toContain('nodes.list');
		await refused('guests.start', V, 'Nothing was changed', 403);
	});

	it('gives no list that has holes', async () => {
		for (const hole of [null, [], 7]) {
			first = (at) =>
				at === 'GET /nodes/pve1/tasks'
					? reply([hole])
					: at === 'GET /cluster/resources'
						? reply([...Object.values(all), hole])
						: undefined;
			for (const id of ['tasks.list', 'guests.list'] as const)
				expect((await failure(id)).message).toContain(
					'the list could not be read',
				);
		}
	});

	it('asks one node for one page only, and puts those of several in one order', async () => {
		for (let one = 0; one < 9; one += 1) {
			clock += 1000;
			begin('vzdump', one);
		}
		const about = (found: Loose) => found.tasks.map((one: Loose) => one.about);
		const asked = () =>
			calls
				.filter(({ at }) => /\/tasks$/.test(at))
				.map(({ query }) => [query.get('start'), query.get('limit')]);
		const page = await run('tasks.list', { offset: 6, limit: 2 });
		expect([page.total, about(page)]).toEqual([9, ['2', '1']]);
		expect(
			about(await run('tasks.list', { node: 'pve1', offset: 8, limit: 5 })),
		).toEqual(['0']);
		expect(asked()).toEqual([
			['6', '2'],
			['8', '5'],
		]);
		nodes = ['pve1', 'pve2'];
		calls = [];
		const other = tasks.filter((_, at) => at % 2);
		const own = tasks.filter((_, at) => !(at % 2));
		first = (at) =>
			/\/pve[12]\/tasks$/.test(at)
				? reply(at.includes('pve2') ? other : own, {
						total: at.includes('pve2') ? other.length : own.length,
					})
				: undefined;
		expect(about(await run('tasks.list', { offset: 2, limit: 3 }))).toEqual([
			'6',
			'5',
			'4',
		]);
		expect(asked()).toEqual([
			['0', '5'],
			['0', '5'],
		]);
	});

	it('does not wait for ever', async () => {
		ends.qmstart = undefined;
		expect(await run('guests.start', V)).toMatchObject({
			changed: true,
			done: false,
		});
		expect(clock - 1_800_000_000_000).toBeLessThan(20_000);
	});

	it('goes on waiting when a look at it fails', async () => {
		let failed = 0;
		first = (at) =>
			/\/status$/.test(at) && failed++ < 2
				? new Response('', { status: 596 })
				: undefined;
		expect((await run('guests.start', V)).done).toBe(true);
	});

	it('gives the last lines of a log', async () => {
		const { upid } = begin('vzdump', 101);
		expect(await run('tasks.readLog', { task_id: upid, lines: 2 })).toEqual({
			task_id: upid,
			total: 250,
			lines: ['line 249', 'line 250'],
		});
		expect(
			(await run('tasks.readLog', { task_id: upid, contains: 'line 7' })).lines,
		).toHaveLength(11);
	});

	it('stops one, and leaves one that is over', async () => {
		ends.vzdump = undefined;
		const { upid } = begin('vzdump', 101);
		expect(await run('tasks.stop', { task_id: upid })).toMatchObject({
			changed: true,
		});
		calls = [];
		expect((await run('tasks.stop', { task_id: upid })).changed).toBe(false);
		expect(wrote()).toEqual([]);
	});
});

describe('power', () => {
	it.each([
		['guests.start', 'running'],
		['guests.shutdown', 'stopped'],
		['guests.stop', 'stopped'],
		['vms.resume', 'running'],
		['vms.suspend', 'paused'],
	] as const)('%s leaves a guest that is %s already', async (id, status) => {
		all[101]!.status = status;
		expect(await run(id, V)).toMatchObject({ changed: false, status });
		expect(wrote()).toEqual([]);
	});

	it.each([
		['guests.start', 'paused', 'vms.resume lets it go on'],
		['guests.shutdown', 'paused', 'Use vms.resume first'],
		['guests.reboot', 'stopped', 'guests.start starts it'],
		['vms.reset', 'stopped', 'does not run'],
		['vms.suspend', 'stopped', 'does not run'],
		['vms.resume', 'stopped', 'is stopped, not paused'],
	] as const)('%s refuses a guest that is %s', async (id, status, why) => {
		all[101]!.status = status;
		await refused(id, V, why);
	});

	it('knows a hibernated machine, and wakes it', async () => {
		all[101]!.now = { lock: 'suspended' };
		expect((await run('guests.get', V)).status).toBe('hibernated');
		expect((await run('guests.start', V)).changed).toBe(true);
	});

	it('says when a guest has not come back after a reboot', async () => {
		all[101]!.status = 'running';
		expect((await run('guests.reboot', V)).note).toContain(
			'has not started again yet',
		);
		first = (at) => {
			if (
				/status\/current$/.test(at) &&
				wrote().length &&
				clock > 1_800_000_002_000
			)
				all[101]!.status = 'running';
			return undefined;
		};
		clock = 1_800_000_000_000;
		calls = [];
		all[101]!.status = 'running';
		expect(await run('guests.reboot', V)).toMatchObject({
			status: 'running',
			changed: true,
		});
	});

	it('does not start a template, or do things for the other kind of guest', async () => {
		all[101]!.config.template = 1;
		await refused('guests.start', V, 'is a template');
		await refused('vms.suspend', { vmid: 103 }, 'is a container');
		await refused(
			'guests.start',
			{ vmid: 999 },
			'no virtual machine or container 999',
			404,
		);
	});
});

describe('the name beside the number', () => {
	it.each([
		['guests.stop', {}],
		['guests.shutdown', {}],
		['guests.reboot', {}],
		['vms.reset', {}],
		['vms.suspend', {}],
		['vms.runCommand', { command: ['reboot'] }],
		['guests.migrate', { target_node: 'pve2' }],
		['guests.detachDisk', { slot: 'scsi0' }],
		['guests.moveDisk', { slot: 'scsi0', storage: 'local-lvm' }],
		['guests.resizeDisk', { slot: 'scsi0', size_gb: 64 }],
		['guests.setNetwork', { slot: 'net0', bridge: 'vmbr0' }],
		['guests.removeNetwork', { slot: 'net0' }],
		['guests.updateSettings', { cores: 2 }],
		['vms.setCdrom', { iso: null }],
		['vms.setCloudInit', { user: 'kim', drive_storage: 'local-lvm' }],
		['guests.setFirewall', { enabled: true, policy_in: 'DROP' }],
		[
			'guests.addFirewallRule',
			{ direction: 'in', action: 'DROP', enabled: true, macro: 'SSH' },
		],
		['guests.delete', {}],
		['guests.convertToTemplate', {}],
	] as const)('%s wants it, and it has to fit', async (id, args) => {
		expect(inputs[id].safeParse({ ...V, ...args }).success).toBe(false);
		await refused(
			id,
			{ ...V, ...args, guest_name: 'win' },
			'has another name than guest_name',
		);
	});

	it('asks for more than the name', () => {
		for (const id of [
			'guests.updateSettings',
			'guests.setNetwork',
			'guests.setFirewall',
			'vms.setCloudInit',
		] as const)
			expect(inputs[id].safeParse({ ...V, guest_name: 'web1' }).success).toBe(
				false,
			);
	});

	it('takes what the list shows for a guest without one', async () => {
		all[101]!.config.name = undefined;
		all[103]!.config.hostname = undefined;
		await refused('guests.stop', { ...V, guest_name: 'web1' }, 'another name');
		expect(
			(await run('guests.stop', { ...V, guest_name: 'VM 101' })).changed,
		).toBe(false);
		expect(
			(await run('guests.stop', { vmid: 103, guest_name: 'CT103' })).changed,
		).toBe(false);
	});
});

describe('settings', () => {
	it('sends only what changes, with the digest, and sees that it is so', async () => {
		expect(
			await run('guests.updateSettings', {
				...V,
				cores: 2,
				tags: ['web', 'office'],
				start_at_boot: true,
				description: '',
			}),
		).toMatchObject({ changed: true });
		expect(wrote()).toEqual([
			{
				at: 'POST /nodes/pve1/qemu/101/config',
				body: {
					cores: 2,
					tags: 'web;office',
					onboot: 1,
					description: '',
					digest: 'd1',
				},
			},
		]);
		calls = [];
		expect(
			await run('guests.updateSettings', {
				...V,
				cores: 2,
				tags: ['office', 'web'],
				protection: false,
			}),
		).toMatchObject({ changed: false });
		expect(wrote()).toEqual([]);
	});

	it('takes values away with null, and keeps the other parts of a setting', async () => {
		all[101]!.config = {
			...all[101]!.config,
			startup: 'order=1',
			agent: '1,type=virtio',
			cpu: 'host,flags=+aes',
		};
		await run('guests.updateSettings', {
			...V,
			startup: null,
			guest_agent: false,
			cpu_type: 'x86-64-v3',
		});
		expect(wrote()[0]!.body).toEqual({
			agent: 'enabled=0,type=virtio',
			cpu: 'cputype=x86-64-v3,flags=+aes',
			delete: 'startup',
			digest: 'd1',
		});
	});

	it('changes a container within the request', async () => {
		await run('guests.updateSettings', {
			vmid: 103,
			name: 'db2',
			dns_servers: ['1.1.1.1', '9.9.9.9'],
		});
		expect(wrote()).toEqual([
			{
				at: 'PUT /nodes/pve1/lxc/103/config',
				body: { hostname: 'db2', nameserver: '1.1.1.1 9.9.9.9', digest: 'd1' },
			},
		]);
	});

	it.each([
		['guests.updateSettings', { ...V, swap_mb: 5 }, 'only for containers'],
		[
			'guests.updateSettings',
			{ vmid: 103, sockets: 2 },
			'only for virtual machines',
		],
		['guests.updateSettings', { ...V, boot_order: ['scsi9'] }, 'no scsi9'],
		['guests.setNetwork', { ...V, vlan: 5 }, 'needs bridge'],
		['guests.setNetwork', { ...V, bridge: 'vmbr7' }, 'no bridge of this name'],
		[
			'guests.setNetwork',
			{ ...V, slot: 'net0', ipv4: 'dhcp' },
			'for containers only',
		],
		[
			'guests.setNetwork',
			{ vmid: 103, slot: 'net0', model: 'virtio' },
			'for virtual machines only',
		],
		['guests.removeNetwork', { ...V, slot: 'net5' }, 'no network card'],
		['vms.setCloudInit', { ...V, user: 'kim' }, 'has no drive for cloud-init'],
		[
			'vms.setCdrom',
			{ ...V, slot: 'sata0', iso: null, vmid: 103 },
			'is a container',
		],
		[
			'guests.addDisk',
			{ ...V, storage: 'local', size_gb: 5 },
			'does not take images',
		],
		[
			'guests.addDisk',
			{ ...V, storage: 'local-lvm', size_gb: 5, mount_path: '/srv' },
			'for containers only',
		],
		[
			'guests.addDisk',
			{ vmid: 103, storage: 'local-lvm', size_gb: 5 },
			'needs mount_path',
		],
		['guests.resizeDisk', { ...V, slot: 'scsi0', size_gb: 5 }, 'can only grow'],
		[
			'guests.resizeDisk',
			{ ...V, slot: 'scsi5', size_gb: 5 },
			'has nothing at scsi5',
		],
		[
			'guests.detachDisk',
			{ vmid: 103, slot: 'rootfs' },
			'cannot be without its rootfs',
		],
		[
			'guests.moveDisk',
			{ ...V, slot: 'scsi0', storage: 'gone' },
			'no storage of this name',
		],
	] as const)('%s refuses %j', async (id, args, why) => refused(id, args, why));

	it('deletes only the unused disk that was named', async () => {
		all[101]!.config.unused0 = 'local-lvm:vm-101-disk-5';
		const U = { ...V, slot: 'unused0', volume: 'local-lvm:vm-101-disk-5' };
		await refused(
			'guests.deleteUnusedDisk',
			{ ...U, volume: 'local-lvm:vm-101-disk-4' },
			'is another volume',
		);
		expect(taken('guests.deleteUnusedDisk', { ...V, slot: 'unused0' })).toBe(
			false,
		);
		expect(taken('guests.deleteUnusedDisk', { ...U, slot: 'scsi0' })).toBe(
			false,
		);
		expect(await run('guests.deleteUnusedDisk', U)).toMatchObject({
			slot: 'unused0',
			volume: 'local-lvm:vm-101-disk-5',
			changed: true,
		});
		expect(wrote().at(-1)!.body).toMatchObject({ delete: 'unused0' });
	});

	/** A guest that runs, and takes nothing before its next start. */
	const stiff = (
		guest: Loose,
		{ delete: gone, revert: _, ...values }: Loose,
	) => {
		for (const [name, value] of Object.entries(values))
			guest.pending[name] = String(value);
		for (const name of String(gone ?? '')
			.split(',')
			.filter(Boolean))
			guest.pending[name] = null;
		return 'Parameter verification failed. hotplug problem - interface vmbr0 is down';
	};
	const LATE = 'POST /nodes/pve1/qemu/100/config';

	it('takes back what a running guest did not take', async () => {
		apply = stiff;
		await kept(
			'guests.setNetwork',
			{ vmid: 100, bridge: 'vmbr0' },
			'hotplug problem',
		);
		expect(wrote()[1]).toEqual({
			at: LATE,
			body: { revert: 'net1', digest: 'd1' },
		});
		expect(all[100]!.pending).toEqual({});
	});

	it('names the task that is still taking a change back', async () => {
		apply = stiff;
		first = (at) =>
			/:qmconfig:.*status$/.test(decodeURIComponent(at)) && wrote().length > 1
				? reply({ status: 'running', type: 'qmconfig', node: 'pve1' })
				: undefined;
		await unclear(
			'guests.setNetwork',
			{ vmid: 100, bridge: 'vmbr0' },
			'is still taking the change back. tasks.get shows how task UPID:pve1:',
		);
	});

	it('puts back what waited before', async () => {
		apply = stiff;
		Object.assign(all[100]!.config, { tags: 'old', onboot: '1' });
		Object.assign(all[100]!.pending, { cores: '4', tags: null, onboot: '0' });
		await kept(
			'guests.updateSettings',
			{ vmid: 100, cores: 2, tags: ['new'], memory_mb: 1024 },
			'hotplug problem',
		);
		expect(wrote()[1]).toEqual({
			at: LATE,
			body: { cores: '4', revert: 'memory', delete: 'tags', digest: 'd1' },
		});
		expect(all[100]!.pending).toEqual({ cores: '4', tags: null, onboot: '0' });
	});

	it('does not ask again for a removal by force, and says so', async () => {
		apply = stiff;
		Object.assign(all[100]!.pending, { tags: FORCED });
		await unclear(
			'guests.updateSettings',
			{ vmid: 100, tags: ['new'] },
			'what waited for tags before does not wait any more, after the server said no',
		);
		expect(wrote()[1]).toEqual({
			at: LATE,
			body: { revert: 'tags', digest: 'd1' },
		});
	});

	it('does not say that something waits when somebody else took it out', async () => {
		all[100]!.pending = { cores: '4' };
		apply = (guest) => {
			guest.pending = {};
			return 'hotplug problem';
		};
		await unclear(
			'guests.updateSettings',
			{ vmid: 100, cores: 2 },
			'what waited for cores before does not wait any more',
		);
	});

	it('says what it could not take back, and leaves alone what somebody else has set', async () => {
		apply = stiff;
		first = (at, body) =>
			at === LATE && body.revert ? no(500, 'VM is locked') : undefined;
		await unclear(
			'guests.setNetwork',
			{ vmid: 100, bridge: 'vmbr0' },
			'net1 still waits for the next start of the guest, after the server said no',
		);
		calls = [];
		all[100]!.pending = {};
		apply = (guest, body) => {
			guest.pending.cores = '8';
			return stiff(guest, { ...body, cores: 8 });
		};
		await unclear(
			'guests.updateSettings',
			{ vmid: 100, cores: 2 },
			'cores still waits',
		);
		expect(wrote()).toHaveLength(1);
	});

	it('does not know which password a guest has after a failure', async () => {
		Object.assign(all[101]!.config, {
			ide2: 'local-lvm:vm-101-cloudinit,media=cdrom',
			cipassword: '**********',
		});
		apply = () => 'no space left';
		await unclear(
			'vms.setCloudInit',
			{ ...V, password: 'correct horse battery' },
			'the password may be the new one already',
		);
	});

	it('shows what waits also when nothing has to be changed', async () => {
		all[100]!.pending.cores = '4';
		expect(
			await run('guests.updateSettings', { vmid: 100, cores: 4 }),
		).toMatchObject({
			changed: false,
			pending: [{ setting: 'cores', now: '1', next: '4' }],
		});
		const { pending } = outputs['guests.getConfig'].parse(
			await run('guests.getConfig', { vmid: 100 }),
		);
		const waits: string | number | null | undefined = pending?.[0]?.next;
		expect(waits).toBe('4');
		// What is declared is checked too.
		expect(
			outputs['guests.getConfig'].safeParse({ pending: [{ setting: {} }] })
				.success,
		).toBe(false);
		expect(wrote()).toEqual([]);
	});

	it('changes nothing when somebody else was faster', async () => {
		all[101]!.config.cores = 3;
		apply = (guest) => {
			guest.config.memory = '4096';
			return 'detected modified configuration - file changed by other user? Try again';
		};
		await kept(
			'guests.updateSettings',
			{ ...V, cores: 2 },
			'detected modified configuration',
		);
	});

	it('says so when only a part of it was done', async () => {
		apply = (guest, body) => {
			guest.config.cores = body.cores;
			return 'memory: hotplug problem';
		};
		await unclear(
			'guests.updateSettings',
			{ ...V, cores: 2, memory_mb: 1024 },
			'a part of it was done before the server said no: memory: hotplug problem',
		);
		await unclear(
			'guests.updateSettings',
			{ vmid: 103, cores: 3, memory_mb: 1024 },
			'a part of it was done',
		);
	});

	it('does not call a change done that the configuration does not show', async () => {
		apply = (_, body) => {
			Reflect.deleteProperty(body, 'cores');
			return undefined;
		};
		first = (at) =>
			at === 'POST /nodes/pve1/qemu/101/config'
				? start('qmconfig', 101, () => undefined)
				: undefined;
		await unclear(
			'guests.updateSettings',
			{ ...V, cores: 2 },
			'shows other values than those sent',
		);
	});

	it('keeps the address of a card that it changes', async () => {
		expect(
			await run('guests.setNetwork', {
				...V,
				slot: 'net0',
				vlan: 20,
				connected: false,
			}),
		).toMatchObject({
			slot: 'net0',
			mac: 'BC:24:11:00:00:01',
			vlan: 20,
			connected: false,
			firewall: true,
			changed: true,
		});
		expect(wrote()[0]!.body.net0).toBe(
			'bridge=vmbr0,firewall=1,model=virtio,macaddr=BC:24:11:00:00:01,tag=20,link_down=1',
		);
		expect(
			(await run('guests.setNetwork', { ...V, slot: 'net0', vlan: 20 }))
				.changed,
		).toBe(false);
	});

	it('adds, grows and moves disks', async () => {
		expect(
			await run('guests.addDisk', { ...V, storage: 'local-lvm', size_gb: 5 }),
		).toMatchObject({ slot: 'scsi1', size: '5G', changed: true });
		expect(
			await run('guests.resizeDisk', { ...V, slot: 'scsi0', size_gb: 64 }),
		).toMatchObject({ size: '64G', changed: true });
		expect(
			(await run('guests.resizeDisk', { ...V, slot: 'scsi0', size_gb: 64 }))
				.changed,
		).toBe(false);
		stores.push({
			storage: 'fast',
			node: 'pve1',
			status: 'available',
			content: 'images',
		});
		expect(
			await run('guests.moveDisk', { ...V, slot: 'scsi0', storage: 'fast' }),
		).toMatchObject({ storage: 'fast', changed: true });
		// Without a word about it, the old copy stays.
		expect(wrote().at(-1)!.body).toMatchObject({ delete: 0 });
	});
});

describe('making, copying and deleting', () => {
	const NEW = { name: 'web5', storage: 'local-lvm', cores: 1, memory_mb: 512 };
	it('makes a machine, and sees whether it started', async () => {
		expect(
			await run('vms.create', {
				...NEW,
				disk_gb: 8,
				bridge: 'vmbr0',
				start: true,
			}),
		).toMatchObject({
			vmid: 105,
			node: 'pve1',
			status: 'running',
			changed: true,
			done: true,
		});
		expect(wrote()[0]!.body).toMatchObject({
			vmid: 105,
			scsi0: 'local-lvm:8,iothread=1',
			net0: 'model=virtio,bridge=vmbr0,firewall=1',
		});
		ends.vzstart = 'startup for container failed';
		const made = await run('containers.create', {
			...NEW,
			vmid: 106,
			template: 'local:vztmpl/a.tar.zst',
			disk_gb: 8,
			start: true,
		});
		expect(made).toMatchObject({ changed: true, status: 'stopped' });
		expect(made.note).toContain(
			'It was made, but it did not start: startup for container failed',
		);
		expect(wrote().at(-1)!.body).toMatchObject({ unprivileged: 1 });
	});

	it('tells a start that goes on from one that ended', async () => {
		ends.qmstart = undefined;
		expect(
			(await run('vms.create', { ...NEW, disk_gb: 8, start: true })).note,
		).toContain('It is starting');
		ends = {};
		first = (at) =>
			at.endsWith('/106/status/current')
				? reply({ status: 'stopped' })
				: undefined;
		expect(
			(await run('vms.create', { ...NEW, vmid: 106, disk_gb: 8, start: true }))
				.note,
		).toContain('It started, and does not run any more');
		first = (at) => {
			if (at.endsWith('/107/status/current'))
				throw new TypeError('fetch failed');
			return undefined;
		};
		expect(
			(await run('vms.create', { ...NEW, vmid: 107, disk_gb: 8, start: true }))
				.note,
		).toBe('It started. guests.get shows whether it runs');
		// The server lost the end of the task, and the guest cannot be seen either.
		ends.qmstart = '';
		first = (at) => {
			if (at.endsWith('/108/status/current'))
				throw new TypeError('fetch failed');
			return undefined;
		};
		expect(
			await run('vms.create', { ...NEW, vmid: 108, disk_gb: 8, start: true }),
		).toMatchObject({
			changed: true,
			note: 'It was made, but the server does not say how its start ended. tasks.list with this vmid shows more',
		});
	});

	it('leaves the original alone while it is copied', async () => {
		await Promise.all([
			run('guests.clone', { ...V, name: 'web6' }),
			run('guests.updateSettings', { ...V, cores: 2 }),
		]);
		const at = (what: RegExp) =>
			calls.map((one) => one.at).findLastIndex((one) => what.test(one));
		expect(at(/POST .*101\/config$/)).toBeGreaterThan(at(/qmclone.*status$/));
	});

	it('takes no id and no bridge that is not there', async () => {
		await refused(
			'vms.create',
			{ ...NEW, disk_gb: 8, vmid: 101 },
			'101 belongs to another',
		);
		await refused(
			'vms.create',
			{ ...NEW, disk_gb: 8, bridge: 'vmbr7' },
			'no bridge of this name',
		);
		await refused(
			'containers.create',
			{ ...NEW, template: 'local:vztmpl/a.tar.zst', disk_gb: 8, node: 'pve9' },
			'no node of this name',
		);
		nodes = ['pve1', 'pve2'];
		await refused('vms.create', { ...NEW, disk_gb: 8 }, 'several nodes');
		expect(taken('vms.create', NEW)).toBe(false);
		expect(
			taken('vms.create', {
				...NEW,
				disk_gb: 8,
				image: 'local:import/a.qcow2',
			}),
		).toBe(false);
	});

	it('gives no id that an earlier guest still has backups of', async () => {
		const of = (kind: string, vmid: number) =>
			files.push({
				volid: `local:backup/vzdump-${kind}-${vmid}-2026_12_01-03_00_00.tar.zst`,
				content: 'backup',
				vmid,
				size: 5,
			});
		of('qemu', 105);
		of('qemu', 107);
		of('lxc', 106);
		all[106] = ct(106, 'db2');
		expect((await run('vms.create', { ...NEW, disk_gb: 8 })).vmid).toBe(108);
		// Backups are kept apart by the kind of their guest.
		expect(
			(
				await run('containers.create', {
					...NEW,
					template: 'local:vztmpl/a.tar.zst',
					disk_gb: 8,
				})
			).vmid,
		).toBe(105);
		calls = [];
		await refused(
			'vms.create',
			{ ...NEW, disk_gb: 8, vmid: 107 },
			'local still has backups of an earlier guest 107',
		);
		await refused(
			'guests.clone',
			{ ...V, name: 'web6', new_vmid: 107 },
			'backups of an earlier guest 107',
		);
	});

	it('says which storages it could not look into for backups', async () => {
		stores.push({
			storage: 'nas',
			node: 'pve1',
			status: 'unknown',
			content: 'backup',
			shared: 1,
		});
		expect(await run('vms.create', { ...NEW, disk_gb: 8 })).toMatchObject({
			vmid: 105,
			unread_storages: [{ storage: 'nas', node: 'pve1' }],
		});
		expect(
			(await run('guests.clone', { ...V, name: 'web6', new_vmid: 109 }))
				.unread_storages,
		).toEqual([{ storage: 'nas', node: 'pve1' }]);
	});

	it('makes no privileged container, and says what starts with the node', async () => {
		await run('containers.create', {
			...NEW,
			template: 'local:vztmpl/a.tar.zst',
			disk_gb: 8,
		});
		expect(wrote()[0]!.body.unprivileged).toBe(1);
		expect(
			inputs['containers.create'].safeParse({
				...NEW,
				template: 'local:vztmpl/a.tar.zst',
				disk_gb: 8,
				privileged: true,
			}).success,
		).toBe(false);
		expect(
			(await run('guests.clone', { ...V, name: 'web6' })).start_at_boot,
		).toBe(false);
		all[101]!.config.onboot = 1;
		expect(
			(await run('guests.clone', { ...V, name: 'web7', new_vmid: 109 }))
				.start_at_boot,
		).toBe(true);
	});

	it('gives two new guests at the same time two ids', async () => {
		first = (at) =>
			at === 'GET /cluster/nextid'
				? reply(String(Math.max(...Object.keys(all).map(Number)) + 1))
				: undefined;
		const made = await Promise.all([
			run('vms.create', { ...NEW, disk_gb: 8 }),
			run('guests.clone', { ...V, name: 'web6' }),
		]);
		expect(made.map(({ vmid }) => vmid)).toEqual([104, 105]);
	});

	it('deletes only the guest that is meant, and only when it is off', async () => {
		await refused(
			'guests.delete',
			{ ...V, guest_name: 'web2' },
			'has another name',
		);
		await refused(
			'guests.delete',
			{ vmid: 100, guest_name: 'win' },
			'is not off',
		);
		all[101]!.config.protection = 1;
		await refused(
			'guests.delete',
			{ ...V, guest_name: 'web1' },
			'is protected',
		);
		all[101]!.config.protection = 0;
		expect(
			await run('guests.delete', { ...V, guest_name: 'web1' }),
		).toMatchObject({ changed: true, done: true });
		const last = calls.find(({ at }) => at.startsWith('DELETE'))!;
		expect(Object.fromEntries(last.query)).toEqual({
			purge: '0',
			'destroy-unreferenced-disks': '0',
		});
	});

	it('does not call a guest deleted that is still there', async () => {
		first = (at) =>
			at.startsWith('DELETE')
				? start('qmdestroy', 101, () => undefined)
				: undefined;
		await unclear(
			'guests.delete',
			{ ...V, guest_name: 'web1' },
			'the guest is still there',
		);
	});

	it('makes templates of both kinds', async () => {
		expect(
			(await run('guests.convertToTemplate', { ...V, guest_name: 'web1' }))
				.changed,
		).toBe(true);
		expect(
			(await run('guests.convertToTemplate', { ...V, guest_name: 'web1' }))
				.changed,
		).toBe(false);
		// The server does not name the task of a container.
		expect(
			await run('guests.convertToTemplate', { vmid: 103, guest_name: 'db1' }),
		).toMatchObject({ changed: true, done: true });
		await refused(
			'guests.convertToTemplate',
			{ vmid: 100, guest_name: 'win' },
			'is not off',
			400,
			2,
		);
		await refused(
			'guests.convertToTemplate',
			{ vmid: 100, guest_name: 'web1' },
			'another name',
			400,
			2,
		);
		await refused(
			'guests.clone',
			{ vmid: 100, name: 'x', full_copy: false },
			'only a template',
			400,
			2,
		);
	});

	it('moves a guest to another node', async () => {
		nodes = ['pve1', 'pve2'];
		await refused(
			'guests.migrate',
			{ ...V, target_node: 'pve3' },
			'no node of this name',
		);
		await refused(
			'guests.migrate',
			{ vmid: 100, target_node: 'pve2' },
			'while_running moves it without a stop',
		);
		all[100]!.migrate = {
			local_disks: [{ volid: 'a' }],
			not_allowed_nodes: { pve2: { unavailable_storages: ['fast'] } },
		};
		await refused(
			'guests.migrate',
			{ vmid: 100, target_node: 'pve2', while_running: true },
			'has no storage fast',
		);
		expect(
			(await run('guests.migrate', { ...V, target_node: 'pve1' })).changed,
		).toBe(false);
		first = (at) =>
			at.startsWith('GET /nodes/pve2/qemu')
				? reply({ status: 'running' })
				: undefined;
		expect(
			await run('guests.migrate', {
				vmid: 100,
				target_node: 'pve2',
				while_running: true,
				target_storage: 'local-lvm',
			}),
		).toMatchObject({ node: 'pve2', changed: true });
		expect(wrote()[0]!.body).toEqual({
			target: 'pve2',
			online: 1,
			targetstorage: 'local-lvm',
			'with-local-disks': 1,
		});
	});
});

describe('snapshots', () => {
	it('makes and deletes them', async () => {
		const S = { ...V, snapshot: 'before-update' };
		const N = { ...S, guest_name: 'web1' };
		await refused(
			'guests.createSnapshot',
			{ ...S, with_memory: true },
			'does not run',
		);
		await refused(
			'guests.createSnapshot',
			{ ...S, vmid: 103, with_memory: true },
			'virtual machines only',
		);
		await refused(
			'guests.rollbackSnapshot',
			N,
			'no snapshot of this name',
			404,
		);
		expect((await run('guests.createSnapshot', S)).changed).toBe(true);
		await refused('guests.createSnapshot', S, 'of this name already', 400, 1);
		expect((await run('guests.listSnapshots', V)).snapshots).toEqual([
			{
				snapshot: 'before-update',
				created_at: '1970-01-01T00:00:05.000Z',
				with_memory: false,
				latest: true,
			},
		]);
		for (const id of [
			'guests.rollbackSnapshot',
			'guests.deleteSnapshot',
		] as const)
			await refused(id, { ...N, guest_name: 'win' }, 'another name', 400, 1);
		// Another guest gets the number while the snapshots are read.
		for (const id of [
			'guests.rollbackSnapshot',
			'guests.deleteSnapshot',
		] as const) {
			first = (at) => {
				if (at.endsWith('/snapshot')) all[101]!.config.name = 'win';
				return undefined;
			};
			await refused(id, N, 'another name', 400, 1);
			all[101]!.config.name = 'web1';
		}
		first = () => undefined;
		expect((await run('guests.deleteSnapshot', N)).changed).toBe(true);
		expect(taken('guests.createSnapshot', { ...V, snapshot: 'current' })).toBe(
			false,
		);
	});
});

describe('firewall', () => {
	const IN = { ...V, direction: 'in', action: 'ACCEPT', enabled: true };
	it('adds, changes, moves and deletes rules', async () => {
		await refused('guests.addFirewallRule', IN, 'for all traffic');
		for (const source of [
			'0.0.0.0/0',
			'::/0',
			'0.0.0.0/1,128.0.0.0/1',
			'128.0.0.0/2,0.0.0.0/2',
			'0.0.0.0-255.255.255.255',
			'1.0.0.0-223.255.255.255',
			'2000::/3',
			'10.0.0.1,0::0/0',
		]) {
			await refused(
				'guests.addFirewallRule',
				{ ...IN, source },
				'for all traffic',
			);
			await refused(
				'guests.addFirewallRule',
				{ ...IN, destination: source },
				'for all traffic',
			);
		}
		await run('guests.addFirewallRule', { ...IN, macro: 'SSH' });
		const { digest } = await run('guests.addFirewallRule', {
			...IN,
			protocol: 'tcp',
			destination_port: '443',
			comment: 'Web',
		});
		calls = [];
		await refused(
			'guests.updateFirewallRule',
			{ ...V, position: 0, digest: 'b'.repeat(40), action: 'DROP' },
			'have changed since then',
		);
		await refused(
			'guests.updateFirewallRule',
			{ ...V, position: 5, digest, action: 'DROP' },
			'no rule at this position',
		);
		await refused(
			'guests.updateFirewallRule',
			{ ...V, position: 1, digest, macro: null },
			'for all traffic',
		);
		await refused(
			'guests.updateFirewallRule',
			{ ...V, position: 0, digest, action: 'DROP', move_to: 2 },
			'the last position is 1',
		);
		const changed = await run('guests.updateFirewallRule', {
			...V,
			position: 0,
			digest,
			action: 'DROP',
			comment: null,
			move_to: 1,
		});
		expect(
			changed.rules.map((one: Loose) => [
				one.position,
				one.action,
				one.macro,
				one.comment,
			]),
		).toEqual([
			[0, 'ACCEPT', 'SSH', undefined],
			[1, 'DROP', undefined, undefined],
		]);
		// The second request goes by the rules as they are after the first one.
		const [, , moved] = wrote();
		expect(moved).toBeUndefined();
		expect(wrote()[1]!.body).toEqual({
			moveto: 2,
			digest: expect.not.stringMatching(digest),
		});
		const { rules } = await run('guests.deleteFirewallRule', {
			...V,
			position: '1',
			digest: changed.digest,
		});
		expect(rules).toHaveLength(1);
		const now = await run('guests.getFirewall', V);
		await refused(
			'guests.updateFirewallRule',
			{
				...V,
				position: 0,
				digest: now.digest,
				macro: null,
				source: '0.0.0.0/0',
			},
			'for all traffic',
			400,
			3,
		);
	});

	it.each([
		'10.0.0.0/8',
		'192.168.1.0/24,10.0.0.5-10.0.0.9',
		'2001:db8::/32',
		'::ffff:10.0.0.1',
		'office',
		'+trusted',
		'0.0.0.0/2',
	])('takes a rule for %s', async (source) => {
		expect(
			(await run('guests.addFirewallRule', { ...IN, source })).changed,
		).toBe(true);
	});

	it('goes by the rules, not by how many there are', async () => {
		const SSH = { ...IN, macro: 'SSH' };
		const rules = all[101]!.rules as Loose[];
		await run('guests.addFirewallRule', SSH);
		expect((await run('guests.addFirewallRule', SSH)).rules).toHaveLength(2);
		// Somebody else adds or deletes one, and this one gets lost.
		first = (at) =>
			at.startsWith('POST')
				? (rules.unshift({ type: 'in', action: 'DROP', source: '10.0.0.1' }),
					reply(null))
				: undefined;
		await unclear('guests.addFirewallRule', SSH, 'shows other values');
		first = (at) =>
			at.startsWith('DELETE') ? (rules.shift(), reply(null)) : undefined;
		const { digest } = await run('guests.getFirewall', V);
		await unclear(
			'guests.deleteFirewallRule',
			{ ...V, position: 1, digest },
			'shows other values',
		);
	});

	it('does not move another rule', async () => {
		await run('guests.addFirewallRule', { ...IN, macro: 'SSH' });
		const { digest } = await run('guests.addFirewallRule', {
			...IN,
			macro: 'HTTPS',
		});
		first = (_, body) => {
			if (body.moveto !== undefined)
				all[101]!.rules.unshift({
					type: 'in',
					action: 'DROP',
					source: '10.0.0.1',
				});
			return undefined;
		};
		await unclear(
			'guests.updateFirewallRule',
			{ ...V, position: 0, digest, comment: 'Web', move_to: 1 },
			'may still be at its old place',
		);
		expect(all[101]!.rules.map((one: Loose) => one.macro)).toEqual([
			undefined,
			'HTTPS',
			'SSH',
		]);
	});

	it('does not close a guest by surprise', async () => {
		await refused(
			'guests.setFirewall',
			{ ...V, enabled: true },
			'say what happens to traffic',
		);
		expect(
			await run('guests.setFirewall', {
				...V,
				enabled: true,
				policy_in: 'ACCEPT',
			}),
		).toMatchObject({
			enabled: true,
			cluster_enabled: false,
			policy_in: 'ACCEPT',
			policy_out: 'ACCEPT',
			networks_without_firewall: [],
			changed: true,
		});
		expect(
			(await run('guests.setFirewall', { ...V, enabled: true })).changed,
		).toBe(false);
	});
});

describe('backups', () => {
	it('makes one and deletes no older ones', async () => {
		expect(
			await run('backups.create', {
				...V,
				storage: 'local',
				notes: 'C:\\new\nline',
			}),
		).toMatchObject({
			changed: true,
			done: true,
			file_id: 'local:backup/vzdump-qemu-101-2027_01_15-08_00_00.vma.zst',
			size_bytes: 7,
		});
		expect(wrote()[0]!.body).toEqual({
			vmid: 101,
			storage: 'local',
			mode: 'snapshot',
			compress: 'zstd',
			remove: 0,
			'notes-template': 'C:\\\\new\\nline',
		});
		calls = [];
		await refused(
			'backups.create',
			{ ...V, storage: 'local', notes: '{{node}}' },
			'cannot have {{',
		);
		await refused(
			'backups.create',
			{ ...V, storage: 'local-lvm' },
			'does not take backups',
		);
	});

	it('shows what is in one without a password', async () => {
		const { settings, name } = await run('backups.getConfig', {
			file_id: BACKUP,
		});
		expect(name).toBe('web1');
		expect(settings).toEqual([{ setting: 'cipassword', value: '[hidden]' }]);
	});

	it('overwrites only the guest that is meant', async () => {
		const F = { file_id: BACKUP, overwrite: true };
		await refused('backups.restore', F, 'which guest to overwrite');
		await refused(
			'backups.restore',
			{ ...F, vmid: 101 },
			'guest_name has to be the present name',
		);
		await refused(
			'backups.restore',
			{ ...F, vmid: 103, guest_name: 'db1' },
			'is not one',
		);
		await refused(
			'backups.restore',
			{ ...F, overwrite: false, vmid: 101 },
			'belongs to another',
		);
		await refused(
			'backups.restore',
			{ ...F, overwrite: false, guest_name: 'web1' },
			'only for a guest that is overwritten',
		);
		all[101]!.status = 'running';
		await refused(
			'backups.restore',
			{ ...F, vmid: 101, guest_name: 'web1' },
			'is not off',
		);
		all[101]!.status = 'stopped';
		ends.restore = "backup belongs to another guest: its uid 'a' differs";
		await kept(
			'backups.restore',
			{ ...F, vmid: 101, guest_name: 'web1' },
			'of another guest than the one that is 101 now',
		);
		ends.restore = 'no space left';
		await unclear(
			'backups.restore',
			{ ...F, vmid: 101, guest_name: 'web1' },
			'the task failed: no space left',
		);
		ends = {};
		expect(
			await run('backups.restore', { ...F, vmid: 101, guest_name: 'web1' }),
		).toMatchObject({ vmid: 101, changed: true });
		expect(wrote().at(-1)!.body).toMatchObject({
			force: 1,
			unique: 0,
			start: 0,
		});
	});

	it('does not overwrite a guest with the backup of another one', async () => {
		const F = {
			file_id: BACKUP,
			overwrite: true,
			vmid: 101,
			guest_name: 'web1',
		};
		saved = 'name: web-old\nscsi0: local-lvm:vm-101-disk-0,size=32G\n';
		await refused(
			'backups.restore',
			F,
			'this backup is of web-old, and 101 is web1 now',
		);
		saved = 'scsi0: local-lvm:vm-101-disk-0,size=32G\n';
		await refused(
			'backups.restore',
			F,
			'this backup is of VM 101, and 101 is web1 now',
		);
		first = (at) =>
			at.endsWith('/extractconfig')
				? no(500, 'unable to extract configuration from backup')
				: undefined;
		await refused(
			'backups.restore',
			F,
			'the settings in this backup could not be read',
		);
	});

	it('does not start a copy while its original runs', async () => {
		const C = { file_id: BACKUP, overwrite: false, start: true };
		all[101]!.status = 'running';
		await refused('backups.restore', C, '101, the original, is not off');
		all[101]!.status = 'paused';
		await refused('backups.restore', C, '101, the original, is not off');
		all[101]!.status = 'stopped';
		saved += 'onboot: 1\n';
		// The list shows a new guest without its name for a while.
		first = (at) =>
			at === 'GET /cluster/resources' &&
			calls.at(-1)!.query.get('type') === 'vm'
				? reply(
						Object.values(all).map(({ vmid, type, node, status, config }) => ({
							vmid,
							type,
							node,
							status,
							name: vmid === 105 ? 'VM 105' : (config.name ?? config.hostname),
						})),
					)
				: undefined;
		expect(await run('backups.restore', C)).toMatchObject({
			vmid: 105,
			name: 'web1',
			status: 'running',
			start_at_boot: true,
		});
	});

	it('brings a privileged container back only with a yes', async () => {
		const file_id = 'local:backup/vzdump-lxc-103-2026_12_01-03_00_00.tar.zst';
		files.push({ volid: file_id, content: 'backup', vmid: 103, size: 5 });
		const C = { file_id, overwrite: false, storage: 'local-lvm' };
		saved = 'hostname: db1\nrootfs: local-lvm:vm-103-disk-0,size=8G\n';
		await refused('backups.restore', C, 'ROOT ON THE NODE TOO');
		expect(
			(await run('backups.restore', { ...C, privileged: true })).changed,
		).toBe(true);
		calls = [];
		saved += 'unprivileged: 1\n';
		await refused(
			'backups.restore',
			{ ...C, privileged: true },
			'not of a privileged container',
		);
		await refused(
			'backups.restore',
			{ file_id: BACKUP, overwrite: false, privileged: true },
			'for containers only',
		);
		first = (at) =>
			at.endsWith('/extractconfig')
				? no(500, 'unable to extract configuration from backup')
				: undefined;
		await refused(
			'backups.restore',
			C,
			'nobody knows whether the container is privileged',
		);
	});

	it('wants to know the node when several can reach a backup', async () => {
		stores = stores.filter(({ storage }) => storage !== 'local');
		for (const node of ['pve1', 'pve2'])
			stores.push({
				storage: 'local',
				node,
				status: 'available',
				content: 'backup',
				shared: 1,
			});
		await refused(
			'backups.restore',
			{ file_id: BACKUP, overwrite: false },
			'several nodes can reach this backup',
		);
		expect(
			(
				await run('backups.restore', {
					file_id: BACKUP,
					overwrite: false,
					node: 'pve1',
				})
			).node,
		).toBe('pve1');
	});

	it('gives a copy beside its original new addresses', async () => {
		await run('backups.restore', { file_id: BACKUP, overwrite: false });
		expect(wrote()[0]!.body).toEqual({
			vmid: 105,
			unique: 1,
			start: 0,
			archive: BACKUP,
		});
		Reflect.deleteProperty(all, 101);
		await run('backups.restore', {
			file_id: BACKUP,
			overwrite: false,
			vmid: 101,
		});
		expect(wrote()[1]!.body).toMatchObject({ unique: 0 });
	});

	it('guards protected ones, and other files', async () => {
		files[0]!.protected = 1;
		await refused('backups.delete', { file_id: BACKUP }, 'is protected');
		expect(
			await run('backups.update', { file_id: BACKUP, protected: false }),
		).toMatchObject({ protected: false, notes: 'Before', changed: true });
		expect(
			(await run('backups.update', { file_id: BACKUP, notes: 'Before' }))
				.changed,
		).toBe(false);
		expect((await run('backups.delete', { file_id: BACKUP })).changed).toBe(
			true,
		);
		calls = [];
		await refused(
			'backups.delete',
			{ file_id: 'local:iso/debian.iso' },
			'is not a backup',
		);
		await refused(
			'storages.deleteFile',
			{ file_id: BACKUP },
			'backups.delete is for backups',
			400,
		);
		await refused(
			'storages.deleteFile',
			{ file_id: 'local:iso/other.iso' },
			'no such file',
			404,
		);
	});

	it('changes no job that does not say which backups stay', async () => {
		const K = { job_id: 'backup-one' };
		Reflect.deleteProperty(jobs[0]!, 'prune-backups');
		jobs[0]!.enabled = 0;
		stores.push({
			storage: 'nas',
			node: 'pve1',
			status: 'available',
			content: 'backup',
			shared: 1,
		});
		for (const more of [
			{ enabled: true },
			{ storage: 'nas' },
			{ vmids: [100] },
			{ all_guests: true },
			{ storage: 'nas', enabled: true },
		])
			await refused(
				'backupJobs.update',
				{ ...K, ...more },
				'goes by the rule of the storage and may DELETE OLDER ONES',
			);
		// These bring no other backups under the rule.
		expect(
			(
				await run('backupJobs.update', {
					...K,
					comment: 'Later',
					storage: 'local',
					vmids: [103, 101],
				})
			).keep,
		).toBeUndefined();
		expect(
			await run('backupJobs.update', {
				...K,
				enabled: true,
				keep: { all: true },
			}),
		).toMatchObject({ enabled: true, keep: { all: true }, changed: true });
		expect(
			(await run('backupJobs.update', { ...K, storage: 'nas' })).changed,
		).toBe(true);
	});

	it('looks at the storage for guests that are new in a job, and only for those', async () => {
		const K = { job_id: 'backup-one' };
		all[108] = vm(108, 'far', { node: 'pve4', pool: 'lab' });
		all[109] = vm(109, 'far too', { node: 'pve4' });
		const why =
			'pve4 has no storage of this name that this token may see, and the job covers guest 108 there';
		for (const more of [
			{ vmids: [101, 108] },
			{ pool: 'lab' },
			{ all_guests: true },
			{ all_guests: true, except_vmids: [109] },
		])
			await refused('backupJobs.update', { ...K, ...more }, why);
		expect(
			(
				await run('backupJobs.update', {
					...K,
					all_guests: true,
					except_vmids: [108, 109],
				})
			).changed,
		).toBe(true);
		// Sent again without its exceptions, which stay.
		for (const more of [
			{ all_guests: true },
			{ all_guests: true, storage: 'local' },
		])
			expect(await run('backupJobs.update', { ...K, ...more })).toMatchObject({
				except_vmids: [108, 109],
				changed: false,
			});
		expect(
			await run('backupJobs.update', {
				...K,
				all_guests: true,
				comment: 'Later',
			}),
		).toMatchObject({ except_vmids: [108, 109], changed: true });
		await refused(
			'backupJobs.update',
			{ ...K, except_vmids: [109] },
			why,
			400,
			2,
		);
		// One that is in the job already does not stop another change, and neither does a storage that this token may not see.
		jobs[0]!.exclude = '103';
		expect(
			(await run('backupJobs.update', { ...K, except_vmids: [101] })).changed,
		).toBe(true);
		jobs[0]!.exclude = '108';
		jobs[0]!.storage = 'hidden';
		expect(
			(await run('backupJobs.update', { ...K, except_vmids: [109] })).changed,
		).toBe(true);
	});

	it('refuses exceptions on a job for a pool or for single guests, before anything is sent', async () => {
		const K = { job_id: 'backup-one' };
		const all_ = { ...K, all_guests: true, except_vmids: [103] };
		for (const [now, words] of [
			[{ vmid: '101,103' }, 'single guests'],
			[{ vmid: undefined, pool: 'lab' }, 'a pool'],
		] as const) {
			Object.assign(jobs[0]!, now);
			await refused(
				'backupJobs.update',
				{ ...K, except_vmids: [103] },
				`except_vmids is only for a job that covers all guests, and this one is for ${words}. To back up all guests but these, give all_guests true too`,
			);
			// None of them is what it has already.
			expect(
				(await run('backupJobs.update', { ...K, except_vmids: [] })).changed,
			).toBe(false);
		}
		expect(await run('backupJobs.update', all_)).toMatchObject({
			guests: 'all',
			except_vmids: [103],
			changed: true,
		});
		expect(
			(await run('backupJobs.update', { ...K, except_vmids: [101, 103] }))
				.except_vmids,
		).toEqual([101, 103]);
	});

	it('keeps jobs as they are but for the values given', async () => {
		const J = {
			schedule: '03:00',
			storage: 'local',
			enabled: true,
			keep: { last: 3 },
		};
		expect(taken('backupJobs.create', J)).toBe(false);
		expect(taken('backupJobs.create', { ...J, vmids: [101], pool: 'a' })).toBe(
			false,
		);
		await refused(
			'backupJobs.create',
			{ ...J, vmids: [101, 999] },
			'container 999',
		);
		const made = await run('backupJobs.create', { ...J, vmids: [101] });
		expect(made).toMatchObject({
			guests: 'listed',
			vmids: [101],
			keep: { last: 3 },
			changed: true,
		});
		expect(made.job_id).toMatch(/^backup-[0-9a-f-]{13}$/);
		const K = { job_id: 'backup-one' };
		expect(
			await run('backupJobs.update', {
				...K,
				all_guests: true,
				except_vmids: [103],
			}),
		).toMatchObject({
			guests: 'all',
			except_vmids: [103],
			schedule: 'sat 03:00',
			changed: true,
		});
		expect(wrote().at(-1)!.body).toEqual({ all: 1, exclude: '103' });
		expect(
			(await run('backupJobs.update', { ...K, enabled: true })).changed,
		).toBe(false);
		nodes = ['pve1', 'pve2'];
		await refused(
			'backupJobs.update',
			{ ...K, node: 'pve2' },
			'no storage of this name on this node',
			400,
			2,
		);
		// Without a node, a job runs on all of them, each with its own storage of this name.
		stores.push({
			storage: 'local',
			node: 'pve2',
			status: 'available',
			content: 'backup',
			shared: 0,
		});
		expect(
			(await run('backupJobs.create', { ...J, vmids: [101] })).changed,
		).toBe(true);
		// Only a node that has guests of the job needs the storage.
		all[108] = vm(108, 'far', { node: 'pve4' });
		expect(
			(await run('backupJobs.create', { ...J, vmids: [101] })).changed,
		).toBe(true);
		expect(
			(
				await run('backupJobs.create', {
					...J,
					all_guests: true,
					except_vmids: [108],
				})
			).changed,
		).toBe(true);
		const before = wrote().length;
		await refused(
			'backupJobs.create',
			{ ...J, all_guests: true },
			'pve4 has no storage of this name that this token may see, and the job covers guest 108 there',
			400,
			before,
		);
		all = Object.fromEntries(
			Object.entries(all).filter(([vmid]) => vmid !== '108'),
		);
		expect(
			await run('backupJobs.update', { ...K, node: 'pve2' }),
		).toMatchObject({ node: 'pve2', changed: true });
		calls = calls.slice(0, 2);
		jobs.at(-1)!.id = 'backup-two';
		jobs[0]!.storage = 'nfs';
		stores.push({
			storage: 'local',
			node: 'pve3',
			status: 'available',
			content: 'iso',
			shared: 0,
		});
		expect(
			(await run('backupJobs.update', { ...K, storage: 'local' })).node,
		).toBe('pve2');
		calls = [];
		expect((await run('backupJobs.delete', K)).changed).toBe(true);
		await refused('backupJobs.delete', K, 'no backup job with this id', 404, 1);
	});
});

describe('programs in a guest, and logs', () => {
	it('runs a program and gives what it said', async () => {
		all[101]!.status = 'running';
		expect(
			await run('vms.runCommand', { ...V, command: ['df'] }),
		).toMatchObject({
			pid: 77,
			finished: true,
			exit_code: 0,
			output: 'fine\n',
		});
		all[101]!.ended = { exited: 0 };
		expect(
			await run('vms.runCommand', { ...V, command: ['sleep', '60'] }),
		).toMatchObject({ pid: 77, finished: false });
		first = (at) =>
			at.endsWith('/agent/exec')
				? new Response('', { status: 596 })
				: undefined;
		await unclear(
			'vms.runCommand',
			{ ...V, command: ['nothing'] },
			'no such program in the virtual machine',
		);
		// The agent has the program by now, and starts it when it gets to it.
		first = (at) =>
			at.endsWith('/agent/exec')
				? no(500, "VM 101 qga command 'guest-exec' failed - got timeout")
				: undefined;
		await unclear(
			'vms.runCommand',
			{ ...V, command: ['reboot'] },
			'THE PROGRAM MAY STILL RUN',
		);
		calls = [];
		first = (at) =>
			at.endsWith('/agent/exec')
				? no(500, 'QEMU guest agent is not running')
				: undefined;
		await refused(
			'vms.runCommand',
			{ ...V, command: ['reboot'] },
			'QEMU guest agent is not running',
			400,
			1,
		);
	});

	it('explains that a result can only be read once', async () => {
		first = (at) =>
			at.endsWith('/exec-status')
				? no(500, 'Agent error: PID 77 does not exist')
				: undefined;
		const reason = await failure('vms.getCommandResult', { ...V, pid: 77 });
		expect(reason).toMatchObject({ status: 404 });
		expect(reason.message).toContain('can only be read once');
	});

	it('gives lines of a log without secrets, and finds none by them', async () => {
		expect(await run('nodes.readLog', { program: 'pvedaemon' })).toEqual({
			node: 'pve1',
			lines: ['Dec 27 10:15:02 pve1 pvedaemon[12]: login token=[hidden]'],
			more: false,
		});
		expect((await run('nodes.readLog', { contains: 'hush' })).lines).toEqual(
			[],
		);
		// One line more than asked for tells whether there are more.
		expect(await run('nodes.readLog', { lines: 1 })).toMatchObject({
			lines: [expect.stringContaining('fine')],
			more: true,
		});
		expect(calls.at(-1)!.query.get('lastentries')).toBe('2');
		expect((await run('nodes.readLog', { lines: 2 })).more).toBe(false);
	});

	it('does not read a log from its first line on', async () => {
		const sent = () => Object.fromEntries(calls.at(-1)!.query);
		await run('nodes.readLog', { lines: 5, until: '2026-12-27T11:00:00Z' });
		expect(sent()).toEqual({ until: '1798369200', lastentries: '6' });
		await run('nodes.readLog', {
			contains: 'fine',
			until: '2026-12-27T11:00:00Z',
		});
		expect(sent().lastentries).toBe('5000');
		// The server takes a number of lines only without a beginning.
		await run('nodes.readLog', { since: '2026-12-27T10:00:00Z' });
		expect(sent()).toEqual({ since: '1798365600' });
		first = (at) =>
			at.endsWith('/journal')
				? new Response(' '.repeat(26 * 1024 * 1024))
				: undefined;
		expect(
			await failure('nodes.readLog', { since: '2020-01-01T00:00:00Z' }),
		).toMatchObject({
			status: 413,
			message: expect.stringContaining('Choose a later since'),
		});
	});
});

describe('inputs', () => {
	it.each([
		['guests.get', { vmid: 99 }],
		['guests.get', { vmid: '101/../100' }],
		['guests.deleteSnapshot', { ...V, guest_name: 'web1', snapshot: '../x' }],
		['backups.delete', { file_id: 'local:backup/../x' }],
		['backupJobs.delete', { job_id: 'a/b' }],
		['vms.setCloudInit', { ...V, password: '[hidden]' }],
		['tasks.get', { task_id: 'UPID:../x' }],
		['nodes.getStatus', { node: '..' }],
		['nodes.getDiskHealth', { disk: '/etc/passwd' }],
		[
			'storages.downloadFromUrl',
			{
				storage: 'local',
				url: 'http://example.org/a.iso',
				kind: 'iso',
				file_name: 'a.iso',
			},
		],
		[
			'storages.downloadFromUrl',
			{
				storage: 'local',
				url: 'https://kim:x@example.org/a.iso',
				kind: 'iso',
				file_name: 'a.iso',
			},
		],
		[
			'storages.downloadFromUrl',
			{
				storage: 'local',
				url: 'https://example.org/a.iso',
				kind: 'image',
				file_name: 'a.iso',
			},
		],
		['guests.updateSettings', V],
		['guests.updateSettings', { ...V, name: 'a,b=c' }],
		['guests.setNetwork', { ...V, bridge: 'vmbr0,tag=5' }],
		[
			'guests.addDisk',
			{
				vmid: 103,
				storage: 'local-lvm',
				size_gb: 5,
				mount_path: '/srv,backup=0',
			},
		],
		[
			'vms.create',
			{
				name: 'a',
				storage: 'local-lvm',
				cores: 1,
				memory_mb: 512,
				image: 'local:import/a.qcow2,x=y',
			},
		],
		['vms.setCloudInit', { ...V, gateway4: '192.168.1.1' }],
	] as const)('%s takes no %j', (id, args) =>
		expect(taken(id, args)).toBe(false),
	);
});
