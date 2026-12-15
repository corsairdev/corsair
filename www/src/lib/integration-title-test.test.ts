import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { integrationMetaTitle } from './integration-seo';
import {
	integrationPageTitle,
	integrationTestTitle,
} from './integration-title-test';

describe('app page title test', () => {
	it('gives a test page the new pattern and a control page the old one', () => {
		assert.equal(
			integrationPageTitle('Kalshi', 'kalshi'),
			'Kalshi MCP: connect to Claude, ChatGPT, Cursor',
		);
		assert.equal(
			integrationPageTitle('Linear', 'linear'),
			integrationMetaTitle('Linear'),
		);
	});

	it('shortens long names and stays within 50 characters', () => {
		assert.equal(
			integrationPageTitle('Google Sheets', 'googlesheets'),
			'Google Sheets MCP: connect to Claude & ChatGPT',
		);
		for (const name of ['Tavily MCP', 'Cloudflare Browser Rendering', 'X']) {
			const title = integrationTestTitle(name);
			assert.ok(title === undefined || title.length <= 50, name);
		}
	});

	it('falls back to the old title when no new pattern fits', () => {
		const name = 'Cloudflare Browser Rendering Service Suite';
		assert.equal(integrationTestTitle(name), undefined);
	});
});
