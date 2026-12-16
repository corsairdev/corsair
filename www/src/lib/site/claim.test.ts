import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { claimUrl } from './claim';

describe('claimUrl', () => {
	const draft = { handle: 'ada', apps: ['gmail', 'Slack'], clients: [] };

	it('carries the campaign tags and the PostHog id to Hub', () => {
		const url = new URL(
			claimUrl(draft, '0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b', {
				utm_source: 'x',
				utm_campaign: 'launch week',
			}),
		);
		assert.equal(url.searchParams.get('utm_source'), 'x');
		assert.equal(url.searchParams.get('utm_campaign'), 'launch week');
		assert.equal(url.searchParams.get('utm_medium'), null);
		assert.equal(
			url.searchParams.get('ph_did'),
			'0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b',
		);
		assert.equal(url.searchParams.get('plugins'), 'gmail,slack');
	});

	it('leaves out a malformed PostHog id and an empty campaign', () => {
		const url = new URL(claimUrl(draft, 'not-an-id', {}));
		assert.equal(url.searchParams.get('ph_did'), null);
		assert.equal(url.searchParams.get('utm_source'), null);
		assert.match(url.searchParams.get('redirect') ?? '', /^\/me\?handle=ada&/);
	});
});
