import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { kestra, kestraEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof kestraEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	/** The whole address, as the server gets it. */
	url: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
/** An operation that looks at the server first. The last look answers the change itself. */
type Followed = Pick<
	Case,
	'id' | 'args' | 'method' | 'url' | 'body' | 'risk'
> & {
	// Replies differ per operation.
	looks: { status?: number; json?: unknown; text?: string }[];
	/** The place of the look that answers the request named here. */
	at: number;
};
// wire.json is made from the API reference, not from the plugin's routes.
const requests: (Case | Followed)[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const wire = requests.filter((c): c is Case => !('looks' in c));
const followed = requests.filter((c): c is Followed => 'looks' in c);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = {
	baseUrl: 'https://kestra.example.org',
	username: 'kim@example.org',
	key: 'fixture',
};
const plugin = kestra({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).kestra
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

function answer(c: Followed) {
	for (const { status = 200, json, text } of c.looks)
		mock.mockResolvedValueOnce(
			json === undefined
				? new Response(text ?? null, { status })
				: Response.json(json, { status }),
		);
}

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') {
		try {
			return JSON.parse(body);
		} catch {
			// Some bodies are plain text.
			return body;
		}
	}
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(`https://kestra.example.org${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Basic a2ltQGV4YW1wbGUub3JnOmZpeHR1cmU=',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

if (followed.length)
	it.each(followed)('$id looks first, then sends $method $url', async (c) => {
		answer(c);
		await expect(call(c.id, c.args)).resolves.toBeDefined();
		expect(mock).toHaveBeenCalledTimes(c.looks.length);
		const [address, init] = mock.mock.calls[c.at]!;
		expect(String(address)).toBe(c.url);
		expect(init?.method).toBe(c.method);
		if (c.body !== undefined) expect(await sent(init)).toEqual(c.body);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	});

it('covers every operation', () => {
	expect(requests.map((c) => c.id).sort()).toEqual(
		Object.keys(kestraEndpointSchemas).sort(),
	);
});

it('never takes an odd answer to a change for a done one', async () => {
	const changes = requests.filter(
		(c) =>
			c.risk !== 'read' &&
			!ANY_VALUE.includes(c.id) &&
			!('looks' in c && c.at < c.looks.length - 1),
	);
	const taken: string[] = [];
	for (const c of changes)
		for (const odd of [
			false,
			0,
			'Failed',
			{ status: 'rejected' },
			{ message: 'Not saved' },
		]) {
			mock.mockReset().mockRejectedValue(new Error('offline'));
			if ('looks' in c)
				answer({ ...c, looks: [...c.looks.slice(0, -1), { json: odd }] });
			else mock.mockResolvedValueOnce(Response.json(odd));
			await call(c.id, c.args).then(
				() => taken.push(`${c.id} ${JSON.stringify(odd)}`),
				(e) => expect(String(e)).not.toContain('offline'),
			);
		}
	expect(changes.length).toBeGreaterThan(0);
	expect(taken).toEqual([]);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = kestraEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'%2e%2e',
				'a%2Fb',
				'a?b',
				'a#b',
				' a',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = requests.filter((c) =>
		(LISTS as readonly string[]).includes(c.id),
	);
	expect(lists.map((c) => c.id).sort()).toEqual([...LISTS].sort());
	for (const c of lists) {
		mock.mockReset().mockRejectedValue(new Error('offline'));
		if ('looks' in c) answer({ ...c, looks: c.looks.slice(0, c.at) });
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow(/shape|could not be read/);
	}
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'credentials'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('warns about an unclear write and hides the cause', async () => {
	const writes = requests.filter((c) => c.risk !== 'read');
	expect(writes.length).toBeGreaterThan(0);
	for (const c of writes) {
		mock.mockReset().mockRejectedValue(new Error('offline'));
		if ('looks' in c) answer({ ...c, looks: c.looks.slice(0, c.at) });
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error(`no failure ${c.id}`),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_base_url: async () => 'https://a.example',
			get_tenant: async () => 'shop',
			get_username: async () => 'shop',
			get_api_key: async () => 'stored',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'plugins.get': ['type'],
	'concurrencyLimits.get': ['namespace', 'flow_id'],
	'executions.getAverageDuration': ['namespace', 'flow_id'],
	'executions.get': ['execution_id'],
	'executions.delete': ['execution_id'],
	'executions.cancelApproval': ['execution_id'],
	'executions.changeStatus': ['execution_id'],
	'executions.forceRun': ['execution_id'],
	'executions.interruptTask': ['execution_id'],
	'executions.kill': ['execution_id'],
	'executions.updateLabels': ['execution_id'],
	'executions.pause': ['execution_id'],
	'executions.replay': ['execution_id'],
	'executions.reschedule': ['execution_id'],
	'executions.restart': ['execution_id'],
	'executions.resume': ['execution_id'],
	'executions.review': ['execution_id'],
	'executions.changeTaskStatus': ['execution_id'],
	'executions.unqueue': ['execution_id'],
	'outputs.downloadFile': ['execution_id'],
	'outputs.previewFile': ['execution_id'],
	'executions.start': ['namespace', 'flow_id'],
	'executions.checkInputs': ['namespace', 'flow_id'],
	'flows.get': ['namespace', 'flow_id'],
	'flows.update': ['namespace', 'flow_id'],
	'flows.restoreRevision': ['namespace', 'flow_id'],
	'flows.delete': ['namespace', 'flow_id'],
	'flows.listDependencies': ['namespace', 'flow_id'],
	'flows.listRevisions': ['namespace', 'flow_id'],
	'flows.deleteRevisions': ['namespace', 'flow_id'],
	'logs.listForExecution': ['execution_id'],
	'logs.deleteForExecution': ['execution_id'],
	'logs.deleteForFlow': ['namespace', 'flow_id'],
	'metrics.aggregate': ['namespace', 'flow_id', 'metric'],
	'metrics.listNames': ['namespace', 'flow_id'],
	'metrics.listForExecution': ['execution_id'],
	'flows.listNamespaceDependencies': ['namespace'],
	'files.read': ['namespace'],
	'files.write': ['namespace'],
	'files.move': ['namespace'],
	'files.delete': ['namespace'],
	'files.deleteFolder': ['namespace'],
	'files.listFolder': ['namespace'],
	'files.createFolder': ['namespace'],
	'files.listRevisions': ['namespace'],
	'files.search': ['namespace'],
	'files.getInfo': ['namespace'],
	'secrets.listInherited': ['namespace'],
	'keyValues.listInherited': ['namespace'],
	'keyValues.get': ['namespace', 'key'],
	'keyValues.set': ['namespace', 'key'],
	'keyValues.delete': ['namespace', 'key'],
	'outputs.get': ['execution_id'],
	'outputs.listTasks': ['execution_id'],
	'outputs.getTask': ['execution_id', 'task_run_id'],
	'triggers.listForFlow': ['namespace', 'flow_id'],
	'triggers.restart': ['namespace', 'flow_id', 'trigger_id'],
	'triggers.unlock': ['namespace', 'flow_id', 'trigger_id'],
};
const LISTS: readonly Id[] = ['flows.searchSource'];
// These show a value of the customer, which can be anything.
const ANY_VALUE: readonly string[] = [];
