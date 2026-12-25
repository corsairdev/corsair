import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { formio, formioEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof formioEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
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
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { baseUrl: 'https://forms.example.org/', key: 'fixture' };
const plugin = formio({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).formio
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

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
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
	expect(url.origin + url.pathname).toBe(`https://forms.example.org${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({ 'x-token': 'fixture' }))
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

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(formioEndpointSchemas)
			.filter((id) => !(id in OWN_TEST))
			.sort(),
	);
	const tests = readFileSync(join(__dirname, 'client.test.ts'), 'utf8');
	for (const [id, name] of Object.entries(OWN_TEST)) {
		expect(tests).toContain(id);
		expect(tests).toContain(name);
	}
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = formioEndpointSchemas[example.id][io];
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
				...['..', '.', 'a/b', 'a\\b', '', 'a\nb', '[set]'],
				...(NAMES[c.id]?.includes(name)
					? []
					: ['%2e%2e', 'a%2Fb', 'a%252Fb', 'a?b', 'a#b', 'a;b', 'a b']),
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('takes a change for done only when the reply shows it', async () => {
	const changes = wire.filter((c) => c.risk !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		for (const body of [
			...['false', '0', '"Failed"', 'Failed', '<html>Sign in</html>'],
			'{"status":"rejected"}',
			...((routes[c.id] as Route).empty || (routes[c.id] as Route).done
				? []
				: ['{}', '[]', 'null', '']),
		]) {
			mock.mockResolvedValueOnce(new Response(body));
			const said = await call(c.id, c.args).then(
				(reply) => `taken for done: ${JSON.stringify(reply)}`,
				(e: Error) => e.message,
			);
			expect([c.id, body, said]).toEqual([
				c.id,
				body,
				expect.stringContaining('Check the outcome before retrying.'),
			]);
		}
	}
});

it('has a reply schema for every change that a refusal does not fit', () => {
	const ids = (Object.keys(formioEndpointSchemas) as Id[]).filter(
		(id) => endpointMeta[id].riskLevel !== 'read',
	);
	expect(ids.length).toBeGreaterThan(0);
	for (const id of ids) {
		const route: Route = routes[id];
		// The transport compares a plain text with what the server says when it is done.
		if (route.reply === 'text') {
			expect([id, route.done?.length]).toEqual([id, expect.any(Number)]);
			continue;
		}
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = formioEndpointSchemas[id].output;
		for (const reply of [
			...[false, 0, 'Failed', { status: 'rejected' }],
			...(route.empty ? [] : [{}, null, []]),
		])
			expect([id, reply, schema.safeParse(reply).success]).toEqual([
				id,
				reply,
				false,
			]);
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'key was not accepted'],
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

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire.filter((v) => !(routes[v.id] as Route).own)) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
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
	'forms.get': ['formId'],
	'forms.update': ['formId'],
	'forms.configure': ['formId'],
	'forms.delete': ['formId'],
	'forms.getFields': ['formId'],
	'forms.getDraft': ['formId'],
	'forms.saveDraft': ['formId'],
	'forms.listVersions': ['formId'],
	'forms.getVersion': ['formId', 'version'],
	'submissions.list': ['formId'],
	'submissions.check': ['formId'],
	'submissions.create': ['formId'],
	'submissions.submit': ['formId'],
	'submissions.deleteAll': ['formId'],
	'submissions.get': ['formId', 'submissionId'],
	'submissions.replace': ['formId', 'submissionId'],
	'submissions.update': ['formId', 'submissionId'],
	'submissions.delete': ['formId', 'submissionId'],
	'submissions.export': ['formId'],
	'submissions.createMany': ['formId'],
	'submissions.replaceMany': ['formId'],
	'submissions.listVersions': ['formId', 'submissionId'],
	'actions.listTypes': ['formId'],
	'actions.getType': ['formId', 'name'],
	'actions.list': ['formId'],
	'actions.create': ['formId'],
	'actions.update': ['formId', 'actionId'],
	'actions.delete': ['formId', 'actionId'],
	'roles.get': ['roleId'],
	'roles.update': ['roleId'],
	'roles.delete': ['roleId'],
};
// Names in a path, which can have a space or a sign in them.
const NAMES: Partial<Record<Id, readonly string[]>> = {};
// These send more than one request, or change what they send. The test of each in client.test.ts:
const OWN_TEST: Partial<Record<Id, string>> = {
	'forms.list': '%s asks for the right address and gives the reply back',
	'forms.get': '%s asks for the right address and gives the reply back',
	'forms.getFields': '%s asks for the right address and gives the reply back',
	'forms.delete': 'takes only the OK of the server for a deletion or an import',
	'forms.getDraft': '%s explains a refusal',
	'forms.listVersions':
		'%s asks for the right address and gives the reply back',
	'forms.getVersion': '%s asks for the right address and gives the reply back',
	'submissions.list': 'lists entries with filters and paging',
	'submissions.get': '%s asks for the right address and gives the reply back',
	'submissions.export': 'exports a file',
	'submissions.check': 'checks values without saving them',
	'submissions.create': 'adds an entry after reading the form and its actions',
	'submissions.createMany':
		'sends many entries as a list and gives back what failed',
	'submissions.submit': 'sends an entry with all its actions',
	'submissions.update': 'changes only the values that are given',
	'submissions.replace': 'sends an entry with all its actions',
	'submissions.replaceMany':
		'does not call a bulk change done when the server lost count',
	'submissions.delete': 'deletes',
	'submissions.deleteAll': 'deletes',
	'submissions.listVersions':
		'%s asks for the right address and gives the reply back',
	'actions.listTypes': '%s asks for the right address and gives the reply back',
	'actions.getType': '%s asks for the right address and gives the reply back',
	'actions.list': 'keeps the password and the address of a webhook to itself',
	'actions.create': 'keeps the password and the address of a webhook to itself',
	'actions.update': 'keeps the password and the address of a webhook to itself',
	'actions.delete':
		'takes only the OK of the server for a deletion or an import',
	'roles.list': '%s asks for the right address and gives the reply back',
	'roles.delete': 'takes only the OK of the server for a deletion or an import',
	'access.get': '%s asks for the right address and gives the reply back',
	'project.export': 'keeps the password and the address of a webhook to itself',
	'project.import':
		'imports no form that would lose its entries unless that is said',
	'tokens.create': 'creates a token for exact paths',
	'reports.run': 'runs a report that only reads',
};
