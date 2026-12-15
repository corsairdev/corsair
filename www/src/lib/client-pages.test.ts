import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
	clientName,
	clientPageParams,
	clientPagesFor,
	clientPageTitle,
	getClientPage,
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
