import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { DocsTab } from './api-docs-split.ts';
import {
	groupPluginsTabByCategory,
	navEntrySortKey,
	navInsertIndex,
	placePluginInCategory,
} from './docs-nav-order.ts';

test('a sorted list: the new key goes at its alphabetical place', () => {
	assert.equal(navInsertIndex(['Airtable', 'Box', 'Zoom'], 'Calendly'), 2);
	assert.equal(navInsertIndex(['Box', 'Zoom'], 'Airtable'), 0);
	assert.equal(navInsertIndex(['Airtable', 'Box'], 'Zoom'), 2);
	assert.equal(navInsertIndex([], 'Box'), 0);
});

test('a stray larger entry early on does not pull the new key back', () => {
	// docs.json 11-19: Cert Spotter renamed in place to "SSLMate Cert Spotter"
	// among the C's; Monday MCP then landed before it.
	const keys = [
		'Calendly',
		'SSLMate Cert Spotter',
		'Chargebee',
		'Linear',
		'Notion',
		'Zoom',
	];
	assert.equal(navInsertIndex(keys, 'Monday MCP'), 4);
});

test('a stray smaller entry late on does not push the new key forward', () => {
	// 2Captcha is filed under T (twocaptcha) on main.
	const keys = [
		'Box',
		'Linear',
		'Notion',
		'Todoist',
		'2Captcha',
		'Twilio',
		'Zoom',
	];
	assert.equal(navInsertIndex(keys, 'Monday MCP'), 2);
});

test('compares case-insensitively and numbers naturally', () => {
	assert.equal(navInsertIndex(['airtable', 'Box'], 'Asana'), 1);
	assert.equal(navInsertIndex(['Plugin 2', 'Plugin 10'], 'Plugin 3'), 1);
});

const categories = [
	{ id: 'chat', label: 'Chat and messaging' },
	{ id: 'crm', label: 'Sales and CRM' },
	{ id: 'other', label: 'Other' },
];

const plugin = (id: string, group: string) => ({
	group,
	pages: [`plugins/${id}/overview`, `plugins/${id}/api`],
});

function legacyTab(): DocsTab {
	return {
		tab: 'Plugins',
		groups: [
			{ group: 'Overview', pages: ['guides/plugins'] },
			{
				group: 'Plugins',
				pages: [
					plugin('hubspot', 'HubSpot'),
					plugin('slack', 'Slack'),
					'plugins/zzz/overview',
					plugin('discord', 'Discord'),
				],
			},
		],
	};
}

const map: Record<string, string> = {
	hubspot: 'crm',
	slack: 'chat',
	discord: 'chat',
};

const names = (tab: DocsTab) =>
	(tab.anchors ?? []).map((a) => [
		a.anchor,
		(a.groups ?? []).flatMap((g) => g.pages.map(navEntrySortKey)),
	]);

test('a legacy Plugins tab becomes Overview plus one anchor per category, in category order', () => {
	const tab = legacyTab();
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	assert.equal(tab.groups, undefined);
	assert.deepEqual(names(tab), [
		['Overview', ['guides/plugins']],
		['Chat and messaging', ['Discord', 'Slack']],
		['Sales and CRM', ['HubSpot']],
		// No category: under Other, sorted by plugin id for a one-page plugin.
		['Other', ['zzz']],
	]);
	assert.equal(tab.anchors?.[1]?.icon, 'comments');
});

test('a tab already in anchors is left alone', () => {
	const tab = legacyTab();
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	const before = JSON.stringify(tab);
	groupPluginsTabByCategory(tab, categories, () => 'crm');
	assert.equal(JSON.stringify(tab), before);
});

test('a new plugin goes in its category at its alphabetical place', () => {
	const tab = legacyTab();
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	placePluginInCategory(
		tab,
		'intercom',
		plugin('intercom', 'Intercom'),
		'chat',
		categories,
	);
	assert.deepEqual(names(tab)[1], [
		'Chat and messaging',
		['Discord', 'Intercom', 'Slack'],
	]);
});

test('regenerating a plugin replaces its entry in place', () => {
	const tab = legacyTab();
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	const updated = {
		group: 'Slack',
		pages: [
			'plugins/slack/overview',
			'plugins/slack/api',
			'plugins/slack/webhooks',
		],
	};
	placePluginInCategory(tab, 'slack', updated, 'chat', categories);
	assert.deepEqual(tab.anchors?.[1]?.groups?.[0]?.pages[1], updated);
	assert.deepEqual(names(tab)[1], ['Chat and messaging', ['Discord', 'Slack']]);
});

test('a plugin whose category changed moves, and an emptied category goes away', () => {
	const tab = legacyTab();
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	placePluginInCategory(
		tab,
		'hubspot',
		plugin('hubspot', 'HubSpot'),
		'chat',
		categories,
	);
	assert.deepEqual(names(tab), [
		['Overview', ['guides/plugins']],
		['Chat and messaging', ['Discord', 'HubSpot', 'Slack']],
		['Other', ['zzz']],
	]);
});

test('a category with no anchor yet is added in category order', () => {
	const tab: DocsTab = {
		tab: 'Plugins',
		groups: [
			{ group: 'Overview', pages: ['guides/plugins'] },
			{ group: 'Plugins', pages: [plugin('slack', 'Slack')] },
		],
	};
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	placePluginInCategory(
		tab,
		'zzz',
		'plugins/zzz/overview',
		'other',
		categories,
	);
	placePluginInCategory(
		tab,
		'hubspot',
		plugin('hubspot', 'HubSpot'),
		'crm',
		categories,
	);
	assert.deepEqual(
		(tab.anchors ?? []).map((a) => a.anchor),
		['Overview', 'Chat and messaging', 'Sales and CRM', 'Other'],
	);
});

test('an unknown category goes under Other', () => {
	const tab = legacyTab();
	groupPluginsTabByCategory(tab, categories, (id) => map[id]);
	placePluginInCategory(
		tab,
		'acme',
		plugin('acme', 'Acme'),
		'nope',
		categories,
	);
	assert.deepEqual(names(tab).at(-1), ['Other', ['Acme', 'zzz']]);
});
