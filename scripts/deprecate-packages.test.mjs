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

test('only packages npm does not already show the same message for are pending', () => {
	const packages = [
		{
			name: '@corsair-dev/a',
			message: 'Deprecated: use @corsair-dev/b instead.',
		},
		{ name: '@corsair-dev/c', message: 'Deprecated.' },
		{ name: '@corsair-dev/d', message: 'Deprecated: new wording.' },
	];
	const onNpm = {
		'@corsair-dev/a': 'Deprecated: use @corsair-dev/b instead.',
		'@corsair-dev/d': 'Deprecated: old wording.',
	};
	assert.deepEqual(
		pendingDeprecations(packages, (name) => onNpm[name] ?? null).map(
			(p) => p.name,
		),
		['@corsair-dev/c', '@corsair-dev/d'],
	);
});
