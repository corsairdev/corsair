import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
	formatApiEndpointCallArgs,
	formatExampleArgs,
	formatExampleKey,
	standInArgs,
} from './example-args.ts';

const standIns = (
	fields: { key: string; optional: boolean; type: string }[],
	zodInput?: unknown,
) => standInArgs({ kind: 'object', fields }, zodInput);

const evaluate = (source: string) => new Function(`return (${source});`)();

test('quotes keys TypeScript does not accept bare', () => {
	assert.equal(
		formatExampleArgs({ tags: { '123456789012/env': 'prod' } }),
		"{\n\ttags: { '123456789012/env': 'prod' },\n}",
	);
	assert.equal(
		formatExampleArgs({ 'interval.startTime': 'now' }),
		"{ 'interval.startTime': 'now' }",
	);
	for (const key of ['post_ids[]', 'X-Header', '/index.html', "it's", '']) {
		assert.deepEqual(evaluate(`{ ${formatExampleKey(key)}: 1 }`), { [key]: 1 });
	}
	assert.equal(formatExampleKey('007'), "'007'");
});

test('leaves identifier and integer keys bare', () => {
	for (const key of ['name', 'body_name', '$filter', '_id', 'import', '42']) {
		assert.equal(formatExampleKey(key), key);
	}
});

test('keeps strings on one line and round-trips them', () => {
	const args = {
		text: "# Notes\n\n- it's faster\r\n",
		path: 'C:\\new\\file',
		list: ['a\nb'],
		nested: { 'a.b': { c: null, d: [{ 'e-f': true }] } },
	};
	const source = formatExampleArgs(args);
	assert.ok(source.includes("'# Notes\\n\\n- it\\'s faster\\r\\n'"));
	assert.deepEqual(evaluate(source), args);
});

test('overview calls reuse configured API arguments when no override was supplied', () => {
	const args = { contact_id: 41, name: 'Branch', city: 'Bern' };
	const expected = "{ contact_id: 41, name: 'Branch', city: 'Bern' }";
	assert.equal(formatApiEndpointCallArgs({ args }), expected);
	assert.equal(formatApiEndpointCallArgs(args), expected);
	assert.equal(
		formatApiEndpointCallArgs({ call: ' requestBody ' }),
		'requestBody',
	);
	assert.equal(formatApiEndpointCallArgs(undefined), '{}');
});

test('explicit overview arguments win even when empty', () => {
	const entry = { args: { limit: 25 } };
	assert.equal(formatApiEndpointCallArgs(entry, { limit: 5 }), '{ limit: 5 }');
	assert.equal(formatApiEndpointCallArgs(entry, {}), '{}');
	assert.equal(formatApiEndpointCallArgs({ call: 'requestBody' }, {}), '{}');
});

test('fills the required fields of an operation nobody wrote an example for', () => {
	const field = (key: string, type: string, optional = false) => ({
		key,
		type,
		optional,
	});
	assert.deepEqual(
		standIns([
			field('noteId', 'string'),
			field('emoji', 'string', true),
			field('mode', 'full | none | null'),
			field('limit', 'number'),
			field('size', '10 | 20'),
			field('open', 'boolean'),
			field('tags', 'string[]'),
			field('kinds', '(full | none)[]'),
			field('meta', 'Record<string, any>'),
			field('value', 'any'),
			field(
				'blocks',
				'{ id: string, text?: string, at: { x: number, y: number } }[]',
			),
		]),
		{
			noteId: '<noteId>',
			mode: 'full',
			limit: 1,
			size: 10,
			open: true,
			tags: ['<tags>'],
			kinds: ['full'],
			meta: {},
			value: '<value>',
			blocks: [{ id: '<id>', at: { x: 1, y: 1 } }],
		},
	);
	assert.deepEqual(standIns([field('q', 'string', true)]), {});
});

test('joins both sides of an intersection', () => {
	const required = (key: string, type: string) => ({
		key,
		type,
		optional: false,
	});
	assert.deepEqual(
		standIns([
			required('app_id', 'string & string'),
			required('item', '{ a: string } & { b: number, c?: string }'),
			required('mixed', '({ a: string } | { z: string }) & { b: number }'),
			required('items', '({ a: string } & { b: number })[]'),
			required('team', 'Research & Development | Sales'),
			required('type', 'string & webhook'),
			required('role', '(User | Group) & Group'),
			required('kind', 'ingest & ingest'),
		]),
		{
			app_id: '<app_id>',
			item: { a: '<a>', b: 1 },
			mixed: { a: '<a>', b: 1 },
			items: [{ a: '<a>', b: 1 }],
			team: 'Research & Development',
			type: 'webhook',
			role: 'Group',
			kind: 'ingest',
		},
	);
});

test("the schema decides between 0 and '0'", () => {
	const accepts = (...values: unknown[]) => ({
		safeParse: (value: unknown) =>
			values.includes(value)
				? { success: true }
				: { success: false, error: { issues: [{ code: 'invalid_value' }] } },
	});
	const fields = [
		{ key: 'status', type: '0 | 1', optional: false },
		{ key: 'size', type: '10 | 20', optional: false },
		{ key: 'open', type: 'true | false', optional: false },
	];
	const zodInput = {
		...accepts(),
		shape: {
			status: accepts('0', '1'),
			size: accepts(10, 20),
			open: accepts('true', 'false'),
		},
	};
	assert.deepEqual(standIns(fields, zodInput), {
		status: '0',
		size: 10,
		open: 'true',
	});
	assert.deepEqual(standIns(fields), { status: 0, size: 10, open: true });
});

test('an input with a choice of shapes shows the first one', () => {
	assert.deepEqual(
		standInArgs({
			kind: 'inline',
			type: '{ id: string, project_id: string, order?: number } | { id: string, section_id: string }',
		}),
		{ id: '<id>', project_id: '<project_id>' },
	);
	for (const type of ['unknown', 'string', '{}'])
		assert.deepEqual(standInArgs({ kind: 'inline', type }), {});
});

test('a field that only takes null gets null', () => {
	assert.deepEqual(
		standIns([
			{ key: 'parent', type: 'null', optional: false },
			{ key: 'item', type: '{ owner: null }', optional: false },
		]),
		{ parent: null, item: { owner: null } },
	);
});
