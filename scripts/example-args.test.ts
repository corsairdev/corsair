import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
	formatApiEndpointCallArgs,
	formatExampleArgs,
	formatExampleKey,
	standInArgs,
} from './example-args.ts';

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
		standInArgs([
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
	assert.deepEqual(standInArgs([field('q', 'string', true)]), {});
});
