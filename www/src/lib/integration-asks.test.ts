import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { integrationAsks } from './integration-asks';

describe('integrationAsks', () => {
	it('has 3 to 4 requests for each top app', () => {
		for (const id of [
			'garmin',
			'pexels',
			'fal',
			'fitbit',
			'github',
			'gmail',
			'dribbble',
			'slack',
			'whoop',
			'kalshi',
			'googledrive',
			'splitwise',
			'linear',
			'outlook',
			'googlesheets',
			'quickbooks',
			'squarespace',
			'googlecalendar',
			'jira',
			'stripe',
			'openverse',
			'pixabay',
		]) {
			const asks = integrationAsks(id);
			assert.ok(asks.length >= 3 && asks.length <= 4, id);
			for (const ask of asks) assert.ok(!ask.includes('—'), ask);
		}
	});

	it('has none for other apps', () => {
		assert.deepEqual(integrationAsks('notion'), []);
	});
});
