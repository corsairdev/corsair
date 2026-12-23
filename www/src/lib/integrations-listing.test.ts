import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { IntegrationListItem } from '@/lib/integrations-listing';
import {
	INTEGRATIONS_PAGE_SIZE,
	integrationsPageCount,
	integrationsPageItems,
	integrationsPagePath,
	orderIntegrations,
	parseIntegrationsPage,
	toListItem,
} from '@/lib/integrations-listing';
import { categoryOf } from '@/lib/plugin-categories';
import { POPULAR_INTEGRATION_IDS } from '@/lib/popular-integrations';
import { catalogFileIntegrations } from '@/server/catalog-file-integrations';

// tsx compiles the components with the classic JSX runtime (the Next tsconfig
// has jsx: preserve), so React must be global before they load.
Object.assign(globalThis, { React });
const { IntegrationsGrid } = await import(
	'@/components/integrations/integrations-grid'
);

const catalog = await catalogFileIntegrations();
const listed = orderIntegrations(
	catalog.map((entry) => toListItem(entry, categoryOf(entry.id))),
);

/** The catalog `times` over, each copy with its own ids, as the list will be. */
function grown(times: number): IntegrationListItem[] {
	const items = Array.from({ length: times }, (_, copy) =>
		listed.map((item) =>
			copy === 0
				? item
				: {
						...item,
						id: `${item.id}${copy}`,
						displayName: `${item.displayName} ${copy}`,
						npmPackageName: `${item.npmPackageName}${copy}`,
					},
		),
	).flat();
	return orderIntegrations(items);
}

/** The pager a page renders, without its cards (they need Next's image loader). */
function pagerLinks(total: number, page: number): string[] {
	const html = renderToStaticMarkup(
		React.createElement(IntegrationsGrid, {
			items: [],
			page,
			pageCount: integrationsPageCount(total),
			total,
		}),
	);
	return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

test('the checked-in catalog spans more than one page', () => {
	assert.ok(listed.length > INTEGRATIONS_PAGE_SIZE, String(listed.length));
});

test('no page holds more than a page of apps, now or at 2x and 10x the apps', () => {
	for (const times of [1, 2, 10]) {
		const ordered = grown(times);
		const pages = integrationsPageCount(ordered.length);
		let shown = 0;
		for (let page = 1; page <= pages; page += 1) {
			const items = integrationsPageItems(ordered, page);
			assert.ok(items.length > 0, `${times}x, page ${page} is empty`);
			assert.ok(items.length <= INTEGRATIONS_PAGE_SIZE);
			shown += items.length;
		}
		assert.equal(shown, ordered.length, `${times}x: every app is on a page`);
		assert.deepEqual(integrationsPageItems(ordered, pages + 1), []);
	}
});

test('every app is on exactly one page', () => {
	const pages = integrationsPageCount(listed.length);
	const seen = new Map<string, number>();
	for (let page = 1; page <= pages; page += 1) {
		for (const { id } of integrationsPageItems(listed, page)) {
			assert.ok(!seen.has(id), `${id} is on pages ${seen.get(id)} and ${page}`);
			seen.set(id, page);
		}
	}
	assert.equal(seen.size, listed.length);
});

test('each page links every other page with a plain link', () => {
	const pages = integrationsPageCount(listed.length);
	for (let page = 1; page <= pages; page += 1) {
		const links = pagerLinks(listed.length, page);
		for (let other = 1; other <= pages; other += 1) {
			if (other === page) continue;
			assert.ok(
				links.includes(integrationsPagePath(other)),
				`page ${page} links page ${other}`,
			);
		}
		// The current page is marked, not linked.
		assert.ok(!links.includes(integrationsPagePath(page)), `page ${page}`);
	}
	assert.deepEqual(pagerLinks(INTEGRATIONS_PAGE_SIZE, 1), []);
});

test('page 1 starts with the popular apps, in their set order', () => {
	const first = integrationsPageItems(listed, 1).map((item) => item.id);
	const popular = POPULAR_INTEGRATION_IDS.filter((id) =>
		listed.some((item) => item.id === id),
	);
	assert.deepEqual(first.slice(0, popular.length), popular);
	assert.ok(first.length <= INTEGRATIONS_PAGE_SIZE);
});

test('page addresses: /integrations, then /integrations/page/<n>', () => {
	assert.equal(integrationsPagePath(1), '/integrations');
	assert.equal(integrationsPagePath(3), '/integrations/page/3');
	assert.equal(parseIntegrationsPage('2'), 2);
	for (const bad of ['0', '02', '-1', '1.5', 'two', '', '9999999']) {
		assert.equal(parseIntegrationsPage(bad), null, bad);
	}
	assert.equal(integrationsPageCount(0), 1);
	assert.equal(integrationsPageCount(INTEGRATIONS_PAGE_SIZE), 1);
	assert.equal(integrationsPageCount(INTEGRATIONS_PAGE_SIZE + 1), 2);
});

test('no app id is "page", which the paged route takes', () => {
	assert.ok(!listed.some((item) => item.id === 'page'));
});
