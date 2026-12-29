import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { reach } from './price-lists';
import type { Rates } from './rates';

const list = (...rows: [string, string, number][]): Rates => ({
	date: '2026-12-29',
	snapshot: false,
	creditsPerUsd: 1000,
	rows: rows.map(([name, description, credits]) => ({
		name,
		description,
		credits,
		minCredits: 0,
	})),
});

describe('reach', () => {
	it('counts with the lowest price of the provider', () => {
		const data = list(
			['ScrapeCreators', 'profile.get · per call', 5],
			['ScrapeCreators', 'posts.list · per call', 2],
			['Exa', 'search · per call', 7],
		);
		assert.equal(reach(data, 'scrapecreators', 1000), '500 calls');
		assert.equal(reach(data, 'exa', 1000), '142 calls');
	});

	it('takes one provider credit for the cheapest call', () => {
		const data = list(['ScrapeCreators', 'x.get · per provider credit', 10]);
		assert.equal(reach(data, 'scrapecreators', 1000), '100 calls');
		// Every phone lookup uses five or more.
		const phone = list(['Corsair Phone', 'find · per provider credit', 1]);
		assert.equal(reach(phone, 'corsairphone', 1000), '200 calls');
	});

	it('says minutes for a price per second', () => {
		const data = list(['Deepgram', 'listen · per second', 0.2]);
		assert.equal(reach(data, 'deepgram', 1000), '83 minutes');
	});

	it('says nothing when a number would not help', () => {
		const data = list(
			['Model', 'chat · per token', 0.001],
			['Dear', 'video · per call', 900],
		);
		assert.equal(reach(data, 'model', 1000), null);
		assert.equal(reach(data, 'dear', 1000), null);
		assert.equal(reach(data, 'nobody', 1000), null);
	});
});
