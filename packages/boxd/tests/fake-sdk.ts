// A stand-in for `@boxd-sh/sdk`: the real SDK's error classes, and a recorded
// fake client for every call the plugin makes.
import type { BoxdSdkModule } from '../client';

type Call = { method: string; args: unknown[] };

export type FakeSdk = {
	sdk: BoxdSdkModule;
	calls: Call[];
	/** Options each client was built with, and whether it was closed. */
	clients: { options: Record<string, unknown>; closed: boolean }[];
	callsTo(method: string): unknown[][];
	/** Override one fake method's result by its recorded name. */
	setResult(method: string, impl: (...args: unknown[]) => unknown): void;
	/** Every streamExec stream, and whether it was closed (cancelled). */
	streams: { closed: boolean }[];
};

/**
 * What a fake streamExec produces. `hang` waits until the stream is closed,
 * then ends as a cancelled call does; `stubborn` never ends, closed or not.
 */
export type FakeExec = {
	stdout?: (string | Uint8Array)[];
	stderr?: (string | Uint8Array)[];
	exitCode?: number;
	error?: Error;
	hang?: boolean;
	stubborn?: boolean;
};

function bytes(chunk: string | Uint8Array): Uint8Array {
	return typeof chunk === 'string' ? new TextEncoder().encode(chunk) : chunk;
}

export function fakeMachine(overrides: Record<string, unknown> = {}) {
	return {
		id: 'm-1',
		name: 'box-1',
		status: 'running',
		imageRef: 'ubuntu-24.04',
		restartPolicy: null,
		createdAt: new Date('2026-11-28T10:00:00Z'),
		resources: { vcpu: 2, memoryBytes: 8589934592, diskBytes: 107374182400 },
		org: { id: 'org-1', name: 'acme' },
		shared: true,
		networking: { networks: [], isolated: true },
		egressAllow: [],
		labels: { env: 'ci' },
		access: {
			sshPort: 2201,
			domain: 'box-1.boxd.sh',
			url: 'https://box-1.boxd.sh',
			desktopUrl: '',
			customDomains: [],
		},
		idle: { suspendAfter: 0, hibernateAfter: 14400, destroyAfter: 0 },
		deleteAt: null,
		botProtectionMode: 'on',
		source: null,
		hibernatedAt: null,
		lastConnectedAt: null,
		bootTimeMs: 180,
		region: 'fra',
		...overrides,
	};
}

export function fakeSnapshot(overrides: Record<string, unknown> = {}) {
	return {
		id: 'snap_1',
		name: 'base',
		version: 1,
		status: 'ready',
		sizeBytes: 1024,
		createdAt: new Date('2026-11-28T10:00:00Z'),
		updatedAt: new Date('2026-11-28T10:00:01Z'),
		vcpu: 2,
		memoryBytes: 8589934592,
		useCount: 0,
		storage: 'local',
		archived: false,
		region: 'fra',
		os: 'linux',
		...overrides,
	};
}

export function fakePort(overrides: Record<string, unknown> = {}) {
	return {
		machineId: 'm-1',
		machineName: 'box-1',
		dns: 'box-1.boxd.sh',
		publicPort: 40123,
		machinePort: 5432,
		protocol: 'tcp',
		...overrides,
	};
}

export function fakeCheckpoint(overrides: Record<string, unknown> = {}) {
	return {
		id: 'ckpt_1',
		name: 'before',
		status: 'ready',
		sizeBytes: 2048,
		createdAt: new Date('2026-11-28T10:00:00Z'),
		createdBy: 'user-1',
		available: true,
		...overrides,
	};
}

export function fakeEntry(overrides: Record<string, unknown> = {}) {
	return {
		name: 'a.txt',
		nameBytes: new Uint8Array(),
		path: '/home/boxd/a.txt',
		pathBytes: new Uint8Array(),
		type: 'file',
		targetType: 'file',
		isDir: false,
		isFile: true,
		isSymlink: false,
		size: 5,
		mode: 0o644,
		mtime: new Date('2026-11-28T10:00:00Z'),
		uid: 1000,
		gid: 1000,
		symlinkTarget: null,
		symlinkTargetBytes: null,
		...overrides,
	};
}

function regional<T>(
	items: T[],
	elsewhere: unknown[] = [],
	unavailable: string[] = [],
) {
	return Object.assign(items, { elsewhere, unavailable });
}

function fakeStream(spec: FakeExec, record: { closed: boolean }) {
	let release: () => void = () => undefined;
	const closed = new Promise<void>((resolve) => {
		release = resolve;
	});
	async function* chunks(items: (string | Uint8Array)[] | undefined) {
		if (spec.stubborn) await new Promise(() => undefined);
		if (spec.hang) await closed;
		if (spec.error) throw spec.error;
		for (const item of items ?? []) yield bytes(item);
	}
	return {
		stdout: chunks(spec.stdout),
		stderr: chunks(spec.stderr),
		wait: async () => {
			if (spec.stubborn) await new Promise(() => undefined);
			if (spec.hang) {
				await closed;
				throw new Error('stream closed');
			}
			if (spec.error) throw spec.error;
			return spec.exitCode ?? 0;
		},
		close: () => {
			record.closed = true;
			release();
		},
	};
}

async function* generate<T>(items: T[]): AsyncGenerator<T> {
	for (const item of items) yield item;
}

export function createFakeSdk(actual: BoxdSdkModule): FakeSdk {
	const calls: Call[] = [];
	const clients: FakeSdk['clients'] = [];
	const streams: FakeSdk['streams'] = [];
	const overrides = new Map<string, (...args: unknown[]) => unknown>();

	const rec =
		(method: string, impl: (...args: unknown[]) => unknown = () => undefined) =>
		async (...args: unknown[]) => {
			calls.push({ method, args });
			const fn = overrides.get(method) ?? impl;
			return fn(...args);
		};
	const recGen =
		(method: string, items: () => unknown[]) =>
		(...args: unknown[]) => {
			calls.push({ method, args });
			const fn = overrides.get(method);
			return generate(fn ? (fn(...args) as unknown[]) : items());
		};

	class FakeBoxd {
		readonly machines = {
			list: rec('machines.list', () =>
				regional([fakeMachine()], [{ region: 'nyc', count: 2 }]),
			),
			get: rec('machines.get', (id) => fakeMachine({ id })),
			create: rec('machines.create', () =>
				fakeMachine({ id: 'm-new', status: 'pending' }),
			),
			delete: rec('machines.delete'),
			start: rec('machines.start'),
			stop: rec('machines.stop'),
			pause: rec('machines.pause', () => ({ suspendUs: 2500 })),
			resume: rec('machines.resume', () => ({ resumeUs: 900 })),
			hibernate: rec('machines.hibernate'),
			wake: rec('machines.wake'),
			fork: rec('machines.fork', () =>
				fakeMachine({
					id: 'm-fork',
					status: 'pending',
					source: { kind: 'fork', name: 'box-1', version: null, id: 'm-1' },
				}),
			),
			waitUntilReady: rec('machines.waitUntilReady', (id) =>
				fakeMachine({ id }),
			),
			updateLabels: rec('machines.updateLabels', () => ({
				env: 'prod',
			})),
			streamExec: (...args: unknown[]) => {
				calls.push({ method: 'machines.streamExec', args });
				const impl = overrides.get('machines.streamExec');
				const spec = (impl ? impl(...args) : undefined) as FakeExec | undefined;
				const record = { closed: false };
				streams.push(record);
				return fakeStream(
					spec ?? { stdout: ['hello\n'], stderr: ['warn\n'], exitCode: 3 },
					record,
				);
			},
			proxies: {
				list: rec('proxies.list', (machine) => [
					{
						name: null,
						machineId: 'm-1',
						machineName: String(machine),
						domain: 'box-1.boxd.sh',
						port: 8000,
						portMode: 'auto',
						isDefault: true,
					},
					{
						name: 'api',
						machineId: 'm-1',
						machineName: String(machine),
						domain: 'api.box-1.boxd.sh',
						port: 3001,
						portMode: 'locked',
						isDefault: false,
					},
				]),
				create: rec('proxies.create', (_machine, name, port) => ({
					name,
					port,
				})),
				setPort: rec('proxies.setPort'),
				delete: rec('proxies.delete'),
			},
			ports: {
				list: rec('ports.list', () => [fakePort()]),
				expose: rec('ports.expose', (_id, port, params) =>
					fakePort({
						machinePort: port,
						protocol: (params as { protocol?: string })?.protocol ?? 'tcp',
					}),
				),
				unexpose: rec('ports.unexpose', (_id, port) =>
					fakePort({ machinePort: port }),
				),
			},
			checkpoints: {
				list: rec('checkpoints.list', () => [fakeCheckpoint()]),
				create: rec('checkpoints.create', (_id, name) => ({
					id: 'ckpt_1',
					name,
					status: 'pending',
				})),
				restore: rec('checkpoints.restore'),
				delete: rec('checkpoints.delete'),
			},
			fs: {
				write: rec('fs.write', (_id, path) => fakeEntry({ path })),
				read: rec('fs.read', () => new TextEncoder().encode('hé!')),
				stat: rec('fs.stat', (_id, path) => fakeEntry({ path })),
				listIter: recGen('fs.listIter', () => [
					fakeEntry(),
					fakeEntry({
						name: 'src',
						path: '/home/boxd/src',
						type: 'directory',
						isDir: true,
						size: 4096,
						mode: 0o755,
					}),
				]),
				mkdir: rec('fs.mkdir'),
				remove: rec('fs.remove'),
			},
		};
		readonly snapshots = {
			list: rec('snapshots.list', () => regional([fakeSnapshot()])),
			get: rec('snapshots.get', (name) => fakeSnapshot({ name })),
			create: rec('snapshots.create', (_machine, name) => ({
				id: 'snap_2',
				name,
				version: 1,
				status: 'pending',
				staged: false,
				pausedAutomations: 0,
			})),
			versions: rec('snapshots.versions', () => [
				{ version: 1, current: true, status: 'ready', staged: false },
			]),
			delete: rec('snapshots.delete'),
		};
		readonly #record: FakeSdk['clients'][number];
		constructor(options: Record<string, unknown>) {
			this.#record = { options, closed: false };
			clients.push(this.#record);
		}
		async close() {
			this.#record.closed = true;
		}
	}

	return {
		// The fake client only has the calls the plugin makes.
		sdk: { ...actual, Boxd: FakeBoxd } as unknown as BoxdSdkModule,
		calls,
		clients,
		streams,
		callsTo: (method) =>
			calls.filter((c) => c.method === method).map((c) => c.args),
		setResult: (method, impl) => {
			overrides.set(method, impl);
		},
	};
}
