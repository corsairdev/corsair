import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readShutDownOn } from './shut-down-date.mjs';

test('no date when plugin-docs.yaml sets none', () => {
	for (const docs of [null, undefined, {}, { deprecated: true }]) {
		assert.equal(readShutDownOn(docs), undefined);
	}
});

test('a real date comes back as written', () => {
	for (const shutDownOn of ['2026-12-19', '2028-02-29']) {
		assert.equal(readShutDownOn({ deprecated: true, shutDownOn }), shutDownOn);
	}
});

test('anything else is an error, never read as "not set"', () => {
	for (const shutDownOn of [
		null,
		true,
		'',
		20261219,
		'19-12-2026',
		'2026-13-01',
		'2026-02-31',
		'2027-02-29',
	]) {
		assert.throws(
			() => readShutDownOn({ deprecated: true, shutDownOn }),
			/real YYYY-MM-DD date/,
		);
	}
});

test('a shutdown date needs deprecated: true', () => {
	assert.throws(
		() => readShutDownOn({ shutDownOn: '2026-12-19' }),
		/needs `deprecated: true`/,
	);
});
