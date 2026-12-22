import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { appOfPostSlug } from './blog-app';

const apps = [
	{ id: 'gmail' },
	{ id: 'googledrive' },
	{ id: 'google' },
	{ id: 'grafana' },
];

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
	});
});
