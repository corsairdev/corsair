import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
	clientName,
	clientPageParams,
	clientPagesFor,
	clientPageTitle,
	getClientPage,
	INDEXABLE_CLIENT_PAGES,
	indexableClientPageParams,
	isIndexableClientPage,
	MAX_TITLE_LENGTH,
} from '@/lib/client-pages';

test('every client page loads, its tools exist and its title fits', async () => {
	const params = clientPageParams();
	assert.equal(params.length, 250);
	for (const { slug, client } of params) {
		const page = await getClientPage(slug, client);
		assert.ok(page, `${slug}/${client} loads`);
		for (const prompt of page.pair.prompts)
			for (const op of prompt.uses)
				assert.ok(page.app.tools[op], `${slug}/${client}: tool ${op}`);
		const title = clientPageTitle(page.pair, page.app.name, clientName(client));
		assert.ok(
			title.length <= MAX_TITLE_LENGTH,
			`${slug}/${client}: "${title}"`,
		);
	}
});

test('unknown pairs do not load; app pages link only to real pages', async () => {
	assert.equal(await getClientPage('gmail', 'copilot'), null);
	assert.equal(await getClientPage('not-an-app', 'codex'), null);
	assert.deepEqual(clientPagesFor('not-an-app'), []);
	assert.equal(clientPagesFor('gmail')[0]?.href, '/integrations/gmail/claude');
});

test('the indexable set is real pages; only they are in the sitemap', async () => {
	const all = clientPageParams().map((p) => `${p.slug}/${p.client}`);
	for (const key of INDEXABLE_CLIENT_PAGES)
		assert.ok(all.includes(key), `${key} is a page`);
	const sitemapped = indexableClientPageParams().map(
		(p) => `${p.slug}/${p.client}`,
	);
	assert.deepEqual(sitemapped.sort(), [...INDEXABLE_CLIENT_PAGES].sort());
	assert.equal(isIndexableClientPage('xero', 'claude'), true);
	assert.equal(isIndexableClientPage('xero', 'codex'), false);
	assert.ok(sitemapped.length < all.length);
});

test('a page outside the set is noindex; one inside has normal robots', async () => {
	const { generateMetadata } = await import(
		'@/app/(site)/integrations/[slug]/[client]/page'
	);
	const meta = (slug: string, client: string) =>
		generateMetadata({ params: Promise.resolve({ slug, client }) });
	assert.deepEqual((await meta('xero', 'codex')).robots, {
		index: false,
		follow: true,
	});
	assert.equal((await meta('xero', 'claude')).robots, undefined);
});
