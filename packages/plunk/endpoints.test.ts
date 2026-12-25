import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { plunk, plunkEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof plunkEndpointSchemas;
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
const options = { baseUrl: 'https://api.mail.example.org/', key: 'fixture' };
const plugin = plunk({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).plunk.api as unknown as Record<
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
	expect(url.origin + url.pathname).toBe(
		`https://api.mail.example.org${c.path}`,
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

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(plunkEndpointSchemas)
			.filter((id) => !(id in OWN_TEST))
			.sort(),
	);
	const tests = readFileSync(join(__dirname, 'client.test.ts'), 'utf8');
	for (const name of Object.values(OWN_TEST)) expect(tests).toContain(name);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = plunkEndpointSchemas[example.id][io];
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

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'null']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeNull();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['0', 'a shape this operation does not know'],
			['false', 'a shape this operation does not know'],
			['"private"', 'a shape this operation does not know'],
			['["private"]', 'a shape this operation does not know'],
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
	const ids = (Object.keys(plunkEndpointSchemas) as Id[]).filter(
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
		const schema: z.ZodType = plunkEndpointSchemas[id].output;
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
	'contacts.get': ['id'],
	'contacts.update': ['id'],
	'contacts.setSubscribed': ['id'],
	'contacts.delete': ['id'],
	'contacts.getFieldValues': ['field'],
	'contacts.getFieldUsage': ['field'],
	'contacts.deleteField': ['field'],
	'contacts.getImport': ['jobId'],
	'contacts.getBulkJob': ['jobId'],
	'templates.get': ['id'],
	'templates.update': ['id'],
	'templates.updateUsed': ['id'],
	'templates.delete': ['id'],
	'templates.getUsage': ['id'],
	'templates.duplicate': ['id'],
	'segments.get': ['id'],
	'segments.update': ['id'],
	'segments.configure': ['id'],
	'segments.delete': ['id'],
	'segments.listContacts': ['id'],
	'segments.addContacts': ['id'],
	'segments.removeContacts': ['id'],
	'segments.refresh': ['id'],
	'segments.compute': ['id'],
	'campaigns.get': ['id'],
	'campaigns.update': ['id'],
	'campaigns.delete': ['id'],
	'campaigns.getStats': ['id'],
	'campaigns.listRecipients': ['id'],
	'campaigns.duplicate': ['id'],
	'campaigns.archive': ['id'],
	'campaigns.unarchive': ['id'],
	'campaigns.send': ['id'],
	'campaigns.cancel': ['id'],
	'campaigns.sendTest': ['id'],
	'emails.get': ['id'],
	'emails.reschedule': ['id'],
	'emails.cancel': ['id'],
	'workflows.get': ['id'],
	'workflows.update': ['id'],
	'workflows.configure': ['id'],
	'workflows.delete': ['id'],
	'workflows.duplicate': ['id'],
	'workflows.addStep': ['id'],
	'workflows.insertStep': ['id', 'transitionId'],
	'workflows.updateStep': ['id', 'stepId'],
	'workflows.deleteStep': ['id', 'stepId'],
	'workflows.connectSteps': ['id'],
	'workflows.disconnectSteps': ['id', 'transitionId'],
	'workflows.listExecutions': ['id'],
	'workflows.start': ['id'],
	'workflows.getExecution': ['id', 'executionId'],
	'workflows.cancelExecution': ['id', 'executionId'],
	'workflows.cancelAllExecutions': ['id'],
	'events.listByContact': ['contactId'],
	'events.getUsage': ['eventName'],
	'events.delete': ['eventName'],
	'emails.getBody': ['id'],
	'domains.verify': ['id'],
	'domains.delete': ['id'],
};
// Names in a path, which can have a space or a sign in them.
const NAMES: Partial<Record<Id, readonly string[]>> = {
	'contacts.getFieldValues': ['field'],
	'contacts.getFieldUsage': ['field'],
	'contacts.deleteField': ['field'],
	'events.getUsage': ['eventName'],
	'events.delete': ['eventName'],
};
const LISTS: readonly Id[] = [
	'contacts.list',
	'contacts.lookup',
	'contacts.getFieldValues',
	'templates.list',
	'segments.listContacts',
	'campaigns.list',
	'workflows.list',
	'workflows.listFields',
	'workflows.listExecutions',
	'events.list',
	'events.listByContact',
	'events.listNames',
	'activity.list',
	'activity.listUpcoming',
	'analytics.getTimeseries',
];
// These send more than one request, or change what they send. The test of each in client.test.ts:
const OWN_TEST: Partial<Record<Id, string>> = {
	'contacts.create': 'adds a contact that is not there yet',
	'contacts.subscribeMany': 'names contacts by id or by filter',
	'contacts.unsubscribeMany': 'names contacts by id or by filter',
	'contacts.deleteMany': 'names contacts by id or by filter',
	'templates.update': 'changes a template nobody uses',
	'templates.deleteMany': 'deletes many %s with the flag the server asks for',
	'campaigns.update': 'changes a draft',
	'campaigns.deleteMany': 'deletes many %s with the flag the server asks for',
	'emails.send': 'sends an email with files and its own key',
	'emails.reschedule': 'moves an email',
	'workflows.deleteMany': 'deletes many %s with the flag the server asks for',
	'workflows.addStep':
		'adds a step to a workflow that is off, and hides what its webhook knows',
	'workflows.insertStep': 'changes the steps of a workflow that is off',
	'workflows.updateStep': 'changes the steps of a workflow that is off',
	'workflows.connectSteps': 'changes the steps of a workflow that is off',
	'workflows.cancelExecution': 'stops a run that is %s',
	'domains.add': 'adds a domain to the project of the key',
	'project.getSetup': '%s asks for the project of the key',
	'project.getHealth': 'finds the project by a contact, or else by a domain',
	'project.getDeliverability': '%s asks for the project of the key',
	'project.unsubscribeBouncing':
		'unsubscribes those whose emails bounce, in the project of the key',
};
