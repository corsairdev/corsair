import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { smallestai, smallestaiEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof smallestaiEndpointSchemas;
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
	/** The type of the reply, where the plugin checks it. */
	type?: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
	/** Answers to what the plugin reads before it sends this. */
	// Reply bodies differ per operation.
	first?: { status: number; body: unknown }[];
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'fixture' };
const plugin = smallestai({ ...options, permissions: { mode: 'open' } });
const { api } = createCorsair({ plugins: [plugin] }).smallestai;
// The cases come from a file: arguments and replies differ per operation, and its name is looked up as text.
const call = async (id: string, args: unknown): Promise<unknown> => {
	const [group = '', verb = ''] = id.split('.');
	const operation: unknown = Object(Object(api)[group])[verb];
	if (typeof operation !== 'function') throw new Error(`No operation ${id}`);
	return operation(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

/** Queues the answers to what an operation reads first. */
const before = (c: Case) => {
	for (const { status, body } of c.first ?? [])
		mock.mockResolvedValueOnce(Response.json(body, { status }));
};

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
	before(c);
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.type ?? c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes((c.first?.length ?? 0) + 1);
	const [address, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(`https://api.smallest.ai${c.path}`);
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
		{ json: 'application/json', raw: 'application/octet-stream' }[c.encode] ??
			null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({
			byteLength: 5,
			contentType: c.type ?? c.accept,
		});
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(smallestaiEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = smallestaiEndpointSchemas[example.id][io];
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
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes no other answer to a change for done', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && !LOOSE.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	const wrong: string[] = [];
	for (const c of changes)
		for (const body of [
			false,
			0,
			'Failed',
			{ status: 'rejected' },
			{ message: 'Not saved' },
			{ detail: 'nope' },
			{ result: 'failed' },
		]) {
			before(c);
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('taken for done'),
				(e) => e,
			);
			if (
				!error.message.includes('Check the outcome before retrying.') ||
				/Not saved|nope/.test(error.message)
			)
				wrong.push(`${c.id} ${JSON.stringify(body)}: ${error.message}`);
			mock.mockReset().mockRejectedValue(new Error('offline'));
		}
	expect(wrong).toEqual([]);
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read' && !v.first) ?? wire[0]!;
	for (const [status, words] of [
		[401, 'API key'],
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
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			before(c);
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
		before(c);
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
		keys: { get_api_key: async () => 'stored' },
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
	'agents.duplicate': ['agentId'],
	'agents.get': ['agentId'],
	'agents.update': ['agentId'],
	'agents.archive': ['agentId'],
	'agents.restore': ['agentId'],
	'branches.list': ['agentId'],
	'branches.create': ['agentId'],
	'branches.get': ['agentId', 'branchId'],
	'branches.rename': ['agentId', 'branchId'],
	'branches.archive': ['agentId', 'branchId'],
	'branches.makeLive': ['agentId', 'branchId'],
	'drafts.get': ['agentId', 'branchId'],
	'drafts.save': ['agentId', 'branchId'],
	'drafts.discard': ['agentId', 'branchId'],
	'drafts.publish': ['agentId', 'branchId'],
	'drafts.cancelPublish': ['agentId', 'branchId'],
	'calls.startTest': ['agentId', 'branchId'],
	'branches.listRevisions': ['agentId', 'branchId'],
	'branches.getRevision': ['agentId', 'branchId', 'revisionId'],
	'branches.restoreRevision': ['agentId', 'branchId', 'revisionId'],
	'branches.compare': ['agentId'],
	'calls.get': ['callId'],
	'calls.getRecording': ['callId'],
	'campaigns.get': ['campaignId'],
	'campaigns.delete': ['campaignId'],
	'campaigns.start': ['campaignId'],
	'campaigns.pause': ['campaignId'],
	'campaigns.exportPeople': ['campaignId'],
	'campaigns.exportCalls': ['campaignId'],
	'audiences.get': ['audienceId'],
	'audiences.delete': ['audienceId'],
	'audiences.listMembers': ['audienceId'],
	'audiences.addMembers': ['audienceId'],
	'audiences.deleteMembers': ['audienceId'],
	'audiences.searchMembers': ['audienceId'],
	'numbers.listOfAgent': ['agentId'],
	'numbers.attach': ['agentId'],
	'numbers.detach': ['agentId', 'sourceId'],
	'numbers.setTransfer': ['agentId'],
	'knowledge.get': ['knowledgeBaseId'],
	'knowledge.update': ['knowledgeBaseId'],
	'knowledge.delete': ['knowledgeBaseId'],
	'knowledge.listFiles': ['knowledgeBaseId'],
	'knowledge.deleteFile': ['knowledgeBaseId', 'itemId'],
	'knowledge.uploadFile': ['knowledgeBaseId'],
	'knowledge.addPages': ['knowledgeBaseId'],
	'knowledge.listPages': ['knowledgeBaseId'],
	'knowledge.deletePage': ['knowledgeBaseId', 'pageId'],
	'tools.update': ['toolId'],
	'tools.delete': ['toolId'],
	'tools.duplicate': ['toolId'],
	'account.getInvoicePdf': ['invoiceId'],
	'calls.listRetries': ['callId'],
	'voices.list': ['model'],
};
const LISTS: readonly Id[] = [
	'agents.listTemplates',
	'audiences.list',
	'numbers.searchAvailable',
	'numbers.listInboundTrunks',
	'numbers.listOutboundTrunks',
	'knowledge.list',
	'knowledge.listFiles',
	'knowledge.listPages',
	'tools.list',
	'tools.listSecrets',
	'agents.listMetricTemplates',
	'voices.list',
	'voices.listClones',
	'account.getModelUsage',
];
// Their documented answer is text of any kind.
const LOOSE: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
