import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { BOXD_DEFAULT_BASE_URL, setBoxdSdkLoader } from './client';
import {
	boxdEndpointMeta,
	boxdEndpointSchemas,
	boxdEndpointsNested,
	boxdOperations,
} from './endpoints';
import { operationKey } from './endpoints/shared';
import type { BoxdEndpointOutput, BoxdOperationKey } from './endpoints/types';
import type { FakeSdk } from './tests/fake-sdk';
import {
	createFakeSdk,
	fakeCheckpoint,
	fakeMachine,
	fakeSnapshot,
} from './tests/fake-sdk';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => null),
}));

const actualSdk = jest.requireActual('@boxd-sh/sdk');

let fake: FakeSdk;

beforeEach(() => {
	fake = createFakeSdk(actualSdk);
	setBoxdSdkLoader(async () => fake.sdk);
	jest.mocked(logEventFromContext).mockClear();
});

afterAll(() => setBoxdSdkLoader(undefined));

function ctx(options: Record<string, unknown> = {}, key = 'key_test_key') {
	return {
		key,
		options,
		keys: {},
		$getAccountId: async () => 'account-1',
	};
}

type Endpoint = (ctx: unknown, input: unknown) => Promise<unknown>;

function endpoint(key: string): Endpoint {
	const [group, name] = key.split('.') as [string, string];
	const tree = boxdEndpointsNested as unknown as Record<
		string,
		Record<string, Endpoint>
	>;
	const fn = tree[group]?.[name];
	if (!fn) throw new Error(`no endpoint ${key}`);
	return fn;
}

function run(key: string, input: unknown, options?: Record<string, unknown>) {
	return endpoint(key)(ctx(options), input);
}

type Case = {
	input: unknown;
	check: (output: unknown, fake: FakeSdk) => void | Promise<void>;
	setup?: (fake: FakeSdk) => void;
};

const machineJson = {
	id: 'm-1',
	name: 'box-1',
	status: 'running',
	region: 'fra',
	org: { id: 'org-1', name: 'acme' },
	shared: true,
	isolated: true,
	networks: [],
	labels: { env: 'ci' },
	vcpu: 2,
	memoryBytes: 8589934592,
	diskBytes: 107374182400,
	url: 'https://box-1.boxd.sh',
	sshPort: 2201,
	botProtection: 'on',
	imageRef: 'ubuntu-24.04',
	source: null,
	idle: { suspendAfter: 0, hibernateAfter: 14400 },
	createdAt: '2026-11-28T10:00:00.000Z',
	hibernatedAt: null,
	deleteAt: null,
	bootTimeMs: 180,
};

const CASES: Record<string, Case> = {
	'machines.list': {
		input: { labels: { env: 'ci' } },
		check: (out, f) => {
			expect(f.callsTo('machines.list')[0]).toEqual([
				{ labels: { env: 'ci' } },
			]);
			expect(out).toEqual({
				machines: [machineJson],
				truncated: false,
				elsewhere: [{ region: 'nyc', count: 2 }],
				unavailable: [],
			});
		},
	},
	'machines.get': {
		input: { machineId: 'm-1' },
		check: (out, f) => {
			expect(f.callsTo('machines.get')[0]).toEqual(['m-1']);
			expect(out).toEqual(machineJson);
		},
	},
	'machines.create': {
		input: { name: 'box-1', size: '4x16', labels: { env: 'ci' } },
		check: (out, f) => {
			expect(f.callsTo('machines.create')[0]).toEqual([
				{
					name: 'box-1',
					labels: { env: 'ci' },
					config: { vcpu: 4, memory: '16G' },
					isolated: true,
				},
			]);
			// Ready: the machine runs and answers a probe command.
			expect(f.callsTo('machines.get')[0]).toEqual(['m-new']);
			expect(f.callsTo('machines.streamExec')[0]).toEqual([
				'm-new',
				{ command: ['true'], closeStdin: true },
			]);
			expect(out).toMatchObject({ id: 'm-new', status: 'running' });
		},
	},
	'machines.delete': {
		input: { machineId: 'm-1' },
		check: (out, f) => {
			expect(f.callsTo('machines.delete')[0]).toEqual(['m-1']);
			expect(out).toEqual({ deleted: true, machineId: 'm-1' });
		},
	},
	'machines.start': {
		input: { machineId: 'm-1', readyTimeoutMs: 5000 },
		check: (out, f) => {
			expect(f.callsTo('machines.start')[0]).toEqual(['m-1']);
			expect(f.callsTo('machines.streamExec')[0]).toEqual([
				'm-1',
				{ command: ['true'], closeStdin: true },
			]);
			expect(out).toMatchObject({ id: 'm-1', status: 'running' });
		},
	},
	'machines.stop': {
		input: { machineId: 'm-1' },
		setup: (f) =>
			f.setResult('machines.get', () => fakeMachine({ status: 'stopped' })),
		check: (out, f) => {
			expect(f.callsTo('machines.stop')[0]).toEqual(['m-1']);
			expect(out).toMatchObject({ status: 'stopped' });
		},
	},
	'machines.pause': {
		input: { machineId: 'm-1' },
		setup: (f) =>
			f.setResult('machines.get', () => fakeMachine({ status: 'suspended' })),
		check: (out) =>
			expect(out).toMatchObject({ status: 'suspended', suspendUs: 2500 }),
	},
	'machines.resume': {
		input: { machineId: 'm-1' },
		check: (out, f) => {
			expect(f.callsTo('machines.resume')[0]).toEqual(['m-1']);
			expect(out).toMatchObject({ status: 'running', resumeUs: 900 });
		},
	},
	'machines.hibernate': {
		input: { machineId: 'm-1' },
		setup: (f) =>
			f.setResult('machines.get', () => fakeMachine({ status: 'hibernated' })),
		check: (out, f) => {
			expect(f.callsTo('machines.hibernate')[0]).toEqual(['m-1']);
			expect(out).toMatchObject({ status: 'hibernated' });
		},
	},
	'machines.wake': {
		input: { machineId: 'm-1', waitUntilReady: false },
		check: (out, f) => {
			expect(f.callsTo('machines.wake')[0]).toEqual(['m-1']);
			expect(f.callsTo('machines.streamExec')).toHaveLength(0);
			expect(f.callsTo('machines.get')[0]).toEqual(['m-1']);
			expect(out).toMatchObject({ status: 'running' });
		},
	},
	'machines.fork': {
		input: { machineId: 'm-1', name: 'box-1-fork', labels: { run: '2' } },
		check: (out, f) => {
			expect(f.callsTo('machines.fork')[0]).toEqual([
				'm-1',
				{ name: 'box-1-fork', labels: { run: '2' } },
			]);
			expect(f.callsTo('machines.streamExec')[0]?.[0]).toBe('m-fork');
			expect(out).toMatchObject({ id: 'm-fork' });
		},
	},
	'machines.waitUntilReady': {
		input: { machineId: 'm-1', timeoutMs: 1000 },
		check: (out, f) => {
			expect(f.callsTo('machines.get')[0]).toEqual(['m-1']);
			expect(f.callsTo('machines.streamExec')[0]).toEqual([
				'm-1',
				{ command: ['true'], closeStdin: true },
			]);
			expect(out).toEqual(machineJson);
		},
	},
	'machines.updateLabels': {
		input: { machineId: 'm-1', set: { env: 'prod' }, remove: ['tmp'] },
		check: (out, f) => {
			expect(f.callsTo('machines.updateLabels')[0]).toEqual([
				'm-1',
				{ set: { env: 'prod' }, remove: ['tmp'] },
			]);
			expect(out).toEqual({ machineId: 'm-1', labels: { env: 'prod' } });
		},
	},
	'machines.exec': {
		input: {
			machineId: 'm-1',
			command: 'echo $X',
			env: { X: '1' },
			cwd: '/tmp',
		},
		check: (out, f) => {
			expect(f.callsTo('machines.streamExec')[0]).toEqual([
				'm-1',
				{
					command: 'echo $X',
					closeStdin: true,
					env: { X: '1' },
					cwd: '/tmp',
				},
			]);
			expect(out).toEqual({
				exitCode: 3,
				stdout: 'hello\n',
				stderr: 'warn\n',
				stdoutTruncated: false,
				stderrTruncated: false,
			});
		},
	},
	'files.upload': {
		input: {
			machineId: 'm-1',
			path: '/home/boxd/a.bin',
			content: Buffer.from([0, 1, 255]).toString('base64'),
			encoding: 'base64',
			mode: 0o755,
		},
		check: (out, f) => {
			const [id, path, data, opts] = f.callsTo('fs.write')[0] as [
				string,
				string,
				Uint8Array,
				unknown,
			];
			expect([id, path, opts]).toEqual([
				'm-1',
				'/home/boxd/a.bin',
				{ mode: 0o755 },
			]);
			expect(Array.from(data)).toEqual([0, 1, 255]);
			expect(out).toMatchObject({ path: '/home/boxd/a.bin', type: 'file' });
		},
	},
	'files.download': {
		input: { machineId: 'm-1', path: '/home/boxd/a.txt' },
		check: (out, f) => {
			expect(f.callsTo('fs.stat')[0]).toEqual(['m-1', '/home/boxd/a.txt']);
			expect(f.callsTo('fs.read')[0]).toEqual([
				'm-1',
				'/home/boxd/a.txt',
				{ length: 5_000_001 },
			]);
			expect(out).toEqual({
				path: '/home/boxd/a.txt',
				encoding: 'utf8',
				content: 'hé!',
				size: 4,
			});
		},
	},
	'files.list': {
		input: { machineId: 'm-1', path: '/home/boxd' },
		check: (out) =>
			expect(out).toEqual({
				entries: [
					{
						name: 'a.txt',
						path: '/home/boxd/a.txt',
						type: 'file',
						isDir: false,
						size: 5,
						mode: 0o644,
						modifiedAt: '2026-11-28T10:00:00.000Z',
						symlinkTarget: null,
					},
					expect.objectContaining({ name: 'src', isDir: true }),
				],
				truncated: false,
			}),
	},
	'files.stat': {
		input: { machineId: 'm-1', path: '/home/boxd/a.txt' },
		check: (out) => expect(out).toMatchObject({ size: 5, mode: 0o644 }),
	},
	'files.makeDirectory': {
		input: { machineId: 'm-1', path: '/home/boxd/a/b' },
		check: (out, f) => {
			expect(f.callsTo('fs.mkdir')[0]).toEqual(['m-1', '/home/boxd/a/b']);
			expect(out).toEqual({ path: '/home/boxd/a/b', created: true });
		},
	},
	'files.remove': {
		input: { machineId: 'm-1', path: '/home/boxd/a' },
		check: (out, f) => {
			expect(f.callsTo('fs.remove')[0]).toEqual([
				'm-1',
				'/home/boxd/a',
				{ recursive: false },
			]);
			expect(out).toEqual({ path: '/home/boxd/a', removed: true });
		},
	},
	'snapshots.list': {
		input: { region: 'all' },
		check: (out, f) => {
			expect(f.callsTo('snapshots.list')[0]).toEqual([{ region: 'all' }]);
			// "all" is a list filter: the client itself gets no region.
			expect(f.clients[0]?.options.region).toBe('');
			expect(out).toMatchObject({
				snapshots: [{ id: 'snap_1', name: 'base', status: 'ready' }],
				truncated: false,
				elsewhere: [],
				unavailable: [],
			});
		},
	},
	'snapshots.get': {
		input: { name: 'base', org: 'acme' },
		check: (out, f) => {
			expect(f.callsTo('snapshots.get')[0]).toEqual(['base', { org: 'acme' }]);
			expect(out).toEqual({
				id: 'snap_1',
				name: 'base',
				version: 1,
				status: 'ready',
				storage: 'local',
				sizeBytes: 1024,
				vcpu: 2,
				memoryBytes: 8589934592,
				region: 'fra',
				createdAt: '2026-11-28T10:00:00.000Z',
				updatedAt: '2026-11-28T10:00:01.000Z',
			});
		},
	},
	'snapshots.create': {
		input: { machineId: 'm-1', name: 'base' },
		check: (out, f) => {
			expect(f.callsTo('snapshots.create')[0]).toEqual(['m-1', 'base']);
			expect(f.callsTo('snapshots.versions')[0]).toEqual(['base', {}]);
			expect(out).toMatchObject({ name: 'base', status: 'ready' });
		},
	},
	'snapshots.delete': {
		input: { name: 'base' },
		check: (out, f) => {
			expect(f.callsTo('snapshots.delete')[0]).toEqual(['base', {}]);
			expect(out).toEqual({ deleted: true, name: 'base' });
		},
	},
	'proxies.list': {
		input: { machineId: 'box-1' },
		check: (out, f) => {
			expect(f.callsTo('proxies.list')[0]).toEqual(['box-1']);
			expect(out).toEqual({
				proxies: [
					{
						name: null,
						machineId: 'm-1',
						machineName: 'box-1',
						domain: 'box-1.boxd.sh',
						url: 'https://box-1.boxd.sh',
						port: 8000,
						portMode: 'auto',
						isDefault: true,
					},
					expect.objectContaining({
						name: 'api',
						url: 'https://api.box-1.boxd.sh',
						port: 3001,
					}),
				],
			});
		},
	},
	'proxies.create': {
		input: { machineId: 'm-1', name: 'api', port: 3001 },
		check: (out, f) => {
			expect(f.callsTo('proxies.create')[0]).toEqual(['m-1', 'api', 3001]);
			expect(out).toMatchObject({
				name: 'api',
				url: 'https://api.box-1.boxd.sh',
				port: 3001,
				isDefault: false,
			});
		},
	},
	'proxies.setPort': {
		input: { machineId: 'm-1', port: 'auto' },
		check: (out, f) => {
			expect(f.callsTo('proxies.setPort')[0]).toEqual(['m-1', 'auto', {}]);
			expect(out).toMatchObject({ proxies: expect.any(Array) });
		},
	},
	'proxies.delete': {
		input: { machineId: 'm-1', name: 'api' },
		check: (out, f) => {
			expect(f.callsTo('proxies.delete')[0]).toEqual(['m-1', 'api']);
			expect(out).toEqual({ deleted: true, machineId: 'm-1', name: 'api' });
		},
	},
	'ports.list': {
		input: {},
		check: (out, f) => {
			expect(f.callsTo('ports.list')[0]).toEqual([undefined]);
			expect(out).toEqual({
				ports: [
					{
						machineId: 'm-1',
						machineName: 'box-1',
						host: 'box-1.boxd.sh',
						publicPort: 40123,
						machinePort: 5432,
						protocol: 'tcp',
					},
				],
			});
		},
	},
	'ports.expose': {
		input: { machineId: 'm-1', port: 5432, protocol: 'both' },
		check: (out, f) => {
			expect(f.callsTo('ports.expose')[0]).toEqual([
				'm-1',
				5432,
				{ protocol: 'both' },
			]);
			expect(out).toMatchObject({ machinePort: 5432, protocol: 'both' });
		},
	},
	'ports.unexpose': {
		input: { machineId: 'm-1', port: 5432 },
		check: (out, f) => {
			expect(f.callsTo('ports.unexpose')[0]).toEqual(['m-1', 5432]);
			expect(out).toMatchObject({ machinePort: 5432, publicPort: 40123 });
		},
	},
	'checkpoints.list': {
		input: { machineId: 'm-1' },
		check: (out, f) => {
			expect(f.callsTo('checkpoints.list')[0]).toEqual(['m-1']);
			expect(out).toEqual({
				checkpoints: [
					{
						id: 'ckpt_1',
						name: 'before',
						status: 'ready',
						sizeBytes: 2048,
						createdAt: '2026-11-28T10:00:00.000Z',
						createdBy: 'user-1',
						available: true,
					},
				],
			});
		},
	},
	'checkpoints.create': {
		input: { machineId: 'm-1', name: 'before' },
		check: (out, f) => {
			expect(f.callsTo('checkpoints.create')[0]).toEqual(['m-1', 'before']);
			expect(f.callsTo('checkpoints.list')).toHaveLength(1);
			expect(out).toMatchObject({ id: 'ckpt_1', status: 'ready' });
		},
	},
	'checkpoints.restore': {
		input: { machineId: 'm-1', name: 'before' },
		check: (out, f) => {
			expect(f.callsTo('checkpoints.restore')[0]).toEqual(['m-1', 'before']);
			expect(out).toEqual({ restored: true, machineId: 'm-1', name: 'before' });
		},
	},
	'checkpoints.delete': {
		input: { machineId: 'm-1', name: 'before' },
		check: (out, f) => {
			expect(f.callsTo('checkpoints.delete')[0]).toEqual(['m-1', 'before']);
			expect(out).toEqual({ deleted: true, machineId: 'm-1', name: 'before' });
		},
	},
};

describe('every operation', () => {
	it('has a test case', () => {
		expect(Object.keys(CASES).sort()).toEqual(
			boxdOperations.map(operationKey).sort(),
		);
	});

	it.each(Object.keys(CASES))('%s', async (key) => {
		const c = CASES[key] as Case;
		c.setup?.(fake);
		const out = await run(key, c.input);
		await c.check(out, fake);
		// One client per call, closed after it.
		expect(fake.clients).toHaveLength(1);
		expect(fake.clients[0]?.closed).toBe(true);
		// Only the operation name is logged, never the input.
		expect(logEventFromContext).toHaveBeenCalledWith(
			expect.anything(),
			`boxd.${key}`,
			{ operation: key },
			'completed',
		);
	});
});

describe('registration', () => {
	it('types each operation by its own key', () => {
		const key: BoxdOperationKey = 'machines.get';
		// @ts-expect-error not an operation
		const typo: BoxdOperationKey = 'machines.typo';
		const machine = {} as BoxdEndpointOutput<'machines.get'>;
		// @ts-expect-error a machine has no snapshot list
		void machine.snapshots;
		expect([key, typo]).toEqual(['machines.get', 'machines.typo']);
	});

	it('meta and schemas mirror the endpoint tree', () => {
		const tree = Object.entries(boxdEndpointsNested).flatMap(([group, ops]) =>
			Object.keys(ops).map((name) => `${group}.${name}`),
		);
		expect(Object.keys(boxdEndpointMeta).sort()).toEqual(tree.sort());
		expect(Object.keys(boxdEndpointSchemas).sort()).toEqual(tree.sort());
		expect(tree).toHaveLength(35);
	});

	it('marks what costs money or loses data as destructive', () => {
		const destructive = Object.entries(boxdEndpointMeta)
			.filter(([, meta]) => meta.riskLevel === 'destructive')
			.map(([key]) => key)
			.sort();
		expect(destructive).toEqual(
			[
				'checkpoints.delete',
				'checkpoints.restore',
				'files.remove',
				'machines.create',
				'machines.delete',
				'machines.exec',
				'machines.fork',
				'machines.resume',
				'machines.start',
				'machines.stop',
				'machines.wake',
				'ports.unexpose',
				'proxies.delete',
				'snapshots.create',
				'snapshots.delete',
			].sort(),
		);
		const irreversible = Object.entries(boxdEndpointMeta)
			.filter(([, meta]) => meta.irreversible)
			.map(([key]) => key)
			.sort();
		expect(irreversible).toEqual([
			'checkpoints.delete',
			'checkpoints.restore',
			'files.remove',
			'machines.delete',
			'snapshots.delete',
		]);
	});
});

describe('credentials and client options', () => {
	it('passes the account key, the production endpoint and no region', async () => {
		await run('machines.get', { machineId: 'm-1' });
		expect(fake.clients[0]?.options).toEqual({
			apiKey: 'key_test_key',
			baseURL: BOXD_DEFAULT_BASE_URL,
			region: '',
			maxRetries: 2,
		});
	});

	it('lets the SDK retry connection failures only for reads', async () => {
		const reads = ['machines.get', 'machines.list', 'files.stat'];
		const writes = ['machines.create', 'machines.stop', 'files.upload'];
		const inputs: Record<string, unknown> = {
			'machines.get': { machineId: 'm-1' },
			'machines.list': {},
			'files.stat': { machineId: 'm-1', path: '/a' },
			'machines.create': { waitUntilReady: false },
			'machines.stop': { machineId: 'm-1' },
			'files.upload': { machineId: 'm-1', path: '/a', content: 'x' },
		};
		for (const key of [...reads, ...writes]) await run(key, inputs[key]);
		expect(fake.clients.map((c) => c.options.maxRetries)).toEqual([
			2, 2, 2, 0, 0, 0,
		]);
	});

	it('uses the plugin options, and the input over them', async () => {
		const options = { org: 'acme', region: 'fra', baseUrl: 'https://x:9443' };
		await run('machines.list', {}, options);
		expect(fake.clients[0]?.options).toEqual({
			apiKey: 'key_test_key',
			baseURL: 'https://x:9443',
			region: 'fra',
			maxRetries: 2,
		});
		expect(fake.callsTo('machines.list')[0]).toEqual([{ org: 'acme' }]);

		await run('machines.list', { org: 'other', region: 'nyc' }, options);
		expect(fake.clients[1]?.options.region).toBe('nyc');
		expect(fake.callsTo('machines.list')[1]).toEqual([
			{ org: 'other', region: 'nyc' },
		]);
	});

	it('creates in the org from the options', async () => {
		await run('machines.create', { waitUntilReady: false }, { org: 'acme' });
		expect(fake.callsTo('machines.create')[0]).toEqual([
			{ org: 'acme', isolated: true },
		]);
	});

	it('refuses to run without a key', async () => {
		await expect(
			endpoint('machines.list')(ctx({}, ''), {}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fake.clients).toHaveLength(0);
	});

	it('closes the client when the call fails, and maps the error', async () => {
		fake.setResult('machines.get', () => {
			throw new actualSdk.NotFoundError('VM not found', 5);
		});
		const error = (await run('machines.get', { machineId: 'gone' }).catch(
			(e) => e,
		)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
		expect(error.message).toContain('VM not found');
		expect(error.message).not.toContain('key_test_key');
		expect(fake.clients[0]?.closed).toBe(true);
	});
});

describe('machines.create', () => {
	it('isolates new machines unless told not to', async () => {
		await run('machines.create', { waitUntilReady: false });
		await run('machines.create', { waitUntilReady: false, isolated: false });
		expect(fake.callsTo('machines.create')).toEqual([
			[{ isolated: true }],
			[{ isolated: false }],
		]);
	});

	it('restores a snapshot, adding isolation, with its own size', async () => {
		const out = await run('machines.create', {
			fromSnapshot: 'base',
			snapshotVersion: 2,
			autoSuspendTimeout: 0,
			waitUntilReady: false,
		});
		expect(fake.callsTo('machines.create')[0]).toEqual([
			{
				config: { autoSuspendTimeout: 0 },
				fromSnapshot: 'base',
				snapshotVersion: 2,
				isolated: true,
			},
		]);
		expect(out).toMatchObject({ id: 'm-new', status: 'pending' });
		expect(fake.callsTo('machines.streamExec')).toHaveLength(0);
	});

	it('does not pass isolated: false to a restore', async () => {
		await run('machines.create', {
			fromSnapshot: 'base',
			isolated: false,
			waitUntilReady: false,
		});
		expect(fake.callsTo('machines.create')[0]).toEqual([
			{ fromSnapshot: 'base' },
		]);
	});

	it('rejects a size with fromSnapshot, and a version without it', async () => {
		await expect(
			run('machines.create', { fromSnapshot: 'base', size: '2x8' }),
		).rejects.toThrow(/snapshot size/);
		await expect(
			run('machines.create', { snapshotVersion: 2 }),
		).rejects.toThrow(/needs fromSnapshot/);
		await expect(run('machines.create', { size: '3x12' })).rejects.toThrow();
		expect(fake.callsTo('machines.create')).toHaveLength(0);
	});
});

describe('machines.exec', () => {
	it('takes argv and caps each stream as it reads it', async () => {
		fake.setResult('machines.streamExec', () => ({
			stdout: ['ab', 'cd', 'ef', 'gh'],
			stderr: ['xy'],
			exitCode: 0,
		}));
		const out = await run('machines.exec', {
			machineId: 'm-1',
			command: ['ls', '-la'],
			maxOutputBytes: 3,
			timeoutMs: 1000,
		});
		expect(fake.callsTo('machines.streamExec')[0]).toEqual([
			'm-1',
			{ command: ['ls', '-la'], closeStdin: true },
		]);
		expect(out).toEqual({
			exitCode: 0,
			stdout: 'abc',
			stderr: 'xy',
			stdoutTruncated: true,
			stderrTruncated: false,
		});
	});

	it('never collects the whole output in one buffer', async () => {
		// A command that prints 64 MB: only maxOutputBytes are kept.
		const chunk = new Uint8Array(1024 * 1024).fill(120);
		fake.setResult('machines.streamExec', () => ({
			stdout: Array.from({ length: 64 }, () => chunk),
			exitCode: 0,
		}));
		const out = (await run('machines.exec', {
			machineId: 'm-1',
			command: 'yes',
			maxOutputBytes: 10,
		})) as { stdout: string; stdoutTruncated: boolean };
		expect(out.stdout).toBe('x'.repeat(10));
		expect(out.stdoutTruncated).toBe(true);
		expect(fake.callsTo('machines.exec')).toHaveLength(0);
	});

	it('bounds the timeout at 30 minutes', async () => {
		await expect(
			run('machines.exec', {
				machineId: 'm-1',
				command: 'sleep 1',
				timeoutMs: 1_800_001,
			}),
		).rejects.toThrow();
		expect(fake.callsTo('machines.streamExec')).toHaveLength(0);
	});

	it('cancels a command at its timeout with 504', async () => {
		fake.setResult('machines.streamExec', () => ({ hang: true }));
		const error = (await run('machines.exec', {
			machineId: 'm-1',
			command: 'sleep 99',
			timeoutMs: 50,
		}).catch((e) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(504);
		expect(error.message).toContain('timed out after 50ms');
		expect(fake.streams[0]?.closed).toBe(true);
	});

	it('reports a stopped machine as 409', async () => {
		fake.setResult('machines.streamExec', () => ({
			error: new actualSdk.ConflictError('VM box-1 is stopped', 9),
		}));
		await expect(
			run('machines.exec', { machineId: 'm-1', command: 'true' }),
		).rejects.toMatchObject({ status: 409 });
		expect(fake.callsTo('machines.streamExec')).toHaveLength(1);
	});

	it('sends the command again only when it never reached the machine', async () => {
		let attempt = 0;
		fake.setResult('machines.streamExec', () => {
			attempt += 1;
			return attempt === 1
				? {
						error: new actualSdk.APIConnectionError(
							'cannot connect to VM agent: connection refused',
							14,
						),
					}
				: { stdout: ['ok\n'], exitCode: 0 };
		});
		const out = await run('machines.exec', {
			machineId: 'm-1',
			command: 'echo ok',
		});
		expect(out).toMatchObject({ stdout: 'ok\n', exitCode: 0 });
		expect(fake.callsTo('machines.streamExec')).toHaveLength(2);

		attempt = 0;
		fake.setResult('machines.streamExec', () => ({
			error: new actualSdk.APIConnectionError('stream reset', 14),
		}));
		await expect(
			run('machines.exec', { machineId: 'm-1', command: 'make' }),
		).rejects.toMatchObject({ status: 503 });
		expect(fake.callsTo('machines.streamExec')).toHaveLength(3);
	});
});

describe('machines.exec retries', () => {
	afterEach(() => jest.useRealTimers());

	it('starts no new attempt once the deadline has passed', async () => {
		jest.useFakeTimers();
		fake.setResult('machines.streamExec', () => ({
			error: new actualSdk.APIConnectionError(
				'cannot connect to VM agent: connection refused',
				14,
			),
		}));
		const done = run('machines.exec', {
			machineId: 'm-1',
			command: 'make',
			timeoutMs: 1500,
		}).catch((e) => e);
		await jest.advanceTimersByTimeAsync(0);
		expect(fake.callsTo('machines.streamExec')).toHaveLength(1);
		// The backoff timer fires late, after the command's deadline.
		jest.setSystemTime(Date.now() + 1600);
		await jest.advanceTimersByTimeAsync(1000);
		const error = (await done) as ApiError;
		expect(error.status).toBe(504);
		expect(fake.callsTo('machines.streamExec')).toHaveLength(1);
	});
});

describe('a machine that does not get ready', () => {
	it('keeps the id of the machine create made, with 504', async () => {
		fake.setResult('machines.get', (id) =>
			fakeMachine({ id, status: 'starting' }),
		);
		const error = (await run('machines.create', {
			name: 'box-1',
			readyTimeoutMs: 700,
		}).catch((e) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(504);
		expect(error.body).toMatchObject({ machineId: 'm-new', retryable: false });
		expect(error.message).toContain('Machine m-new exists');
		expect(fake.callsTo('machines.create')).toHaveLength(1);
		// Never probed: the machine never ran.
		expect(fake.callsTo('machines.streamExec')).toHaveLength(0);
	});

	it('gives up at readyTimeoutMs when a probe hangs, and cancels the probe', async () => {
		fake.setResult('machines.streamExec', () => ({ hang: true }));
		const outcome = await Promise.race([
			run('machines.create', { name: 'box-1', readyTimeoutMs: 50 }).catch(
				(e) => e,
			),
			new Promise((resolve) =>
				setTimeout(() => resolve('still waiting'), 2000),
			),
		]);
		expect(outcome).toBeInstanceOf(ApiError);
		expect(outcome).toMatchObject({
			status: 504,
			body: { machineId: 'm-new' },
		});
		// The hung probe was closed, which ends it on the machine.
		expect(fake.streams).toHaveLength(1);
		expect(fake.streams[0]?.closed).toBe(true);
	});

	it('gives up at readyTimeoutMs when a status read hangs', async () => {
		fake.setResult('machines.get', () => new Promise(() => undefined));
		const outcome = await run('machines.waitUntilReady', {
			machineId: 'm-1',
			timeoutMs: 50,
		}).catch((e) => e);
		expect(outcome).toBeInstanceOf(ApiError);
		expect(outcome).toMatchObject({ status: 504 });
	});

	it('probes again until the machine answers', async () => {
		let probes = 0;
		fake.setResult('machines.streamExec', () => {
			probes += 1;
			return probes === 1
				? {
						error: new actualSdk.APIConnectionError(
							'cannot connect to VM agent',
						),
					}
				: { exitCode: 0 };
		});
		const out = await run('machines.waitUntilReady', {
			machineId: 'm-1',
			timeoutMs: 5000,
		});
		expect(out).toMatchObject({ id: 'm-1', status: 'running' });
		expect(fake.callsTo('machines.streamExec')).toHaveLength(2);
	});

	it('answers 409 with the id of a fork that failed', async () => {
		fake.setResult('machines.get', (id) =>
			fakeMachine({ id, status: 'failed' }),
		);
		const error = (await run('machines.fork', { machineId: 'm-1' }).catch(
			(e) => e,
		)) as ApiError;
		expect(error.status).toBe(409);
		expect(error.body).toMatchObject({ machineId: 'm-fork' });
		expect(error.message).toContain('failed');
	});
});

describe('files', () => {
	it('refuses a download over maxBytes before reading it', async () => {
		fake.setResult('fs.stat', () => ({ ...fakeEntryOfSize(11) }));
		const error = (await run('files.download', {
			machineId: 'm-1',
			path: '/home/boxd/big',
			maxBytes: 10,
		}).catch((e) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(413);
		expect(fake.callsTo('fs.read')).toHaveLength(0);
	});

	it('refuses a file that grew past maxBytes after the size check', async () => {
		fake.setResult('fs.read', () => new Uint8Array(11));
		const error = (await run('files.download', {
			machineId: 'm-1',
			path: '/home/boxd/log',
			maxBytes: 10,
		}).catch((e) => e)) as ApiError;
		expect(error.status).toBe(413);
		expect(fake.callsTo('fs.read')[0]?.[2]).toEqual({ length: 11 });
	});

	it('rejects content that is not base64', async () => {
		await expect(
			run('files.upload', {
				machineId: 'm-1',
				path: '/a.bin',
				content: 'not base64!',
				encoding: 'base64',
			}),
		).rejects.toThrow(/base64/);
		expect(fake.callsTo('fs.write')).toHaveLength(0);
	});

	it('accepts only well-formed base64', async () => {
		for (const content of ['A', '=', 'AAAAA', 'AQ', 'A=AA', 'AQ===']) {
			await expect(
				run('files.upload', {
					machineId: 'm-1',
					path: '/a.bin',
					content,
					encoding: 'base64',
				}),
			).rejects.toThrow(/base64/);
		}
		expect(fake.callsTo('fs.write')).toHaveLength(0);
		for (const content of ['AQ==', 'AAE=', 'AAEC', 'AAEC\nAQ==', '']) {
			await run('files.upload', {
				machineId: 'm-1',
				path: '/a.bin',
				content,
				encoding: 'base64',
			});
		}
		expect(fake.callsTo('fs.write')).toHaveLength(5);
	});

	it('checks a 5 MiB base64 upload', async () => {
		const content = Buffer.alloc(5 * 1024 * 1024, 7).toString('base64');
		await run('files.upload', {
			machineId: 'm-1',
			path: '/a.bin',
			content,
			encoding: 'base64',
		});
		expect(fake.callsTo('fs.write')).toHaveLength(1);
	});

	it('leaves the path out of a too-large download error', async () => {
		const path = '/exports/alice@example.com/report.csv';
		fake.setResult('fs.stat', () => ({ ...fakeEntryOfSize(11) }));
		const early = (await run('files.download', {
			machineId: 'm-1',
			path,
			maxBytes: 10,
		}).catch((e) => e)) as ApiError;
		expect(early.status).toBe(413);
		expect(early.message).not.toContain('example.com');
		fake.setResult('fs.stat', () => ({ ...fakeEntryOfSize(1) }));
		fake.setResult('fs.read', () => new Uint8Array(11));
		const late = (await run('files.download', {
			machineId: 'm-1',
			path,
			maxBytes: 10,
		}).catch((e) => e)) as ApiError;
		expect(late.status).toBe(413);
		expect(late.message).not.toContain('example.com');
	});

	it('returns binary content as base64', async () => {
		fake.setResult('fs.read', () => new Uint8Array([0, 255]));
		const out = await run('files.download', {
			machineId: 'm-1',
			path: '/home/boxd/a.bin',
			encoding: 'base64',
		});
		expect(out).toMatchObject({ content: 'AP8=', size: 2 });
	});

	it('writes text as is, and stops a listing at limit', async () => {
		await run('files.upload', {
			machineId: 'm-1',
			path: '/home/boxd/a.txt',
			content: 'hi',
		});
		expect(fake.callsTo('fs.write')[0]).toEqual([
			'm-1',
			'/home/boxd/a.txt',
			'hi',
			{},
		]);
		const out = await run('files.list', {
			machineId: 'm-1',
			path: '/home/boxd',
			limit: 1,
		});
		expect(out).toMatchObject({ truncated: true });
		expect((out as { entries: unknown[] }).entries).toHaveLength(1);
	});

	it('maps filesystem errors by their reason', async () => {
		fake.setResult('fs.stat', () => {
			throw new actualSdk.MachineFileNotFoundError('ENOENT /x', 5, '/x');
		});
		await expect(
			run('files.stat', { machineId: 'm-1', path: '/x' }),
		).rejects.toMatchObject({ status: 404 });
		fake.setResult('fs.remove', () => {
			throw new actualSdk.MachineIsADirectoryError('EISDIR /d', 9, '/d');
		});
		await expect(
			run('files.remove', { machineId: 'm-1', path: '/d' }),
		).rejects.toMatchObject({ status: 400 });
		fake.setResult('fs.write', () => {
			throw new actualSdk.MachinePermissionError('EACCES /etc/x', 7, '/etc/x');
		});
		await expect(
			run('files.upload', { machineId: 'm-1', path: '/etc/x', content: '' }),
		).rejects.toMatchObject({ status: 403 });
	});
});

function fakeEntryOfSize(size: number) {
	return {
		name: 'big',
		path: '/home/boxd/big',
		type: 'file',
		isDir: false,
		size,
		mode: 0o644,
		mtime: new Date(0),
		symlinkTarget: null,
	};
}

describe('snapshots.create', () => {
	beforeEach(() => jest.useFakeTimers());
	afterEach(() => jest.useRealTimers());

	it('waits for the version this save made and describes that version', async () => {
		// Saving over "base": version 1 is current until version 2 is ready,
		// then the name switches to version 2.
		fake.setResult('snapshots.create', () => ({
			id: 'snap_1',
			name: 'base',
			version: 2,
			status: 'pending',
			staged: false,
			pausedAutomations: 0,
		}));
		const states = ['saving', 'saving', 'ready'];
		fake.setResult('snapshots.versions', () => {
			const status = states.shift() ?? 'ready';
			const ready = status === 'ready';
			return [
				{
					version: 2,
					current: ready,
					status,
					staged: false,
					storage: 'local',
					sizeBytes: 4096,
					createdAt: new Date('2026-11-28T12:00:00Z'),
					vcpu: 4,
					memoryBytes: 17179869184,
				},
				{
					version: 1,
					current: !ready,
					status: 'ready',
					staged: false,
					storage: 'local',
					sizeBytes: 1024,
					createdAt: new Date('2026-11-28T10:00:01Z'),
					vcpu: 2,
					memoryBytes: 8589934592,
				},
			];
		});
		// get() describes the current version, which by now can be a later
		// save: the result must not take its version, size or timestamps from it.
		fake.setResult('snapshots.get', () =>
			fakeSnapshot({ version: 3, sizeBytes: 9999, vcpu: 8 }),
		);
		const done = run('snapshots.create', { machineId: 'm-1', name: 'base' });
		await jest.advanceTimersByTimeAsync(2000);
		await expect(done).resolves.toEqual({
			id: 'snap_1',
			name: 'base',
			version: 2,
			status: 'ready',
			storage: 'local',
			sizeBytes: 4096,
			vcpu: 4,
			memoryBytes: 17179869184,
			region: 'fra',
			createdAt: '2026-11-28T10:00:00.000Z',
			updatedAt: '2026-11-28T12:00:00.000Z',
		});
		expect(fake.callsTo('snapshots.versions')).toHaveLength(3);
	});

	it('returns at once with waitUntilReady false, describing only this save', async () => {
		fake.setResult('snapshots.versions', () => [
			{ version: 1, current: true, status: 'ready', sizeBytes: 1024 },
		]);
		fake.setResult('snapshots.create', () => ({
			id: 'snap_1',
			name: 'base',
			version: 2,
			status: 'pending',
			staged: false,
			pausedAutomations: 0,
		}));
		const out = await run('snapshots.create', {
			machineId: 'm-1',
			name: 'base',
			waitUntilReady: false,
		});
		expect(out).toMatchObject({
			version: 2,
			status: 'pending',
			sizeBytes: null,
			vcpu: null,
			memoryBytes: null,
			storage: null,
			updatedAt: null,
		});
		expect(fake.callsTo('snapshots.versions')).toHaveLength(1);
	});

	it('reports a failed save even with waitUntilReady false', async () => {
		fake.setResult('snapshots.versions', () => [
			{ version: 1, status: 'failed' },
		]);
		await expect(
			run('snapshots.create', {
				machineId: 'm-1',
				name: 'base',
				waitUntilReady: false,
			}),
		).rejects.toMatchObject({ status: 500 });
		expect(fake.callsTo('snapshots.get')).toHaveLength(0);
	});

	it('gives up at readyTimeoutMs when a versions call hangs', async () => {
		fake.setResult('snapshots.versions', () => new Promise(() => undefined));
		const slow = run('snapshots.create', {
			machineId: 'm-1',
			name: 'base',
			readyTimeoutMs: 1500,
		}).catch((e) => e);
		await jest.advanceTimersByTimeAsync(1600);
		await expect(slow).resolves.toMatchObject({ status: 504 });
	});

	it('leaves the snapshot name out of its errors', async () => {
		const name = 'alice@example.com';
		fake.setResult('snapshots.versions', () => [
			{ version: 1, status: 'failed' },
		]);
		const failed = (await run('snapshots.create', {
			machineId: 'm-1',
			name,
		}).catch((e) => e)) as ApiError;
		expect(failed.status).toBe(500);
		expect(failed.message).not.toContain('example.com');

		fake.setResult('snapshots.versions', () => [
			{ version: 1, status: 'saving' },
		]);
		const slow = run('snapshots.create', {
			machineId: 'm-1',
			name,
			readyTimeoutMs: 1500,
		}).catch((e) => e);
		await jest.advanceTimersByTimeAsync(3000);
		const timedOut = (await slow) as ApiError;
		expect(timedOut.status).toBe(504);
		expect(timedOut.message).not.toContain('example.com');
	});

	it('fails on "failed" and on its timeout', async () => {
		fake.setResult('snapshots.versions', () => [
			{ version: 1, status: 'failed' },
		]);
		await expect(
			run('snapshots.create', { machineId: 'm-1', name: 'base' }),
		).rejects.toMatchObject({ status: 500 });

		fake.setResult('snapshots.versions', () => [
			{ version: 1, status: 'saving' },
		]);
		const slow = run('snapshots.create', {
			machineId: 'm-1',
			name: 'base',
			readyTimeoutMs: 2500,
		}).catch((e) => e);
		await jest.advanceTimersByTimeAsync(5000);
		await expect(slow).resolves.toMatchObject({ status: 504 });
	});
});

describe('checkpoints.create', () => {
	beforeEach(() => jest.useFakeTimers());
	afterEach(() => jest.useRealTimers());

	it('polls until the checkpoint is ready', async () => {
		let reads = 0;
		fake.setResult('checkpoints.list', () => {
			reads += 1;
			return [fakeCheckpoint({ status: reads < 3 ? 'pending' : 'ready' })];
		});
		const done = run('checkpoints.create', {
			machineId: 'm-1',
			name: 'before',
		});
		await jest.advanceTimersByTimeAsync(2500);
		await expect(done).resolves.toMatchObject({ status: 'ready' });
		expect(reads).toBe(3);
	});

	it('returns the pending checkpoint at once with waitUntilReady false', async () => {
		fake.setResult('checkpoints.list', () => []);
		const out = await run('checkpoints.create', {
			machineId: 'm-1',
			name: 'before',
			waitUntilReady: false,
		});
		expect(out).toMatchObject({
			id: 'ckpt_1',
			status: 'pending',
			sizeBytes: null,
		});
	});

	it('fails on "failed" and on its timeout', async () => {
		fake.setResult('checkpoints.list', () => [
			fakeCheckpoint({ status: 'failed' }),
		]);
		await expect(
			run('checkpoints.create', { machineId: 'm-1', name: 'before' }),
		).rejects.toMatchObject({ status: 500 });

		fake.setResult('checkpoints.list', () => [
			fakeCheckpoint({ status: 'pending' }),
		]);
		const slow = run('checkpoints.create', {
			machineId: 'm-1',
			name: 'before',
			readyTimeoutMs: 1500,
		}).catch((e) => e);
		await jest.advanceTimersByTimeAsync(2000);
		await expect(slow).resolves.toMatchObject({ status: 504 });
	});
});

describe('proxies', () => {
	it('refuses "auto" for a named route', async () => {
		await expect(
			run('proxies.setPort', { machineId: 'm-1', name: 'api', port: 'auto' }),
		).rejects.toThrow('default route');
		expect(fake.callsTo('proxies.setPort')).toHaveLength(0);
	});

	it('refuses a route name that is not a subdomain label', async () => {
		await expect(
			run('proxies.create', { machineId: 'm-1', name: 'API_1', port: 3000 }),
		).rejects.toThrow();
		expect(fake.callsTo('proxies.create')).toHaveLength(0);
	});
});

describe('input checks and readiness details', () => {
	it('refuses a bad env name without echoing it', async () => {
		const error = (await run('machines.exec', {
			machineId: 'm-1',
			command: 'env',
			env: { 'alice@example.com': '1' },
		}).catch((e) => e)) as Error;
		expect(error).toBeInstanceOf(Error);
		expect(error.message).toContain('shell variable names');
		expect(error.message).not.toContain('example.com');
		expect(fake.callsTo('machines.streamExec')).toHaveLength(0);
	});

	it('refuses a label key with "="', async () => {
		await expect(
			run('machines.list', { labels: { 'env=prod': 'x' } }),
		).rejects.toThrow('Label keys cannot contain');
		expect(fake.callsTo('machines.list')).toHaveLength(0);
	});

	it('treats " ALL " as every region, not a client region', async () => {
		await run('machines.list', { region: ' ALL ' });
		expect(fake.clients[0]?.options.region).toBe('');
	});

	it('probes the machine by its id when given its name', async () => {
		await run('machines.waitUntilReady', { machineId: 'box-1' });
		expect(fake.callsTo('machines.get')[0]).toEqual(['box-1']);
		expect(fake.callsTo('machines.streamExec')[0]?.[0]).toBe('box-1');
	});

	it('passes a missing machine through as 404, without advice', async () => {
		fake.setResult('machines.get', () => {
			throw new actualSdk.NotFoundError('VM not found', 5);
		});
		const error = (await run('machines.waitUntilReady', {
			machineId: 'gone',
		}).catch((e) => e)) as ApiError;
		expect(error.status).toBe(404);
		expect(error.message).not.toContain('exists');
	});

	it('tells to start a machine that stopped while starting', async () => {
		fake.setResult('machines.get', (id) =>
			fakeMachine({ id, status: 'stopped' }),
		);
		const error = (await run('machines.start', { machineId: 'm-1' }).catch(
			(e) => e,
		)) as ApiError;
		expect(error.status).toBe(409);
		expect(error.message).toContain('machines.start');
		expect(error.body).toMatchObject({ machineId: 'm-1' });
	});

	it('says what proxies.create answered when the listing lacks the route', async () => {
		fake.setResult('proxies.list', () => []);
		const out = await run('proxies.create', {
			machineId: 'm-1',
			name: 'api',
			port: 3001,
		});
		expect(out).toMatchObject({
			name: 'api',
			port: 3001,
			domain: null,
			url: null,
		});
	});
});
