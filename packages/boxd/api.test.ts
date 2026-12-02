// Live suite against real boxd. Needs BOXD_API_KEY (an API key from
// `boxd auth keys create`). Optional: BOXD_LIVE_REGION (default "fra"),
// BOXD_LIVE_ORG, BOXD_LIVE_PREFIX (machine and snapshot name prefix, default
// "corsair-live-"), BOXD_LIVE_LABELS ("k=v,k=v", added to every machine) and
// BOXD_LIVE_KEEP_SNAPSHOT=1 (keep the snapshot it saves; snapshots.delete is
// then checked on a missing name).
//
// It makes four small isolated machines (the default size): one for most
// steps, one restored from a snapshot of it, one fork, and one through
// createCorsair in the second suite. Each is deleted by
// its own step, by the id create returned. A machine a failed run leaves
// behind is hibernated, not deleted, and its id printed. A full run takes
// about two minutes.
import { createHash, randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { boxdEndpointsNested } from './endpoints';
import { boxd } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => null),
}));

const apiKey = process.env.BOXD_API_KEY;
if (!apiKey) {
	console.warn('[boxd] skipping live tests: set BOXD_API_KEY');
}
const describeLive = apiKey ? describe : describe.skip;

type Endpoint = (ctx: unknown, input: unknown) => Promise<unknown>;
const tree = boxdEndpointsNested as unknown as Record<
	string,
	Record<string, Endpoint>
>;

const region = process.env.BOXD_LIVE_REGION || 'fra';
const prefix = process.env.BOXD_LIVE_PREFIX || 'corsair-live-';
const run = Date.now().toString(36);
// The run label goes last, so BOXD_LIVE_LABELS can't replace the value the
// list checks look for.
const labels: Record<string, string> = {
	...Object.fromEntries(
		(process.env.BOXD_LIVE_LABELS ?? '')
			.split(',')
			.filter((pair) => pair.includes('='))
			.map((pair) => pair.split('=', 2) as [string, string]),
	),
	'corsair-live': run,
};

function ctxWith(key: string | undefined) {
	return {
		key,
		options: { region, org: process.env.BOXD_LIVE_ORG || undefined },
		keys: {},
		$getAccountId: async () => 'live',
	};
}
const ctx = ctxWith(apiKey);

const results: { op: string; ok: boolean; ms: number; note?: string }[] = [];

async function call<T = Record<string, unknown>>(
	op: string,
	input: Record<string, unknown> = {},
	note?: string,
): Promise<T> {
	const [group, name] = op.split('.') as [string, string];
	const fn = tree[group]?.[name];
	if (!fn) throw new Error(`no op ${op}`);
	const started = Date.now();
	try {
		const out = (await fn(ctx, input)) as T;
		results.push({ op, ok: true, ms: Date.now() - started, note });
		return out;
	} catch (error) {
		results.push({
			op,
			ok: false,
			ms: Date.now() - started,
			note: (error as Error).message.slice(0, 160),
		});
		throw error;
	}
}

async function expectStatus(
	op: string,
	input: Record<string, unknown>,
	status: number,
	context = ctx,
) {
	const [group, name] = op.split('.') as [string, string];
	const started = Date.now();
	const error = (await tree[group]
		?.[name]?.(context, input)
		.catch((e) => e)) as { status?: number; message?: string };
	results.push({
		op,
		ok: error?.status === status,
		ms: Date.now() - started,
		note: `expected ${status}, got ${error?.status}: ${error?.message?.slice(0, 110)}`,
	});
	expect(error?.status).toBe(status);
}

type Machine = {
	id: string;
	name: string;
	status: string;
	isolated: boolean;
	labels: Record<string, string>;
	source: { kind: string; name: string } | null;
};
type Exec = {
	exitCode: number;
	stdout: string;
	stderr: string;
	stdoutTruncated: boolean;
};

// Every machine this run made, and those its own delete step hasn't removed yet.
const created: string[] = [];
const alive = new Map<string, string>();

function track(machine: { id: string; name: string }) {
	created.push(`${machine.name} (${machine.id})`);
	alive.set(machine.id, machine.name);
}

/**
 * Track the machine a create, restore or fork made. When the call fails after
 * the machine exists (the wait for it to be ready), the error carries its id:
 * track that too, so afterAll hibernates it.
 */
async function making<T extends { id: string; name: string }>(
	made: Promise<T>,
): Promise<T> {
	try {
		const machine = await made;
		track(machine);
		return machine;
	} catch (error) {
		const id = (error as { body?: { machineId?: unknown } }).body?.machineId;
		if (typeof id === 'string') track({ id, name: 'not ready' });
		throw error;
	}
}
let mainId = '';
const snapshotName = `${prefix}snap-${run}`;
const keepSnapshot = process.env.BOXD_LIVE_KEEP_SNAPSHOT === '1';

async function sh(machineId: string, command: string): Promise<Exec> {
	return call<Exec>('machines.exec', { machineId, command });
}

async function waitForStatus(machineId: string, want: string) {
	let status = '';
	for (let i = 0; i < 30 && status !== want; i++) {
		status = (await call<Machine>('machines.get', { machineId })).status;
		if (status !== want) await new Promise((r) => setTimeout(r, 1000));
	}
	expect(status).toBe(want);
}

async function deleteAndConfirm(machineId: string) {
	await call('machines.delete', { machineId });
	alive.delete(machineId);
	await expectStatus('machines.get', { machineId }, 404);
}

// Runs after both suites: hibernates anything a failed step left and prints
// what every call did.
afterAll(async () => {
	if (!apiKey) return;
	for (const [id, name] of alive) {
		try {
			await call('machines.hibernate', { machineId: id });
			let status = '';
			for (let i = 0; i < 20 && status !== 'hibernated'; i++) {
				await new Promise((r) => setTimeout(r, 1000));
				status = (await call<Machine>('machines.get', { machineId: id }))
					.status;
			}
			console.warn(
				status === 'hibernated'
					? `[boxd live] left hibernated: ${name} (${id})`
					: `[boxd live] asked ${name} (${id}) to hibernate, still "${status}": check it by hand`,
			);
		} catch (error) {
			console.warn(
				`[boxd live] could not hibernate ${name} (${id}), clean it up by hand: ${(error as Error).message}`,
			);
		}
	}
	console.log(`[boxd live] machines made: ${created.join(', ') || 'none'}`);
	const passed = results.filter((r) => r.ok).length;
	console.log(
		`[boxd live] ${passed}/${results.length} calls as expected, region ${region}\n${results
			.map(
				(r) =>
					`${r.ok ? 'ok  ' : 'FAIL'} ${r.op.padEnd(24)} ${String(r.ms).padStart(6)} ms${r.note ? `  ${r.note}` : ''}`,
			)
			.join('\n')}`,
	);
});

describeLive('boxd live', () => {
	jest.setTimeout(300_000);

	it('refuses a wrong key with 401', async () => {
		await expectStatus(
			'machines.list',
			{},
			401,
			ctxWith('corsair-live-not-a-real-key'),
		);
	});

	it('creates an isolated machine and finds it', async () => {
		const machine = await making(
			call<Machine>(
				'machines.create',
				{ name: `${prefix}m-${run}`, labels, autoSuspendTimeout: 0 },
				'create + wait until ready',
			),
		);
		mainId = machine.id;
		expect(machine).toMatchObject({ status: 'running', isolated: true });
		expect(machine.labels).toMatchObject(labels);

		await expect(
			call('machines.get', { machineId: machine.name }),
		).resolves.toMatchObject({ id: mainId });
		const list = await call<{ machines: Machine[] }>('machines.list', {
			labels: { 'corsair-live': run },
		});
		expect(list.machines.map((m) => m.id)).toEqual([mainId]);
		const all = await call<{ machines: Machine[] }>('machines.list', {
			region: 'all',
			labels: { 'corsair-live': run },
		});
		expect(all.machines.map((m) => m.id)).toEqual([mainId]);
		await call('machines.waitUntilReady', { machineId: mainId });

		const updated = await call<{ labels: Record<string, string> }>(
			'machines.updateLabels',
			{ machineId: mainId, set: { step: 'labels' }, remove: ['nope'] },
		);
		expect(updated.labels).toMatchObject({ ...labels, step: 'labels' });
		await call('machines.updateLabels', {
			machineId: mainId,
			remove: ['step'],
		});
	});

	it('runs commands', async () => {
		const out = await sh(mainId, 'echo out; echo err >&2; exit 3');
		expect(out).toMatchObject({
			exitCode: 3,
			stdout: 'out\n',
			stderr: 'err\n',
		});

		const argv = await call<Exec>('machines.exec', {
			machineId: mainId,
			command: ['printf', '%s|', 'a b', "it's"],
		});
		expect(argv.stdout).toBe("a b|it's|");

		const env = await call<Exec>('machines.exec', {
			machineId: mainId,
			command: 'echo "$GREETING from $(pwd) as $(whoami)"',
			env: { GREETING: 'hello' },
			cwd: '/tmp',
		});
		expect(env.stdout).toBe('hello from /tmp as boxd\n');

		const badCwd = await call<Exec>('machines.exec', {
			machineId: mainId,
			command: 'pwd',
			cwd: '/does/not/exist',
		});
		expect(badCwd.exitCode).not.toBe(0);

		// stdin is closed, so a command that reads it doesn't hang.
		const stdin = await sh(mainId, 'cat; echo after');
		expect(stdin.stdout).toBe('after\n');

		const big = await call<Exec>('machines.exec', {
			machineId: mainId,
			command: 'head -c 3000 /dev/zero | tr "\\0" x',
			maxOutputBytes: 1000,
		});
		expect(big.stdout).toHaveLength(1000);
		expect(big.stdoutTruncated).toBe(true);

		await expectStatus(
			'machines.exec',
			{ machineId: mainId, command: 'sleep 1234', timeoutMs: 2000 },
			504,
		);
		// The timeout ends the command on the machine too.
		await new Promise((r) => setTimeout(r, 1000));
		expect((await sh(mainId, 'pgrep -fc "slee[p] 1234" || true')).stdout).toBe(
			'0\n',
		);
		await expectStatus(
			'machines.get',
			{ machineId: `${prefix}missing-${run}` },
			404,
		);
	});

	it('moves files in and out', async () => {
		const dir = '/home/boxd/corsair-live/a/b';
		await call('files.makeDirectory', { machineId: mainId, path: dir });
		const script = await call<{ mode: number }>('files.upload', {
			machineId: mainId,
			path: `${dir}/hello.sh`,
			content: '#!/bin/sh\necho "hé from a script"\n',
			mode: 0o755,
		});
		expect(script.mode & 0o777).toBe(0o755);
		expect((await sh(mainId, `${dir}/hello.sh`)).stdout).toBe(
			'hé from a script\n',
		);

		const data = randomBytes(5 * 1024 * 1024);
		const sha = createHash('sha256').update(data).digest('hex');
		await call(
			'files.upload',
			{
				machineId: mainId,
				path: '/home/boxd/corsair-live/blob.bin',
				content: data.toString('base64'),
				encoding: 'base64',
			},
			'5 MiB',
		);
		const remoteSha = await sh(
			mainId,
			'sha256sum /home/boxd/corsair-live/blob.bin | cut -d" " -f1',
		);
		expect(remoteSha.stdout.trim()).toBe(sha);
		const back = await call<{ content: string; size: number }>(
			'files.download',
			{
				machineId: mainId,
				path: '/home/boxd/corsair-live/blob.bin',
				encoding: 'base64',
				maxBytes: 6_000_000,
			},
			'5 MiB',
		);
		expect(back.size).toBe(data.length);
		expect(
			createHash('sha256')
				.update(Buffer.from(back.content, 'base64'))
				.digest('hex'),
		).toBe(sha);
		await expectStatus(
			'files.download',
			{
				machineId: mainId,
				path: '/home/boxd/corsair-live/blob.bin',
				maxBytes: 1000,
			},
			413,
		);

		const text = await call<{ content: string }>('files.download', {
			machineId: mainId,
			path: `${dir}/hello.sh`,
		});
		expect(text.content).toContain('hé from a script');
		await expect(
			call('files.stat', { machineId: mainId, path: `${dir}/hello.sh` }),
		).resolves.toMatchObject({ type: 'file', isDir: false });
		const listing = await call<{ entries: { name: string; isDir: boolean }[] }>(
			'files.list',
			{ machineId: mainId, path: '/home/boxd/corsair-live' },
		);
		expect(listing.entries.map((e) => e.name).sort()).toEqual([
			'a',
			'blob.bin',
		]);

		await expectStatus(
			'files.remove',
			{ machineId: mainId, path: '/home/boxd/corsair-live/a' },
			400,
		);
		await call('files.remove', {
			machineId: mainId,
			path: '/home/boxd/corsair-live/a',
			recursive: true,
		});
		await expectStatus(
			'files.stat',
			{ machineId: mainId, path: `${dir}/hello.sh` },
			404,
		);
		await expectStatus(
			'files.upload',
			{ machineId: mainId, path: '/etc/corsair-live', content: 'x' },
			403,
		);
	});

	it('publishes ports and restores a checkpoint', async () => {
		type Proxy = { name: string | null; url: string; port: number };
		const marker = `corsair-live-${run}`;
		await sh(
			mainId,
			`mkdir -p /tmp/www && echo ${marker} > /tmp/www/index.html && (nohup python3 -m http.server 3001 --directory /tmp/www >/dev/null 2>&1 &) && sleep 1`,
		);
		const route = await call<Proxy>('proxies.create', {
			machineId: mainId,
			name: 'api',
			port: 3001,
		});
		expect(route).toMatchObject({ name: 'api', port: 3001 });
		expect(route.url).toMatch(/^https:\/\/api\./);
		// A new route answers once its TLS certificate is issued (about 15 s).
		// Named routes skip bot protection, so a plain client gets through.
		let body = '';
		for (let i = 0; i < 30 && !body.includes(marker); i++) {
			body = await fetch(route.url, { signal: AbortSignal.timeout(5000) })
				.then((r) => r.text())
				.catch(() => '');
			if (!body.includes(marker)) await new Promise((r) => setTimeout(r, 2000));
		}
		results.push({
			op: 'GET proxy url',
			ok: body.includes(marker),
			ms: 0,
			note: 'the page the machine serves',
		});
		expect(body).toContain(marker);
		const routes = await call<{ proxies: Proxy[] }>('proxies.list', {
			machineId: mainId,
		});
		expect(routes.proxies.map((p) => p.name).sort()).toEqual(
			[null, 'api'].sort(),
		);
		const moved = await call<{ proxies: Proxy[] }>('proxies.setPort', {
			machineId: mainId,
			name: 'api',
			port: 3002,
		});
		expect(moved.proxies.find((p) => p.name === 'api')?.port).toBe(3002);
		await call('proxies.setPort', { machineId: mainId, port: 'auto' });
		await call('proxies.delete', { machineId: mainId, name: 'api' });
		const after = await call<{ proxies: Proxy[] }>('proxies.list', {
			machineId: mainId,
		});
		expect(after.proxies.map((p) => p.name)).toEqual([null]);
		await sh(mainId, 'pkill -f http.server; true');

		type Port = { publicPort: number; machinePort: number; host: string };
		const exposed = await call<Port>('ports.expose', {
			machineId: mainId,
			port: 5432,
		});
		expect(exposed.machinePort).toBe(5432);
		expect(exposed.publicPort).toBeGreaterThan(0);
		const ports = await call<{ ports: Port[] }>('ports.list', {
			machineId: mainId,
		});
		expect(ports.ports.map((p) => p.machinePort)).toEqual([5432]);
		await call('ports.list', {}, 'every machine');
		await expect(
			call('ports.unexpose', { machineId: mainId, port: 5432 }),
		).resolves.toMatchObject({ publicPort: exposed.publicPort });
		await expect(call('ports.list', { machineId: mainId })).resolves.toEqual({
			ports: [],
		});

		await sh(mainId, 'echo before > /home/boxd/ckpt-marker');
		await expect(
			call('checkpoints.create', { machineId: mainId, name: 'cp1' }),
		).resolves.toMatchObject({ name: 'cp1', status: 'ready' });
		await sh(mainId, 'echo after > /home/boxd/ckpt-marker');
		const checkpoints = await call<{
			checkpoints: { name: string; available: boolean | null }[];
		}>('checkpoints.list', { machineId: mainId });
		expect(checkpoints.checkpoints).toEqual([
			expect.objectContaining({ name: 'cp1', available: true }),
		]);
		await call('checkpoints.restore', { machineId: mainId, name: 'cp1' });
		expect((await sh(mainId, 'cat /home/boxd/ckpt-marker')).stdout).toBe(
			'before\n',
		);
		await call('checkpoints.delete', { machineId: mainId, name: 'cp1' });
		// The delete lands a moment after it answers.
		let left = 1;
		for (let i = 0; i < 15 && left > 0; i++) {
			left = (
				await call<{ checkpoints: unknown[] }>('checkpoints.list', {
					machineId: mainId,
				})
			).checkpoints.length;
			if (left > 0) await new Promise((r) => setTimeout(r, 1000));
		}
		expect(left).toBe(0);
		await expectStatus(
			'checkpoints.delete',
			{ machineId: mainId, name: 'cp1' },
			404,
		);
	});

	it('pauses, hibernates and wakes with processes intact', async () => {
		await sh(
			mainId,
			"nohup sh -c 'i=0; while true; do i=$((i+1)); echo $i > /tmp/ticks; sleep 1; done' >/dev/null 2>&1 & echo $! > /tmp/ticker.pid",
		);
		const pid = (await sh(mainId, 'cat /tmp/ticker.pid')).stdout.trim();
		expect(pid).toMatch(/^\d+$/);

		// pause answers before the status changes now and then.
		await call('machines.pause', { machineId: mainId });
		await waitForStatus(mainId, 'suspended');
		await expect(
			call('machines.resume', { machineId: mainId }),
		).resolves.toMatchObject({ status: 'running' });
		await expectStatus('machines.resume', { machineId: mainId }, 409);

		await call('machines.hibernate', { machineId: mainId });
		await waitForStatus(mainId, 'hibernated');
		// exec wakes a hibernated machine; the process is the same one.
		expect((await sh(mainId, `kill -0 ${pid} && echo alive`)).stdout).toBe(
			'alive\n',
		);

		// exec can answer while boxd still lists the machine as "starting",
		// and a hibernate takes a moment to land: wait for each state before
		// the next change, or boxd answers 409 or "couldn't wake".
		await call('machines.waitUntilReady', { machineId: mainId });
		await call('machines.hibernate', { machineId: mainId });
		await waitForStatus(mainId, 'hibernated');
		await expect(
			call('machines.wake', { machineId: mainId }),
		).resolves.toMatchObject({ status: 'running' });
		const before = Number((await sh(mainId, 'cat /tmp/ticks')).stdout);
		await new Promise((r) => setTimeout(r, 2000));
		const after = Number((await sh(mainId, 'cat /tmp/ticks')).stdout);
		expect(after).toBeGreaterThan(before);
	});

	it('snapshots a machine and restores it', async () => {
		await sh(mainId, 'echo first-save > /home/boxd/corsair-live/marker');
		const first = await call<{ name: string; status: string; version: number }>(
			'snapshots.create',
			{ machineId: mainId, name: snapshotName },
		);
		expect(first).toMatchObject({ name: snapshotName, status: 'ready' });
		// Saving over the name makes a new version; restores get that one.
		await sh(mainId, 'echo from-snapshot > /home/boxd/corsair-live/marker');
		const snapshot = await call<{ status: string; version: number }>(
			'snapshots.create',
			{ machineId: mainId, name: snapshotName },
			're-save',
		);
		expect(snapshot).toMatchObject({
			status: 'ready',
			version: first.version + 1,
		});
		await expect(
			call('snapshots.get', { name: snapshotName }),
		).resolves.toMatchObject({ status: 'ready', storage: 'local' });
		const list = await call<{ snapshots: { name: string }[] }>(
			'snapshots.list',
			{ limit: 1000 },
		);
		expect(list.snapshots.map((s) => s.name)).toContain(snapshotName);

		const restored = await making(
			call<Machine>(
				'machines.create',
				{ name: `${prefix}r-${run}`, fromSnapshot: snapshotName, labels },
				'from snapshot + wait until ready',
			),
		);
		expect(restored).toMatchObject({
			status: 'running',
			isolated: true,
			source: { kind: 'snapshot', name: snapshotName },
		});
		expect(
			(await sh(restored.id, 'cat /home/boxd/corsair-live/marker')).stdout,
		).toBe('from-snapshot\n');
		await deleteAndConfirm(restored.id);
	});

	it('forks a machine', async () => {
		await sh(mainId, 'echo from-fork > /home/boxd/corsair-live/marker');
		const fork = await making(
			call<Machine>(
				'machines.fork',
				{
					machineId: mainId,
					name: `${prefix}f-${run}`,
					labels: { step: 'fork' },
				},
				'fork + wait until ready',
			),
		);
		expect(fork).toMatchObject({
			status: 'running',
			isolated: true,
			source: { kind: 'fork' },
		});
		expect(fork.labels).toMatchObject({ ...labels, step: 'fork' });
		expect(
			(await sh(fork.id, 'cat /home/boxd/corsair-live/marker')).stdout,
		).toBe('from-fork\n');
		// The ticker started on the source runs in the fork too.
		expect((await sh(fork.id, 'test -s /tmp/ticks && echo ok')).stdout).toBe(
			'ok\n',
		);
		await deleteAndConfirm(fork.id);
	});

	it('stops and starts', async () => {
		await expect(
			call('machines.stop', { machineId: mainId }),
		).resolves.toMatchObject({ status: 'stopped' });
		await expectStatus(
			'machines.exec',
			{ machineId: mainId, command: 'true' },
			409,
		);
		await expect(
			call('machines.start', { machineId: mainId }),
		).resolves.toMatchObject({ status: 'running' });
		expect(
			(await sh(mainId, 'cat /home/boxd/corsair-live/marker')).stdout,
		).toBe('from-fork\n');
	});

	it('deletes the snapshot and the machine', async () => {
		if (keepSnapshot) {
			await expectStatus(
				'snapshots.delete',
				{ name: `${prefix}missing-${run}` },
				404,
			);
			console.warn(`[boxd live] kept snapshot ${snapshotName}`);
		} else {
			await call('snapshots.delete', { name: snapshotName });
			await expectStatus('snapshots.get', { name: snapshotName }, 404);
		}
		await deleteAndConfirm(mainId);
	});
});

// The path an app or agent takes: a Corsair instance with the key stored
// (encrypted) for the account, and typed calls on corsair.boxd.api.
describeLive('boxd live through createCorsair', () => {
	jest.setTimeout(300_000);

	it('runs a script on a fresh machine, hibernates it and deletes it', async () => {
		const testDb = createTestDatabase();
		let machineId = '';
		try {
			await createIntegrationAndAccount(testDb.db, 'boxd', 'default');
			const org = process.env.BOXD_LIVE_ORG || undefined;
			const corsair = createCorsair({
				plugins: [boxd({ region, ...(org ? { org } : {}) })],
				database: testDb.db,
				kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
			});
			await corsair.boxd.keys.issue_new_dek();
			await corsair.boxd.keys.set_api_key(apiKey as string);
			const api = corsair.boxd.api;
			const machine = await making(
				api.machines.create({ name: `${prefix}c-${run}`, labels }),
			);
			machineId = machine.id;
			expect(machine).toMatchObject({ status: 'running', isolated: true });

			const tools = await api.machines.exec({
				machineId,
				command:
					'docker --version && node --version && python3 --version && go version && git --version',
			});
			expect(tools.exitCode).toBe(0);
			console.log(`[boxd live] toolchain:\n${tools.stdout}`);

			await api.files.upload({
				machineId,
				path: '/home/boxd/job/fib.py',
				content:
					'import sys\na, b = 0, 1\nfor _ in range(int(sys.argv[1])):\n    a, b = b, a + b\nprint(a)\n',
			});
			const fib = await api.machines.exec({
				machineId,
				command: ['python3', 'fib.py', '90'],
				cwd: '/home/boxd/job',
			});
			expect(fib.stdout).toBe('2880067194370816120\n');

			await api.machines.hibernate({ machineId });
			let status = '';
			for (let i = 0; i < 30 && status !== 'hibernated'; i++) {
				status = (await api.machines.get({ machineId })).status;
				if (status !== 'hibernated')
					await new Promise((r) => setTimeout(r, 1000));
			}
			expect(status).toBe('hibernated');
			const woken = await api.machines.exec({
				machineId,
				command: 'cat /home/boxd/job/fib.py | wc -l',
			});
			expect(woken.stdout.trim()).toBe('5');

			await api.machines.delete({ machineId });
			alive.delete(machineId);
			await expect(api.machines.get({ machineId })).rejects.toMatchObject({
				status: 404,
			});
		} finally {
			testDb.cleanup();
		}
	});
});
