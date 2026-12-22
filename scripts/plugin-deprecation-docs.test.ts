import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deprecationWarningMdx } from './plugin-deprecation-docs.ts';

test('no warning unless plugin-docs.yaml says deprecated: true', () => {
	assert.equal(deprecationWarningMdx({}, undefined), '');
	assert.equal(deprecationWarningMdx({ deprecated: 'yes' }, undefined), '');
});

test('the warning links the replacement plugin and names its package', () => {
	assert.equal(
		deprecationWarningMdx(
			{ deprecated: true },
			{
				id: 'cloudflare',
				title: 'Cloudflare',
				npmPackageName: '@corsair-dev/cloudflare',
			},
		),
		'<Warning>\nThis plugin is deprecated. Use the [Cloudflare plugin](/plugins/cloudflare/overview) (`@corsair-dev/cloudflare`) instead. This package stays published, and connections made with it keep working.\n</Warning>\n',
	);
});

test('a deprecated plugin with no replacement still gets the warning', () => {
	assert.equal(
		deprecationWarningMdx({ deprecated: true }, undefined),
		'<Warning>\nThis plugin is deprecated. This package stays published, and connections made with it keep working.\n</Warning>\n',
	);
});

test('a plugin whose service shut down says so, not that connections keep working', () => {
	assert.equal(
		deprecationWarningMdx(
			{ deprecated: true, shutDownOn: '2026-12-19' },
			{
				id: 'twittrapi',
				title: 'TwittrAPI',
				npmPackageName: '@corsair-dev/twittrapi',
			},
		),
		'<Warning>\nThis plugin no longer works: the service behind it shut down on 19 December 2026. Use the [TwittrAPI plugin](/plugins/twittrapi/overview) (`@corsair-dev/twittrapi`) instead.\n</Warning>\n',
	);
});

test('a shutdown date that is not real fails instead of saying connections work', () => {
	assert.throws(
		() =>
			deprecationWarningMdx(
				{ deprecated: true, shutDownOn: '2026-02-31' },
				undefined,
			),
		/real YYYY-MM-DD date/,
	);
});
