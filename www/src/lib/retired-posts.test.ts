import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PgDialect } from 'drizzle-orm/pg-core';

import nextConfig from '../../next.config';
import { isPublished } from './blog';
import { RETIRED_POSTS } from './retired-posts';

describe('retired posts', () => {
	it('every reader in blog.ts leaves them out (index, sitemap, llms-full, related, the page)', () => {
		const { sql, params } = new PgDialect().sqlToQuery(isPublished!);
		assert.match(sql, /not in/i);
		for (const slug of Object.keys(RETIRED_POSTS)) {
			assert.ok(params.includes(slug), `${slug} can still be read`);
		}
	});

	it('redirects each page and its .md permanently to a live hub', async () => {
		const redirects = (await nextConfig.redirects?.()) ?? [];
		for (const [from, to] of Object.entries(RETIRED_POSTS)) {
			assert.equal(Object.hasOwn(RETIRED_POSTS, to), false, `${to} is retired`);
			for (const ext of ['', '.md']) {
				const rule = redirects.find((r) => r.source === `/blog/${from}${ext}`);
				assert.equal(rule?.destination, `/blog/${to}${ext}`);
				assert.equal(rule?.permanent, true);
			}
		}
	});
});
