import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { arizephoenix, arizephoenixEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof arizephoenixEndpointSchemas;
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
const options = { baseUrl: 'https://phoenix.example.org', key: 'fixture' };
const plugin = arizephoenix({ ...options, permissions: { mode: 'open' } });
const { api } = createCorsair({ plugins: [plugin] }).arizephoenix;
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
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes((c.first?.length ?? 0) + 1);
	const [address, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(
		`https://phoenix.example.org${c.path}`,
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
		Object.keys(arizephoenixEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = arizephoenixEndpointSchemas[example.id][io];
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

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of [
			'',
			' \n',
			'{}',
			'[]',
			'true',
			'null',
			'{"success":true}',
			'{"status":"ok"}',
		]) {
			before(c);
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			before(c);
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
	'annotationConfigs.get': ['config'],
	'annotationConfigs.update': ['config'],
	'annotationConfigs.delete': ['config'],
	'annotationConfigs.listOfProject': ['project'],
	'annotationConfigs.addToProject': ['project', 'config'],
	'annotationConfigs.removeFromProject': ['project', 'config'],
	'annotations.listOfSpans': ['project'],
	'annotations.deleteOfSpans': ['project'],
	'annotations.listOfTraces': ['project'],
	'annotations.deleteOfTraces': ['project'],
	'annotations.listOfSessions': ['project'],
	'annotations.deleteOfSessions': ['project'],
	'datasetLabels.update': ['label_id'],
	'datasetLabels.delete': ['label_id'],
	'datasetLabels.listOfDataset': ['dataset_id'],
	'datasetLabels.addToDataset': ['dataset_id', 'label_id'],
	'datasetLabels.removeFromDataset': ['dataset_id', 'label_id'],
	'datasets.get': ['dataset_id'],
	'datasets.delete': ['dataset_id'],
	'datasets.listVersions': ['dataset_id'],
	'datasets.listExamples': ['dataset_id'],
	'datasets.deleteExamples': ['dataset_id'],
	'datasetSplits.list': ['dataset_id'],
	'datasetSplits.create': ['dataset_id'],
	'datasetSplits.update': ['dataset_id', 'split_id'],
	'datasetSplits.delete': ['dataset_id', 'split_id'],
	'datasets.exportCsv': ['dataset_id'],
	'datasets.exportJsonl': ['dataset_id'],
	'datasets.exportFineTuning': ['dataset_id'],
	'evaluators.get': ['evaluator_id'],
	'evaluators.updateLlm': ['evaluator_id'],
	'evaluators.delete': ['evaluator_id'],
	'evaluators.listVersions': ['evaluator_id'],
	'projectEvaluators.list': ['project'],
	'projectEvaluators.create': ['project'],
	'projectEvaluators.get': ['project_evaluator_id'],
	'projectEvaluators.update': ['project_evaluator_id'],
	'projectEvaluators.delete': ['project_evaluator_id'],
	'datasetEvaluators.list': ['dataset_id'],
	'datasetEvaluators.create': ['dataset_id'],
	'datasetEvaluators.get': ['dataset_evaluator_id'],
	'datasetEvaluators.update': ['dataset_evaluator_id'],
	'datasetEvaluators.delete': ['dataset_evaluator_id'],
	'experiments.list': ['dataset_id'],
	'experiments.create': ['dataset_id'],
	'experiments.get': ['experiment_id'],
	'experiments.update': ['experiment_id'],
	'experiments.delete': ['experiment_id'],
	'experimentRuns.listMissing': ['experiment_id'],
	'experiments.getResults': ['experiment_id'],
	'experiments.exportCsv': ['experiment_id'],
	'experiments.listTags': ['experiment_id'],
	'experiments.setTag': ['experiment_id'],
	'experiments.removeTag': ['experiment_id', 'tag'],
	'experimentRuns.list': ['experiment_id'],
	'experimentRuns.create': ['experiment_id'],
	'experimentRuns.listUnjudged': ['experiment_id'],
	'traces.list': ['project'],
	'traces.deleteRange': ['project'],
	'traces.delete': ['trace_id'],
	'spans.list': ['project'],
	'spans.get': ['span_id'],
	'spans.delete': ['span_id'],
	'prompts.listVersions': ['prompt'],
	'prompts.createVersion': ['prompt'],
	'prompts.getVersion': ['version_id'],
	'prompts.getByTag': ['prompt', 'tag'],
	'prompts.getLatest': ['prompt'],
	'prompts.listTags': ['version_id'],
	'prompts.setTag': ['version_id'],
	'prompts.removeTag': ['version_id', 'tag'],
	'prompts.clone': ['prompt'],
	'prompts.update': ['prompt'],
	'prompts.delete': ['prompt'],
	'projects.get': ['project'],
	'projects.update': ['project'],
	'projects.delete': ['project'],
	'sessions.get': ['session_id'],
	'sessions.delete': ['session_id'],
	'sessions.list': ['project'],
	'users.delete': ['user_id'],
};
const LISTS: readonly Id[] = ['modelProviders.listCustom'];
// Their documented answer is text of any kind.
const LOOSE: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
