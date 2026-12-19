import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import nextConfig from '../../next.config';
import { RETIRED_POSTS } from './retired-posts';
import * as queries from './sanity/queries';

describe('retired posts', () => {
	it('leaves every retired slug out of every post query (index, sitemap, llms-full, related)', () => {
		const postQueries = Object.entries(queries).filter(
			([, query]) => typeof query === 'string' && query.includes('"post"'),
		);
		assert.ok(postQueries.length > 0);
		for (const [name, query] of postQueries) {
			for (const slug of Object.keys(RETIRED_POSTS)) {
				assert.match(
					query as string,
					new RegExp(`!\\(slug\\.current in \\[[^\\]]*"${slug}"`),
					`${name} can list ${slug}`,
				);
			}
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
