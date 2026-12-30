import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
	deprecationMessage,
	pendingDeprecations,
} from './deprecate-packages.mjs';

test('a plugin that is not deprecated gets no message', () => {
	assert.equal(deprecationMessage(null, undefined), null);
	assert.equal(deprecationMessage({ displayName: 'Slack' }, undefined), null);
	assert.equal(deprecationMessage({ deprecated: 'yes' }, undefined), null);
});

test('the message names the replacement package when there is one', () => {
	assert.equal(
		deprecationMessage(
			{ deprecated: true, replacedBy: 'cloudflare' },
			'@corsair-dev/cloudflare',
		),
		'Deprecated: use @corsair-dev/cloudflare instead. This package stays published so existing connections keep working.',
	);
	assert.equal(
		deprecationMessage({ deprecated: true }, undefined),
		'Deprecated. This package stays published so existing connections keep working.',
	);
});

test('the message says when the service behind the package shut down', () => {
	assert.equal(
		deprecationMessage(
			{ deprecated: true, shutDownOn: '2026-12-19' },
			'@corsair-dev/twittrapi',
		),
		'Deprecated: use @corsair-dev/twittrapi instead. The service behind this package shut down on 2026-12-19, so its calls fail.',
	);
});

test('a shutdown date that is not real fails instead of saying connections work', () => {
	assert.throws(
		() =>
			deprecationMessage(
				{ deprecated: true, shutDownOn: '2026-02-31' },
				undefined,
			),
		/real YYYY-MM-DD date/,
	);
});

test('a package is pending until every published version has the message', () => {
	const want = 'Deprecated: use @corsair-dev/b instead.';
	const packages = [
		{ name: '@corsair-dev/all-marked', message: want },
		{ name: '@corsair-dev/old-version-unmarked', message: want },
		{ name: '@corsair-dev/latest-unmarked', message: want },
		{ name: '@corsair-dev/old-wording', message: want },
		{ name: '@corsair-dev/unpublished', message: want },
	];
	const onNpm = {
		'@corsair-dev/all-marked': [want, want],
		'@corsair-dev/old-version-unmarked': [null, want],
		'@corsair-dev/latest-unmarked': [want, null],
		'@corsair-dev/old-wording': ['Deprecated.', 'Deprecated.'],
		'@corsair-dev/unpublished': [],
	};
	assert.deepEqual(
		pendingDeprecations(packages, (name) => onNpm[name] ?? []).map(
			(p) => p.name,
		),
		[
			'@corsair-dev/old-version-unmarked',
			'@corsair-dev/latest-unmarked',
			'@corsair-dev/old-wording',
		],
	);
});
