import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import catalog from '../catalog/catalog.json';
import { findApps, mistakes } from './find-app';

const apps = catalog.apps.map(({ id, name }) => ({
	id,
	name,
	category: '',
	summary: '',
}));
const first = (query: string) => findApps(apps, query).found[0]?.id;

describe('findApps', () => {
	it('knows what people call an app', () => {
		for (const [query, id] of [
			['gcal', 'googlecalendar'],
			['ms teams', 'teams'],
			['GDrive', 'googledrive'],
			['ga4', 'googleanalytics'],
			['yt', 'youtube'],
			['microsoft word', 'word'],
		])
			assert.equal(first(query), id, query);
	});

	it('ignores spaces and signs in a name', () => {
		assert.equal(first('hub spot'), 'hubspot');
		assert.equal(first('one drive'), 'onedrive');
	});

	it('finds an app after a small mistake, and says so', () => {
		for (const [query, id] of [
			['gmal', 'gmail'],
			['calender', 'googlecalendar'],
			['slakc', 'slack'],
			['quickboks', 'quickbooks'],
		]) {
			const { found, close } = findApps(apps, query);
			assert.ok(close, query);
			assert.ok(
				found.some((app) => app.id === id),
				query + ': ' + found.map((app) => app.id),
			);
		}
	});

	it('does not guess when an app has these words', () => {
		const { found, close } = findApps(apps, 'notion');
		assert.equal(close, false);
		assert.ok(found.every(({ id, name }) => /notion/i.test(id + name)));
	});

	it('finds nothing for a name that is far from every app', () => {
		assert.deepEqual(findApps(apps, 'zzqqxxyy').found, []);
		assert.deepEqual(findApps(apps, 'qzx').found, []);
	});

	it('names only apps that exist', () => {
		const ids = new Set(apps.map((app) => app.id));
		for (const query of [
			'fb',
			'gads',
			'gchat',
			'gforms',
			'gmeet',
			'gsc',
			'gtm',
		])
			assert.ok(ids.has(first(query)), query);
	});
});

describe('mistakes', () => {
	it('counts two letters in the wrong order as one', () => {
		assert.equal(mistakes('slakc', 'slack', 2), 1);
		assert.equal(mistakes('gmal', 'gmail', 2), 1);
		assert.equal(mistakes('slack', 'zoom', 1), 2);
	});
});
