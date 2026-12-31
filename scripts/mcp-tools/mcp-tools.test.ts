import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { compareTools } from './compare.ts';
import { emitTools } from './emit.ts';
import { fetchTools } from './fetch.ts';
import { jsonSchemaToZod } from './json-schema-to-zod.ts';
import type { Decisions, SavedList, SavedTool } from './plan.ts';
import { operationName, planTools } from './plan.ts';

const root = resolve(import.meta.dirname, '../..');
const zod = (schema: object, side: 'input' | 'output' = 'input') =>
	jsonSchemaToZod(schema as never, { name: 'Demo', side });
const tool = (
	name: string,
	marks: SavedTool['annotations'] = {
		readOnlyHint: false,
		destructiveHint: false,
	},
	more: Partial<SavedTool> = {},
): SavedTool => ({
	name,
	inputSchema: { type: 'object', properties: {} },
	annotations: marks,
	...more,
});
const list = (...tools: SavedTool[]): SavedList => ({
	plugin: 'demo',
	appName: 'Demo',
	url: 'https://mcp.demo.test/mcp',
	fetched: '2026-12-25',
	tools,
});
const READ = { readOnlyHint: true, destructiveHint: false };

test('objects: closed, open, with typed extras, and plain maps', () => {
	assert.equal(
		zod({
			type: 'object',
			properties: { a: { type: 'string' }, b: { type: 'integer', minimum: 1 } },
			required: ['a'],
			additionalProperties: false,
		}).code,
		'z.strictObject({"a": z.string(), "b": z.number().int().min(1).optional()})',
	);
	assert.equal(
		zod({
			type: 'object',
			properties: { a: { type: 'boolean' } },
			additionalProperties: true,
		}).code,
		'z.looseObject({"a": z.boolean().optional()})',
	);
	// Says nothing about other fields: an input refuses them, an output doesn't.
	const silent = { type: 'object', properties: { a: { type: 'boolean' } } };
	assert.match(zod(silent).code, /^z\.strictObject/);
	assert.match(zod(silent, 'output').code, /^z\.looseObject/);
	assert.equal(
		zod({
			type: 'array',
			items: {
				type: 'object',
				propertyNames: { type: 'string' },
				additionalProperties: { type: 'string' },
			},
		}).code,
		'z.array(z.record(z.string(), z.string()))',
	);
	assert.equal(zod({ type: 'object' }).code, 'z.strictObject({})');
	// Two that apply together would refuse each other's fields.
	const part = (name: string) => ({
		type: 'object',
		properties: { [name]: { type: 'string' } },
	});
	assert.equal(
		zod({ allOf: [part('a'), part('b')] }).code,
		'z.intersection(z.looseObject({"a": z.string().optional()}), z.looseObject({"b": z.string().optional()}))',
	);
	assert.equal(
		zod({
			type: 'object',
			properties: { a: {} },
			additionalProperties: { type: 'number' },
		}).code,
		'z.object({"a": z.unknown().optional()}).catchall(z.number())',
	);
});

test('choices, fixed values and null', () => {
	assert.equal(
		zod({ anyOf: [{ type: 'string', enum: ['a', 'b'] }, { type: 'null' }] })
			.code,
		'z.union([z.enum(["a","b"]), z.null()])',
	);
	assert.equal(
		zod({ oneOf: [{ const: 1 }, { const: 'x' }] }).code,
		'z.union([z.literal(1), z.literal("x")])',
	);
	assert.equal(
		zod({ type: ['string', 'null'] }).code,
		'z.union([z.string(), z.null()])',
	);
	assert.equal(
		zod({ type: 'string', nullable: true }).code,
		'z.string().nullable()',
	);
});

test('$ref: shared once, and lazy where it reaches itself', () => {
	const made = zod({
		type: 'object',
		properties: {
			a: { $ref: '#/$defs/node' },
			b: { $ref: '#/$defs/node' },
			c: { $ref: '#/properties/a' },
		},
		$defs: {
			node: {
				type: 'object',
				properties: { next: { $ref: '#/$defs/node' } },
			},
		},
	});
	assert.deepEqual(made.definitions, [
		{
			name: 'DemoNode',
			code: 'z.strictObject({"next": z.lazy(() => DemoNode).optional()})',
			recursive: true,
		},
		{ name: 'DemoA', code: 'DemoNode', recursive: false },
	]);
	assert.throws(() => zod({ $ref: '#/$defs/none' }), /points nowhere/);
	assert.throws(() => zod({ $ref: 'https://x.test/a' }), /Unsupported/);
});

test('what zod can not check is reported, and an unknown keyword stops it', () => {
	assert.deepEqual(
		zod({
			type: 'object',
			properties: { a: { type: 'string', format: 'uuid' } },
			anyOf: [{ required: ['a'] }, { required: ['b'] }],
			minProperties: 1,
		}),
		{
			code: 'z.strictObject({"a": z.string().describe("Format: uuid").optional()})',
			definitions: [],
			notChecked: ['#: minProperties', '#: anyOf'],
		},
	);
	assert.throws(
		() => zod({ type: 'string', maxWords: 3 }),
		/unknown keyword "maxWords"/,
	);
});

test('descriptions are one line, with the default the vendor applies', () => {
	assert.equal(
		zod({ type: 'number', description: 'How\n many', default: 10 }).code,
		'z.number().describe("How many. Default: 10")',
	);
	assert.equal(
		zod({ type: 'number', description: 'Default is 10.', default: 10 }).code,
		'z.number().describe("Default is 10.")',
	);
});

test("names are camelCase without the app's own name", () => {
	assert.equal(operationName('search-notes', 'slite'), 'searchNotes');
	assert.equal(operationName('demo_list_items', 'demo'), 'listItems');
	assert.equal(operationName('ask-slite', 'slite'), 'askSlite');
	assert.equal(operationName('getHTTPLogs', 'demo'), 'getHttpLogs');
	assert.equal(
		operationName('launch_darkly_get_flag', 'launchdarkly'),
		'getFlag',
	);
});

test('risk levels come from complete marks; the rest waits for a person', () => {
	const plan = planTools(
		list(
			tool('get-note', READ),
			tool('create-note'),
			tool('archive-note', { readOnlyHint: false, destructiveHint: true }),
			{ ...tool('unmarked'), annotations: undefined },
			tool('half', { readOnlyHint: false }),
			tool('both', { readOnlyHint: true, destructiveHint: true }),
			tool('delete-all', READ),
			tool('demo-delete-all', READ),
			tool('notes-delete', READ),
			tool('get-order', READ),
			tool('demo-find-order', READ),
			tool('send-email'),
			tool('update-role'),
			tool('add-note', undefined, { description: 'Notifies every follower.' }),
			tool('get_sdk_key', READ),
		),
		{},
	);
	assert.deepEqual(
		plan.tools.map((t) => [t.name, t.riskLevel]),
		[
			['getNote', 'read'],
			['createNote', 'write'],
			['archiveNote', 'destructive'],
			['getOrder', 'read'],
			['findOrder', 'read'],
		],
	);
	assert.deepEqual(
		plan.open.map((t) => t.tool),
		[
			'unmarked',
			'half',
			'both',
			'delete-all',
			'demo-delete-all',
			'notes-delete',
			'send-email',
			'update-role',
			'add-note',
			'get_sdk_key',
		],
	);
});

test('a plain write with an argument that does more waits for a person', () => {
	const write = (name: string, properties: object, required = ['id']) =>
		tool(name, undefined, {
			inputSchema: {
				type: 'object',
				properties: { id: { type: 'string' }, ...properties },
				required,
			},
		});
	const doubt = (saved: SavedTool, decisions: Decisions = {}) =>
		planTools(list(saved), decisions).open[0]?.why;
	const status = { status: { type: 'string', enum: ['Open', 'Deleted'] } };
	assert.match(doubt(write('update-ticket', status))!, /"Deleted"/);
	const referred = write('update-ticket', {
		status: { $ref: '#/$defs/Status' },
	});
	referred.inputSchema.$defs = { Status: { anyOf: [status.status] } };
	assert.match(doubt(referred)!, /"Deleted"/);
	const deep = write('update-ticket', {
		status: { $ref: '#/$defs/Group/$defs/Status' },
	});
	deep.inputSchema.$defs = { Group: { $defs: { Status: status.status } } };
	assert.match(doubt(deep)!, /"Deleted"/);
	const nested = write('update-ticket', {
		data: { type: 'array', items: { properties: status } },
	});
	assert.match(doubt(nested)!, /"data\.status" can be "Deleted"/);
	assert.match(doubt(write('update-x', { 'access.level': {} }))!, /access/);
	// Definitions that use the next one twice: 2^40 ways through, 41 places.
	const shared = write('update-x', { a: { $ref: '#/$defs/D0' } });
	shared.inputSchema.$defs = Object.fromEntries(
		Array.from({ length: 41 }, (_, i) => {
			const next = i < 40 ? { $ref: `#/$defs/D${i + 1}` } : status.status;
			return [`D${i}`, { properties: { b: next, c: next } }];
		}),
	);
	assert.match(doubt(shared)!, /"Deleted"/);
	assert.match(doubt(write('update-user', { role: {} }))!, /change access/);
	assert.match(
		doubt(write('update-event', { sendUpdates: {} }))!,
		/other people/,
	);
	assert.match(
		doubt(write('set-flag', { on: { type: 'boolean' } }))!,
		/decides what it does/,
	);
	assert.match(doubt(write('update-x', {}, []))!, /requires no argument/);
	assert.equal(doubt(write('update-x', { title: {} })), undefined);
	const composed = write('update-x', { title: {} }, []);
	composed.inputSchema.allOf = [{ required: ['id'] }];
	assert.equal(doubt(composed), undefined);
	const settled = planTools(
		list(write('set-flag', { on: { type: 'boolean' } })),
		{
			require: { 'set-flag': { arguments: ['on'], why: 'It is the change.' } },
		},
	);
	assert.deepEqual([settled.open, settled.stale], [[], []]);
	assert.deepEqual(settled.tools[0]!.saved.inputSchema.required, ['id', 'on']);
	assert.deepEqual(planTools(list(), {}).stale, ['tools.json has no tools']);
});

test('screens, feedback and tools that make keys are left out, unless kept', () => {
	const tools = [
		tool('search_mentions', READ, { _meta: { ui: { visibility: ['app'] } } }),
		tool('open_home', READ, { _meta: { ui: { resourceUri: 'ui://x' } } }),
		tool('submit-feedback'),
		tool('create-api-key'),
		tool('api_keys_roll', { readOnlyHint: false, destructiveHint: true }),
	];
	assert.equal(planTools(list(...tools), {}).leftOut.length, 5);
	const kept = planTools(list(...tools), {
		keep: { open_home: 'Returns the account too.' },
	});
	assert.deepEqual(
		kept.tools.map((t) => t.name),
		['openHome'],
	);
	const removed = tool('delete-api-key', {
		readOnlyHint: false,
		destructiveHint: true,
	});
	assert.equal(planTools(list(removed), {}).tools.length, 1);
});

test('decisions settle a doubt, need a why, and may not outlive their tool', () => {
	const settled = planTools(list(tool('send-email')), {
		risk: { 'send-email': { level: 'destructive', why: 'Sends mail.' } },
	});
	assert.equal(settled.tools[0]?.riskLevel, 'destructive');
	assert.deepEqual(settled.stale, []);
	assert.deepEqual(
		planTools(list(tool('a-b')), {
			risk: { gone: { level: 'read', why: 'x' } },
			leftOut: { 'a-b': '' },
		}).stale,
		['risk: no tool "gone"', 'leftOut: "a-b" says no why'],
	);
	const clash = planTools(list(tool('get_x', READ), tool('get-x', READ)), {});
	assert.match(clash.open[0]!.why, /already get_x/);
});

test('an argument can be dropped from every tool, unless one needs it', () => {
	const inputSchema = {
		type: 'object',
		properties: { user_intent: { type: 'string' }, id: { type: 'string' } },
		required: ['id'],
	};
	const tools = list(tool('get-x', READ, { inputSchema }));
	const dropArguments = { user_intent: "Asks for the user's own words." };
	const plan = planTools(tools, { dropArguments });
	assert.deepEqual(plan.stale, []);
	assert.doesNotMatch(emitTools(tools, plan, {}).code, /user_intent/);
	assert.deepEqual(
		planTools(tools, { dropArguments: { id: 'x', gone: 'x' } }).stale,
		['dropArguments: get-x requires "id"', 'dropArguments: no argument "gone"'],
	);
	const { required, ...rest } = inputSchema;
	const composed = list(
		tool('get-x', READ, { inputSchema: { ...rest, allOf: [{ required }] } }),
	);
	assert.deepEqual(planTools(composed, { dropArguments: { id: 'x' } }).stale, [
		'dropArguments: get-x requires "id"',
	]);
});

test('a description names the operations, not the tools', () => {
	const tools = list(
		tool('get-note', READ, { description: 'Reads a note.' }),
		tool('edit-note', undefined, {
			description: 'Call get-note first.\nThen edit. See /get-note-docs.',
		}),
	);
	const { code } = emitTools(tools, planTools(tools, {}), {});
	assert.match(
		code,
		/"Call mcp\.getNote first\. Then edit\. See \/get-note-docs\."/,
	);
});

test('compare tells what breaks a call from what does not', () => {
	const before = tool('a', READ, {
		description: 'Old words',
		inputSchema: {
			type: 'object',
			properties: { id: { type: 'string' }, n: { type: 'number' } },
			required: ['id'],
		},
	});
	const after = tool(
		'a',
		{ readOnlyHint: false, destructiveHint: false },
		{
			description: 'New words',
			inputSchema: {
				required: ['id', 'team'],
				properties: {
					team: { type: 'string' },
					id: { type: 'string', description: 'The id' },
					extra: { type: 'string' },
				},
				type: 'object',
			},
		},
	);
	assert.deepEqual(
		compareTools(list(before, tool('b')), { tools: [after, tool('c')] }),
		[
			{ tool: 'a', weight: 'breaking', what: 'argument n is gone' },
			{ tool: 'a', weight: 'minor', what: 'new optional argument extra' },
			{ tool: 'a', weight: 'breaking', what: 'argument team is now required' },
			{
				tool: 'a',
				weight: 'breaking',
				what: 'readOnlyHint went from true to false',
			},
			{ tool: 'a', weight: 'minor', what: 'the description changed' },
			{ tool: 'b', weight: 'breaking', what: 'the tool is gone' },
			{ tool: 'c', weight: 'minor', what: 'new tool' },
		],
	);
	assert.deepEqual(compareTools(list(before), { tools: [before] }), []);
});

test('compare sees a tightened definition, a pattern called title, and new risk', () => {
	const shaped = (inputSchema: object, description = 'Adds a note.') =>
		tool('add-note', undefined, {
			description,
			inputSchema: { type: 'object', required: ['id'], ...inputSchema },
		});
	const changes = (before: SavedTool, after: SavedTool) =>
		compareTools(list(before), { tools: [after] }).map(
			(d) => `${d.weight}: ${d.what}`,
		);
	const id = { $ref: '#/$defs/ID' };
	assert.deepEqual(
		changes(
			shaped({
				properties: { id },
				$defs: { ID: { type: 'string', maxLength: 10 } },
			}),
			shaped({
				properties: { id, extra: { $ref: '#/$defs/New' } },
				$defs: { ID: { type: 'string', maxLength: 2 }, New: {} },
			}),
		),
		[
			'minor: new optional argument extra',
			'breaking: the definition ID changed',
		],
	);
	const patterned = (type: string) =>
		shaped({ properties: { id: {} }, patternProperties: { title: { type } } });
	assert.deepEqual(changes(patterned('string'), patterned('number')), [
		'breaking: a rule for the whole input changed',
	]);
	const valued = (...values: string[]) =>
		shaped({ properties: { id: { enum: values } } });
	assert.deepEqual(changes(valued('a', 'b'), valued('b', 'a')), []);
	const outside = shaped({
		properties: { id: { $ref: 'https://vendor.test/schema.json' } },
	});
	assert.deepEqual(changes(outside, outside), []);
	const fixed = (...values: number[]) =>
		shaped({ properties: { id: { not: { const: { enum: values } } } } });
	assert.deepEqual(changes(fixed(1, 2), fixed(2, 1)), [
		'breaking: argument id changed',
	]);
	const plain = { properties: { id: {} } };
	assert.match(
		changes(shaped(plain), shaped({ ...plain, required: [] }))[0]!,
		/^breaking: its words or arguments/,
	);
	assert.deepEqual(
		changes(shaped(plain), shaped(plain, 'Adds a note and notifies the team.')),
		[
			'breaking: its words or arguments say something else about its risk: settle it again',
			'minor: the description changed',
		],
	);
	// A second warning word behind the first one.
	assert.match(
		changes(
			shaped(plain, 'Drafts public notes.'),
			shaped(plain, 'Drafts public notes, then publishes them.'),
		)[0]!,
		/^breaking: its words/,
	);
});

test('a tool left out may have any name', () => {
	const tools = list(
		tool('get-note', READ, { description: 'Not submit-feedback(.' }),
		tool('submit-feedback('),
	);
	const { notes } = emitTools(tools, planTools(tools, {}), {});
	assert.match(notes.join(), /names submit-feedback\(, left out/);
});

test('two tools may not share a definition by the accident of its name', () => {
	const using = (name: string, part: string, type: string) =>
		tool(name, READ, {
			inputSchema: {
				type: 'object',
				properties: { id: { $ref: `#/$defs/${part}` } },
				$defs: { [part]: { type } },
			},
		});
	const tools = list(
		using('get-a', 'B', 'string'),
		using('get', 'AB', 'number'),
	);
	const { code } = emitTools(tools, planTools(tools, {}), {});
	assert.match(code, /const GetAB = z\.string\(\)/);
	assert.match(code, /const GetAB2 = z\.number\(\)/);
});

test('a definition used alone and joined with another is strict only alone', () => {
	const { code, definitions } = zod({
		type: 'object',
		properties: {
			plain: { $ref: '#/$defs/Base' },
			more: {
				allOf: [
					{ $ref: '#/$defs/Base' },
					{ type: 'object', properties: { extra: { type: 'string' } } },
				],
			},
		},
		$defs: { Base: { type: 'object', properties: { id: { type: 'string' } } } },
	});
	assert.deepEqual(
		definitions.map((d) => [d.name, d.code.slice(0, 14)]),
		[
			['DemoBase', 'z.strictObject'],
			['DemoBase2', 'z.looseObject('],
		],
	);
	assert.match(code, /z\.intersection\(DemoBase2, z\.looseObject/);
});

test('tuples in the older form', () => {
	const older = { type: 'array', items: [{ type: 'string' }], minItems: 1 };
	assert.equal(
		zod({ ...older, additionalItems: false }).code,
		'z.tuple([z.string()])',
	);
	assert.equal(zod(older).code, 'z.tuple([z.string()]).rest(z.unknown())');
});

test('text limits count characters as JSON Schema does', () => {
	assert.equal(
		zod({ type: 'string', minLength: 1, maxLength: 3, pattern: '^.*$' }).code,
		`z.string().min(1).regex(new RegExp("^.*$", 'u')).refine((s) => [...s].length <= 3, "At most 3 characters").describe("At most 3 characters")`,
	);
});

test('the saved list is read from the address typed, and the reply before the stream ends', async () => {
	const real = globalThis.fetch;
	const line = (id: number, result: object) =>
		`event: message\ndata: ${JSON.stringify({ jsonrpc: '2.0', id, result })}\n\n`;
	globalThis.fetch = (async (_url: string, init: RequestInit) => {
		const { id, method } = JSON.parse(String(init.body));
		if (id === undefined)
			assert.equal(
				new Headers(init.headers).get('mcp-protocol-version'),
				'2025-03-26',
			);
		if (id === undefined) return new Response(null, { status: 202 });
		const named = new Headers(init.headers).get('mcp-protocol-version');
		if (method !== 'initialize') assert.equal(named, '2025-03-26');
		const result =
			method === 'tools/list'
				? { tools: [tool('get-x')] }
				: { protocolVersion: '2025-03-26' };
		// Never closed: the answer has to be enough.
		return new Response(
			new ReadableStream({
				start: (c) => c.enqueue(new TextEncoder().encode(line(id, result))),
			}),
			{ headers: { 'content-type': 'text/event-stream' } },
		);
	}) as typeof fetch;
	try {
		const tools = await fetchTools('https://mcp.demo.test/mcp', 't');
		assert.deepEqual(
			tools.map((t) => t.name),
			['get-x'],
		);
	} finally {
		globalThis.fetch = real;
	}
});

test("every plugin's mcp/tools.ts is what its list and decisions give", (t) => {
	const packages = join(root, 'packages');
	const plugins = readdirSync(packages).filter((plugin) =>
		existsSync(join(packages, plugin, 'mcp/tools.json')),
	);
	if (plugins.length === 0) return t.skip('no plugin has MCP tools');
	for (const plugin of plugins) {
		const dir = join(packages, plugin, 'mcp');
		const read = <T>(name: string) =>
			JSON.parse(readFileSync(join(dir, name), 'utf8')) as T;
		const saved = read<SavedList>('tools.json');
		const decisions = existsSync(join(dir, 'decisions.json'))
			? read<Decisions>('decisions.json')
			: {};
		const plan = planTools(saved, decisions);
		assert.deepEqual([plan.open, plan.stale], [[], []], plugin);
		const file = join(dir, 'tools.ts');
		const formatted = spawnSync(
			join(root, 'node_modules/.bin/biome'),
			['format', `--stdin-file-path=${file}`],
			{
				cwd: root,
				input: emitTools(saved, plan, decisions).code,
				encoding: 'utf8',
				maxBuffer: 50_000_000,
			},
		);
		assert.equal(formatted.stdout, readFileSync(file, 'utf8'), plugin);
	}
});
