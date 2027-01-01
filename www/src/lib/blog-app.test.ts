import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { appOfPostSlug, appSetOfPostSlug } from './blog-app';
import { hubMcpConnectAppsUrl } from './site-links';

const apps = [
	{ id: 'gmail', displayName: 'Gmail' },
	{ id: 'googledrive', displayName: 'Google Drive' },
	{ id: 'google', displayName: 'Google' },
	{ id: 'grafana', displayName: 'Grafana' },
	{ id: 'twitterapiio', displayName: 'TwitterAPI.io (deprecated)' },
];

describe('appSetOfPostSlug', () => {
	it('opens setup with every app of the photo post picked', () => {
		const set = appSetOfPostSlug('free-stock-photos-in-claude');
		assert.ok(set);
		const url = new URL(hubMcpConnectAppsUrl(set.ids));
		assert.equal(url.searchParams.get('plugins'), 'pexels,pixabay,openverse');
		assert.equal(
			new URL(url.searchParams.get('redirect') ?? '', url).searchParams.get(
				'plugins',
			),
			'pexels,pixabay,openverse',
		);
		assert.equal(appSetOfPostSlug('gmail-mcp'), undefined);
	});
});

describe('appOfPostSlug', () => {
	it('finds the app a post is about by its leading words, longest first', () => {
		assert.equal(appOfPostSlug('gmail-mcp', apps)?.id, 'gmail');
		assert.equal(
			appOfPostSlug('google-drive-mcp-server-claude-code-setup', apps)?.id,
			'googledrive',
		);
		assert.equal(appOfPostSlug('grafana-mcp', apps)?.id, 'grafana');
	});

	it('names no app for a general post', () => {
		assert.equal(appOfPostSlug('best-mcp-servers', apps), null);
		assert.equal(appOfPostSlug('mcp-vs-api', apps), null);
		assert.equal(appOfPostSlug('constructor', apps), null);
	});

	it('names no app for a comparison of two', () => {
		assert.equal(appOfPostSlug('grafana-vs-gmail', apps), null);
	});

	it('names no app that is deprecated', () => {
		assert.equal(appOfPostSlug('twitterapi-io-mcp', apps), null);
	});

	it('never offers the app a reader is leaving', () => {
		assert.equal(appOfPostSlug('grafana-alternatives', apps), null);
		assert.equal(
			appOfPostSlug('twitterapi-io-alternatives', apps)?.id,
			'corsairx',
		);
		assert.equal(
			appOfPostSlug('apollo-alternatives', apps)?.id,
			'corsairpeople',
		);
	});
});
