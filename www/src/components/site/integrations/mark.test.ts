import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readMark, readNightMark, webMark } from './mark';

test('a logo can be seen on a dark ground', async () => {
	// The app has a logo of its own for the night.
	assert.deepEqual(
		await readNightMark('airbyte'),
		readMark('airbyte', '.dark.png'),
	);
	// Bright enough as it is.
	assert.deepEqual(await readNightMark('slack'), readMark('slack'));
	// Dark, with no version for the night: it gets a light tile.
	assert.equal(readMark('jumpcloud', '.dark.png'), null);
	assert.notDeepEqual(await readNightMark('jumpcloud'), readMark('jumpcloud'));
	assert.equal(await readNightMark('no such app'), null);
});

test('a large logo gets smaller, and one that cannot be read stays as it is', async () => {
	const zoom = readMark('zoom');
	assert.ok(zoom && zoom.length > 60_000);
	const small = await webMark(zoom);
	assert.equal(small.type, 'image/webp');
	assert.ok(small.data.length < 15_000);
	const broken = Buffer.from('not a picture');
	assert.deepEqual(await webMark(broken), { data: broken, type: 'image/png' });
});
