import { execFileSync } from 'node:child_process';

export type Sent = {
	method: string;
	url: string;
	headers: Headers;
	/** unknown: the tests compare the other fields as a whole. */
	body: ({ command?: string } & Record<string, unknown>) | undefined;
	raw: string;
};
// unknown: any JSON, also answers that the API should never give.
type Answer =
	| { status: number; body: unknown; headers?: Record<string, string> }
	| Error;
type Reply = Answer | ((sent: Sent) => Answer);

/** The example of the API reference, instances/object. */
export const INSTANCE = {
	id: 'ab12cd34ef',
	status: 'running',
	status_reason: null,
	template: 'agent37-base',
	template_revision: null,
	type: 'default',
	region: 'us',
	mount_path: '/home/node',
	resources: { cpu: 2, memory: 4, disk: 4 },
	url: 'https://ab12cd34ef.agent37.app',
	domain_urls: [],
	public_ports: [],
	name: null,
	metadata: null,
	auto_sleep: false,
	auto_wake: true,
	idle_timeout_seconds: 900,
	auto_delete_seconds: null,
	past_due: false,
	created: 1781222400,
};

export const TEMPLATE = {
	name: 'my-setup',
	scope: 'workspace',
	status: 'saving',
	revision: 1,
	mode: 'filesystem',
	description: null,
	created: 1764662400,
	updated: 1764662400,
};

/** unknown: see Answer. */
export function ok(body: unknown, status = 200): Answer {
	return { status, body };
}

/** An error of api.agent37.com. */
export function refused(status: number, code: string, message = code): Answer {
	return { status, body: { error: { code, message } } };
}

/** Runs the command in a local sh, as the exec host does in a sandbox. */
export function runLocally(sent: Sent): Answer {
	try {
		const stdout = execFileSync('sh', ['-c', sent.body?.command ?? ''], {
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'pipe'],
			maxBuffer: 2 ** 24,
		});
		return ok({ exit_code: 0, stdout, stderr: '', truncated: false });
	} catch (error) {
		const failed = error as { status?: number | null; stderr?: string };
		if (typeof failed.status !== 'number') throw error;
		return ok({
			exit_code: failed.status,
			stdout: '',
			stderr: failed.stderr ?? '',
			truncated: false,
		});
	}
}

/**
 * Stands in for fetch, so request() itself runs. Each route has a list of
 * answers; the last one repeats. A call without a route fails the test.
 */
export function fakeAgent37(routes: Record<string, Reply | Reply[]>) {
	const calls: Sent[] = [];
	const used: Record<string, number> = {};
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const raw = typeof init?.body === 'string' ? init.body : '';
		const sent: Sent = {
			method: init?.method ?? 'GET',
			url: String(url),
			headers: new Headers(init?.headers),
			body: raw ? JSON.parse(raw) : undefined,
			raw,
		};
		calls.push(sent);
		const route = `${sent.method} ${sent.url}`;
		const replies = routes[route];
		if (!replies) throw new Error(`no route in the fake: ${route}`);
		const list = Array.isArray(replies) ? replies : [replies];
		const at = Math.min(used[route] ?? 0, list.length - 1);
		used[route] = at + 1;
		const reply = list[at] as Reply;
		const answer = typeof reply === 'function' ? reply(sent) : reply;
		if (answer instanceof Error) throw answer;
		return new Response(JSON.stringify(answer.body), {
			status: answer.status,
			headers: { 'Content-Type': 'application/json', ...answer.headers },
		});
	});
	return calls;
}
