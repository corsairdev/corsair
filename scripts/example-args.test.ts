import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatExampleArgs, formatExampleKey } from './example-args.ts';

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
