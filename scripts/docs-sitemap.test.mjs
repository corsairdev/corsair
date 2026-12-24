import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isNoindex, navPages, sitemapXml } from './docs-sitemap.mjs';

test('takes every page in the navigation once, not labels or links', () => {
	const navigation = {
		tabs: [
			{ tab: 'Docs', groups: [{ group: 'Start', pages: ['introduction'] }] },
			{
				tab: 'Plugins',
				anchors: [
					{
						anchor: 'Slack',
						href: 'https://x.y',
						groups: [
							{
								group: 'Slack',
								root: 'plugins/slack/overview',
								pages: [
									'plugins/slack/overview',
									{ group: 'API', pages: ['plugins/slack/api'] },
								],
							},
						],
					},
				],
			},
		],
	};
	assert.deepEqual(navPages(navigation), [
		'introduction',
		'plugins/slack/overview',
		'plugins/slack/api',
	]);
});

test('reads noindex from the front matter only', () => {
	assert.equal(isNoindex('---\ntitle: "A"\nrobots: "noindex"\n---\n'), true);
	assert.equal(isNoindex('---\ntitle: "A"\nnoindex: true\n---\n'), true);
	assert.equal(isNoindex('---\ntitle: "A"\n---\n\nrobots: "noindex"\n'), false);
	assert.equal(isNoindex('no front matter'), false);
});

test('writes one absolute URL a page', () => {
	assert.match(
		sitemapXml(['quick-start']),
		/<url><loc>https:\/\/docs\.corsair\.dev\/quick-start<\/loc><\/url>/,
	);
});
