import { randomBytes } from 'node:crypto';
import { callApi } from '../client';
import { agent37EndpointsNested } from '../endpoints';
import type {
	Agent37EndpointInputs,
	Agent37EndpointOutputs,
} from '../endpoints/types';
import type { Agent37Context } from '../index';

type Key = keyof Agent37EndpointInputs;
type Call = <K extends Key>(
	op: K,
	input: Agent37EndpointInputs[K],
	note?: string,
) => Promise<Agent37EndpointOutputs[K]>;
type Failed = { status?: number; body?: { id?: string }; message?: string };

const SMALLEST = { cpu: 2, memory: 4, disk: 2 };
const NOTE = '/home/node/live/note.txt';

function check(ok: boolean, what: string): asserts ok {
	if (!ok) throw new Error(`check failed: ${what}`);
}

/**
 * Runs every operation against the real API and prints one line per call. It
 * deletes what it made, also after a failure, and checks that each is gone.
 */
export async function runLive(
	key: string,
	print: (line: string) => void,
): Promise<void> {
	const run = `live-${Date.now().toString(36)}`;
	const metadata = { purpose: 'corsair-live-test', run };
	const template = `corsair-${run}`;
	const alive = new Set<string>();
	let templateSent = false;

	const line = (ok: boolean, op: string, started: number, note = '') =>
		print(
			`${ok ? 'ok  ' : 'FAIL'} ${op.padEnd(18)} ${String(Date.now() - started).padStart(7)} ms  ${note}`.trimEnd(),
		);
	// unknown: operations are called by name here, each with its own input and
	// answer. The endpoint's own schemas check both.
	const invoke = (op: Key, input: unknown, withKey = key) => {
		const [group, name] = op.split('.') as [string, string];
		const tree = agent37EndpointsNested as unknown as Record<
			string,
			Record<string, (ctx: unknown, input: unknown) => Promise<unknown>>
		>;
		const endpoint = tree[group]?.[name];
		if (!endpoint) throw new Error(`no operation ${op}`);
		return endpoint({ key: withKey } as Agent37Context, input);
	};
	const call: Call = async (op, input, note) => {
		const started = Date.now();
		const makes = op === 'sandboxes.create' || op === 'sandboxes.fork';
		try {
			const output = await invoke(op, input);
			if (makes) alive.add((output as { id: string }).id);
			line(true, op, started, note);
			return output as never;
		} catch (error) {
			const { body, message } = error as Failed;
			if (makes && body?.id) alive.add(body.id);
			line(false, op, started, message);
			throw error;
		}
	};
	const refused = async (
		op: Key,
		// unknown: an input the API is meant to refuse, so it can be of any shape.
		input: unknown,
		status: number,
		withKey?: string,
	) => {
		const started = Date.now();
		const error = await invoke(op, input, withKey).then(
			() => ({ message: 'no error' }) as Failed,
			(e: Failed) => e,
		);
		const ok = error.status === status;
		line(ok, op, started, `expected ${status}: ${error.message}`);
		check(ok, `${op} answers ${status}`);
	};
	const until = async (what: string, test: () => Promise<boolean>) => {
		const started = Date.now();
		while (Date.now() - started < 60_000) {
			if (await test().catch(() => false))
				return line(true, 'check', started, what);
			await new Promise((done) => setTimeout(done, 1_000));
		}
		line(false, 'check', started, what);
		throw new Error(`check failed: ${what}`);
	};
	const remove = async (id: string) => {
		await call('sandboxes.delete', { id });
		await refused('sandboxes.get', { id }, 404);
		alive.delete(id);
	};
	const noteIn = async (id: string, where: string) => {
		const file = await call(
			'files.read',
			{ id, path: NOTE },
			`file in ${where}`,
		);
		check(file.content === run, `the file is in ${where}`);
	};

	const steps = async () => {
		await refused('sandboxes.list', {}, 401, 'sk_live_wrong');
		const { id } = await call(
			'sandboxes.create',
			{ name: run, resources: SMALLEST, metadata },
			'create + wait until it runs',
		);
		const got = await call('sandboxes.get', { id });
		check(got.status === 'running', 'the sandbox runs');
		const all = await call('sandboxes.list', { limit: 1000 });
		check(
			all.sandboxes.some((s) => s.id === id),
			'the list has the sandbox',
		);

		const ran = await call(
			'sandboxes.exec',
			{ id, command: 'echo out; echo err >&2; exit 3' },
			'exit code 3, stdout and stderr',
		);
		check(
			ran.exit_code === 3 && ran.stdout === 'out\n' && ran.stderr === 'err\n',
			'exit code, stdout and stderr',
		);
		const long = await call(
			'sandboxes.exec',
			{ id, command: 'head -c 700000 /dev/zero | tr "\\0" x' },
			'700 KB of output is cut',
		);
		check(long.truncated, 'long output is marked as cut');

		await call('files.write', { id, path: NOTE, content: run });
		await noteIn(id, 'the sandbox');
		const content = randomBytes(380_000).toString('base64');
		const big = {
			id,
			path: '/home/node/live/big',
			encoding: 'base64' as const,
		};
		await call(
			'files.write',
			{ ...big, content },
			'largest file, 380,000 bytes',
		);
		const back = await call('files.read', big, 'largest file');
		check(back.content === content, 'the largest file comes back unchanged');
		await refused('files.read', { id, path: '/home/node/live/none' }, 404);

		await call(
			'sandboxes.exec',
			{
				id,
				command:
					'cd /home/node/live && python3 -m http.server 3000 >/dev/null 2>&1',
				background: true,
			},
			'web server in background',
		);
		const { url } = await call('ports.publish', { id, port: 3000 });
		const answers = async () => {
			// The signal covers the body too, so a stalled answer can't hold up the
			// cleanup.
			const signal = AbortSignal.timeout(10_000);
			const response = await fetch(`${url}/note.txt`, { signal });
			return (await response.text()) === run;
		};
		await until('the public URL answers without a key', answers);

		await call('sandboxes.sleep', { id });
		await until(
			'it sleeps',
			async () => (await call('sandboxes.get', { id })).status === 'sleeping',
		);
		await call('sandboxes.start', { id }, 'wake + wait');
		await until('the web server still runs after the sleep', answers);

		await call('sandboxes.stop', { id });
		await refused('sandboxes.exec', { id, command: 'true' }, 400);
		await call('sandboxes.start', { id }, 'start + wait');
		await noteIn(id, 'the sandbox after a stop');
		await call('sandboxes.restart', { id });
		await until(
			'it runs after the restart',
			async () => (await call('sandboxes.get', { id })).status === 'running',
		);

		const fork = await call(
			'sandboxes.fork',
			{ id, name: `${run}-fork`, metadata },
			'fork + wait until it runs',
		);
		await noteIn(fork.id, 'the fork');
		await remove(fork.id);

		templateSent = true;
		await call(
			'templates.create',
			{ id, name: template },
			'save + wait until it is ready',
		);
		const second = await call(
			'sandboxes.create',
			{ name: `${run}-second`, template, resources: SMALLEST, metadata },
			'from the template',
		);
		await noteIn(second.id, 'the sandbox from the template');
	};

	// unknown: anything can be thrown, and what the work returns is not used.
	const problems: unknown[] = [];
	const attempt = async (work: () => Promise<unknown>) => {
		try {
			await work();
		} catch (error) {
			problems.push(error);
		}
	};
	await attempt(steps);
	// A create that got no answer has no id here, so look for this run's tag.
	await attempt(async () => {
		const { sandboxes } = await call(
			'sandboxes.list',
			{ limit: 1000 },
			'cleanup',
		);
		for (const s of sandboxes) if (s.metadata?.run === run) alive.add(s.id);
	});
	for (const id of [...alive]) await attempt(() => remove(id));
	if (templateSent) {
		// The plugin has no operation that deletes a template.
		await attempt(async () => {
			const path = `/v1/templates/${template}`;
			const started = Date.now();
			await callApi(key, { method: 'DELETE', path });
			const left = await callApi(key, { method: 'GET', path }).then(
				() => 200,
				(e: Failed) => e.status,
			);
			line(left === 404, 'DELETE template', started, `then GET: ${left}`);
			check(left === 404, 'the template is gone');
		});
	}
	if (alive.size > 0) print(`STILL THERE: ${[...alive].join(', ')}`);
	print(problems.length ? `${problems.length} problem(s)` : 'all steps passed');
	if (problems.length) throw problems[0];
}
