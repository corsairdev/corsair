import assert from 'node:assert/strict';
import { test } from 'node:test';

import { publicDomain } from './public-domain';

test('a public domain is tidied and accepted', () => {
	assert.equal(publicDomain(' Linear.App '), 'linear.app');
	assert.equal(publicDomain('mail.example.co.uk'), 'mail.example.co.uk');
});

test('anything else is refused', () => {
	for (const text of [
		'',
		'linear',
		'https://linear.app',
		'me@linear.app',
		'127.0.0.1',
		'::1',
		'printer.local',
		'db.internal',
		'-a.com',
		'a'.repeat(250) + '.com',
	])
		assert.equal(publicDomain(text), null, text);
});
