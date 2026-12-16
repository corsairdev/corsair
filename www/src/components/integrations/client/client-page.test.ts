import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { clientPageParams, getClientPage } from '@/lib/client-pages';
import { CHATGPT_LISTING_URL, hubMcpConnectUrl } from '@/lib/site-links';

Object.assign(globalThis, { React });
const { ClientSetupSteps } = await import('./client-page');

test('each ChatGPT guide links to the selected app before the Corsair listing', async () => {
	for (const { slug, client } of clientPageParams()) {
		if (client !== 'chatgpt') continue;
		const page = await getClientPage(slug, client);
		assert.ok(page);
		const html = renderToStaticMarkup(
			React.createElement(ClientSetupSteps, page),
		);
		const links = [...html.matchAll(/href="([^"]+)"/g)].map((match) =>
			match[1].replaceAll('&amp;', '&'),
		);
		const connect = links.indexOf(hubMcpConnectUrl(slug));
		assert.ok(connect >= 0, slug);
		assert.ok(links.indexOf(CHATGPT_LISTING_URL) > connect, slug);
	}
});
