import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { windmill, windmillEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof windmillEndpointSchemas;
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
	baseUrl: 'https://windmill.example.org',
	workspace: 'shop',
	key: 'fixture',
};
const plugin = windmill({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).windmill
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
	expect(url.origin + url.pathname).toBe(
		`https://windmill.example.org${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture',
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
		Object.keys(windmillEndpointSchemas).sort(),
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
		const schema: z.ZodType = windmillEndpointSchemas[example.id][io];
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
			get_workspace: async () => 'shop',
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
	'auditLog.get': ['id'],
	'trash.get': ['id'],
	'trash.restore': ['id'],
	'trash.delete': ['id'],
	'users.get': ['username'],
	'users.update': ['username'],
	'users.remove': ['username'],
	'users.previewRemoval': ['username'],
	'tokens.delete': ['token_prefix'],
	'variables.delete': ['path'],
	'variables.update': ['path'],
	'variables.get': ['path'],
	'variables.getSecret': ['path'],
	'variables.exists': ['path'],
	'resources.delete': ['path'],
	'resources.update': ['path'],
	'resources.listVersions': ['path'],
	'resources.restoreVersion': ['id'],
	'resources.get': ['path'],
	'resources.getWithSecrets': ['path'],
	'resources.exists': ['path'],
	'resources.deleteType': ['name'],
	'resources.updateType': ['name'],
	'resources.getType': ['name'],
	'scripts.archive': ['path'],
	'scripts.archiveVersion': ['hash'],
	'scripts.delete': ['path'],
	'scripts.get': ['path'],
	'scripts.countTriggers': ['path'],
	'scripts.listVersions': ['path'],
	'scripts.setVersionNote': ['hash', 'path'],
	'scripts.exists': ['path'],
	'scripts.getVersion': ['hash'],
	'scripts.getDeploymentStatus': ['hash'],
	'jobs.runScript': ['path'],
	'flows.listVersions': ['path'],
	'flows.getVersion': ['version'],
	'flows.setVersionNote': ['version'],
	'flows.get': ['path'],
	'flows.getDeploymentStatus': ['path'],
	'flows.countTriggers': ['path'],
	'flows.exists': ['path'],
	'flows.update': ['path'],
	'flows.setArchived': ['path'],
	'flows.delete': ['path'],
	'apps.exists': ['path'],
	'apps.get': ['path'],
	'apps.listVersions': ['path'],
	'apps.delete': ['path'],
	'jobs.runFlow': ['path'],
	'jobs.runScriptVersion': ['hash'],
	'jobs.startNow': ['id'],
	'jobs.get': ['id'],
	'jobs.getLogs': ['id'],
	'jobs.getFlowLogs': ['id'],
	'jobs.getFlowResults': ['id'],
	'jobs.getArguments': ['id'],
	'jobs.getResult': ['id'],
	'jobs.waitForResult': ['id'],
	'jobs.deleteContent': ['id'],
	'jobs.cancel': ['id'],
	'jobs.forceCancel': ['id'],
	'approvals.answer': ['id'],
	'approvals.get': ['id'],
	'schedules.update': ['path'],
	'schedules.setEnabled': ['path'],
	'schedules.delete': ['path'],
	'schedules.get': ['path'],
	'schedules.exists': ['path'],
	'httpRoutes.update': ['path'],
	'httpRoutes.delete': ['path'],
	'httpRoutes.get': ['path'],
	'httpRoutes.exists': ['path'],
	'httpRoutes.setMode': ['path'],
	'groups.update': ['name'],
	'groups.delete': ['name'],
	'groups.get': ['name'],
	'groups.addUser': ['name'],
	'groups.removeUser': ['name'],
	'folders.update': ['name'],
	'folders.delete': ['name'],
	'folders.get': ['name'],
	'folders.getUsage': ['name'],
	'folders.addOwner': ['name'],
	'folders.removeOwner': ['name'],
	'sharing.get': ['kind', 'path'],
	'sharing.add': ['kind', 'path'],
	'sharing.remove': ['kind', 'path'],
	'inputs.getArguments': ['id'],
	'inputs.delete': ['id'],
};
// These show a value of the customer, which can be anything.
const ANY_VALUE: readonly string[] = [
	'variables.getSecret',
	'resources.getWithSecrets',
];
