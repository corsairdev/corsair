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
