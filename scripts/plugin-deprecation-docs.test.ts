import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
	deprecationWarningMdx,
	shutDownDate,
} from './plugin-deprecation-docs.ts';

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
	assert.equal(
		deprecationWarningMdx({ shutDownOn: '2026-12-19' }, undefined),
		'',
	);
});

test('shutDownOn takes only a real YYYY-MM-DD date', () => {
	assert.equal(shutDownDate('2026-12-19'), '19 December 2026');
	for (const bad of [
		undefined,
		true,
		'19-12-2026',
		'2026-13-01',
		'2026-02-31',
	]) {
		assert.equal(shutDownDate(bad), undefined);
	}
});
