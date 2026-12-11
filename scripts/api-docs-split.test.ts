import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { ApiDocSection, DocsJson } from './api-docs-split.ts';
import {
	capTypeBlock,
	estimateHtmlBytes,
	fitsOnePage,
	groupSlug,
	headingAnchor,
	pageAnchors,
	planApiPages,
	shortSummary,
	syncPluginReferenceTab,
	textSize,
} from './api-docs-split.ts';
import { navInsertIndex } from './docs-nav-order.ts';

const section = (
	group: string,
	method: string,
	lines: number,
): ApiDocSection => ({
	group,
	method,
	text: Array.from({ length: lines }, (_, i) => `${method} ${i}`).join('\n'),
});

test('textSize counts lines and estimates the HTML', () => {
	assert.deepEqual(textSize('a\nb\nc'), { lines: 3, html: 6 });
	assert.deepEqual(textSize('é'), { lines: 1, html: 3 });
});

test('estimateHtmlBytes weighs tables, headings, accordions and code', () => {
	assert.equal(estimateHtmlBytes('plain'), 6);
	assert.equal(estimateHtmlBytes('## list'), 2_508);
	assert.equal(estimateHtmlBytes('<Accordion title="x">'), 4_322);
	assert.equal(estimateHtmlBytes('| `a` | `b` |'), 64);
	// Fence lines are free; a `text` line costs its bytes plus 43.
	assert.equal(estimateHtmlBytes('```text\nabcd\n```'), 48);
	// `ts` costs per highlighted token: await, f, (, ), ;
	assert.equal(estimateHtmlBytes('```ts\nawait f();\n```'), 750);
});

test('fitsOnePage checks both limits', () => {
	const text = 'x\n'.repeat(9);
	assert.equal(fitsOnePage(text, { maxLines: 10, maxHtmlBytes: 100 }), true);
	assert.equal(fitsOnePage(text, { maxLines: 9, maxHtmlBytes: 100 }), false);
	assert.equal(fitsOnePage(text, { maxLines: 10, maxHtmlBytes: 17 }), false);
});

test('one page per resource, in input order', () => {
	const pages = planApiPages(
		[
			section('accounts', 'create', 5),
			section('accounts', 'list', 5),
			section('paymentIntents', 'create', 5),
		],
		{ maxLines: 100, maxHtmlBytes: 1e6 },
	);
	assert.deepEqual(
		pages.map((p) => [p.slug, p.group, p.part, p.parts, p.sections.length]),
		[
			['accounts', 'accounts', 1, 1, 2],
			['payment-intents', 'paymentIntents', 1, 1, 1],
		],
	);
});

test('a resource over the limit is cut into parts at operation boundaries', () => {
	const pages = planApiPages(
		[
			section('ec2', 'a', 40),
			section('ec2', 'b', 40),
			section('ec2', 'c', 40),
			section('rds', 'd', 10),
		],
		{ maxLines: 90, maxHtmlBytes: 1e6 },
	);
	assert.deepEqual(
		pages.map((p) => [
			p.slug,
			p.part,
			p.parts,
			p.sections.map((s) => s.method),
		]),
		[
			['ec2-part-1', 1, 2, ['a', 'b']],
			['ec2-part-2', 2, 2, ['c']],
			['rds', 1, 1, ['d']],
		],
	);
});

test('an operation over the limit by itself gets its own part', () => {
	const pages = planApiPages(
		[
			section('files', 'small', 5),
			section('files', 'huge', 500),
			section('files', 'tail', 5),
		],
		{ maxLines: 50, maxHtmlBytes: 1e6 },
	);
	assert.deepEqual(
		pages.map((p) => p.sections.map((s) => s.method)),
		[['small'], ['huge'], ['tail']],
	);
});

test('the HTML limit cuts parts too', () => {
	const pages = planApiPages([section('a', 'x', 1), section('a', 'y', 1)], {
		maxLines: 1000,
		maxHtmlBytes: 4,
	});
	assert.equal(pages.length, 2);
});

test('slugs stay unique and never take the index name', () => {
	const pages = planApiPages(
		[
			section('fooBar', 'a', 1),
			section('foo_bar', 'b', 1),
			section('index', 'c', 1),
		],
		{ maxLines: 100, maxHtmlBytes: 1e6 },
	);
	assert.deepEqual(
		pages.map((p) => p.slug),
		['foo-bar', 'foo-bar-2', 'index-operations'],
	);
});

test('groupSlug turns resource keys into URL segments', () => {
	assert.equal(groupSlug('paymentIntents'), 'payment-intents');
	assert.equal(groupSlug('test_helpers'), 'test-helpers');
	assert.equal(groupSlug('ec2'), 'ec2');
	assert.equal(groupSlug('SQLDatabases'), 'sql-databases');
	assert.equal(groupSlug('__'), 'operations');
});

test('headingAnchor matches Mintlify heading ids', () => {
	// Live ids on docs.corsair.dev, 12-09.
	assert.equal(
		headingAnchor('redemptions.acceptMany'),
		'redemptions-acceptmany',
	);
	assert.equal(headingAnchor('publish_media'), 'publish_media');
	assert.equal(headingAnchor('create'), 'create');
	assert.equal(headingAnchor('Auto Dismissed'), 'auto-dismissed');
});

test('pageAnchors numbers repeated ids the way Mintlify does', () => {
	assert.deepEqual(pageAnchors(['list', 'get', 'list', 'List']), [
		'list',
		'get',
		'list-2',
		'list-3',
	]);
});

test('shortSummary keeps the first sentence and cuts long ones at a word', () => {
	assert.equal(shortSummary(undefined), '');
	assert.equal(shortSummary('Lists charges. Newest first.'), 'Lists charges.');
	assert.equal(
		shortSummary('Version 1.2 of the API'),
		'Version 1.2 of the API',
	);
	assert.equal(shortSummary('one two three four five', 12), 'one two…');
	assert.equal(
		shortSummary('Line one\n  continues here.'),
		'Line one continues here.',
	);
});

test('capTypeBlock leaves short types alone and cuts long ones at a line', () => {
	assert.equal(capTypeBlock('{\n  a: string\n}', 100), '{\n  a: string\n}');
	const long = Array.from({ length: 10 }, (_, i) => `line ${i}`).join('\n');
	assert.equal(
		capTypeBlock(long, 20),
		"line 0\nline 1\n… 8 more lines. The plugin package's TypeScript types have the full type.",
	);
	// One line over the limit is cut inside the line.
	assert.equal(
		capTypeBlock(`${'x'.repeat(30)}\nnext`, 10),
		"xxxxxxxxxx …\n… 1 more line. The plugin package's TypeScript types have the full type.",
	);
});

const navDoc = (): DocsJson => ({
	navigation: {
		tabs: [
			{ tab: 'Docs', groups: [{ group: 'Start', pages: ['introduction'] }] },
			{
				tab: 'Plugins',
				groups: [{ group: 'Plugins', pages: ['plugins/aws/api'] }],
			},
		],
	},
});

const ref = (api: string[], webhooks: string[] = []) => ({ api, webhooks });

test('syncPluginReferenceTab adds a hidden searchable tab after the other tabs', () => {
	const doc = navDoc();
	syncPluginReferenceTab(
		doc,
		'stripe',
		'Stripe',
		ref(['charges', 'invoices']),
		navInsertIndex,
	);
	syncPluginReferenceTab(
		doc,
		'aws',
		'AWS',
		ref(['ec2-part-1']),
		navInsertIndex,
	);
	assert.deepEqual(
		doc.navigation.tabs.map((t) => t.tab),
		['Docs', 'Plugins', 'AWS reference', 'Stripe reference'],
	);
	assert.deepEqual(doc.navigation.tabs[3], {
		tab: 'Stripe reference',
		hidden: true,
		searchable: true,
		anchors: [
			{
				anchor: 'Back to Stripe',
				icon: 'arrow-left',
				href: '/plugins/stripe/overview',
			},
			{
				anchor: 'Stripe reference',
				icon: 'book-open',
				groups: [
					{
						group: 'API',
						pages: [
							'plugins/stripe/api/charges',
							'plugins/stripe/api/invoices',
						],
					},
				],
			},
		],
	});
});

test('syncPluginReferenceTab puts webhook pages in their own group', () => {
	const doc = navDoc();
	syncPluginReferenceTab(
		doc,
		'github',
		'GitHub',
		ref(['repos'], ['branch', 'push']),
		navInsertIndex,
	);
	assert.deepEqual(doc.navigation.tabs[2]!.anchors![1]!.groups, [
		{ group: 'API', pages: ['plugins/github/api/repos'] },
		{
			group: 'Webhooks',
			pages: ['plugins/github/webhooks/branch', 'plugins/github/webhooks/push'],
		},
	]);
	// Webhooks alone still get the tab, and it is still found as the plugin's.
	syncPluginReferenceTab(
		doc,
		'github',
		'GitHub',
		ref([], ['push']),
		navInsertIndex,
	);
	assert.deepEqual(doc.navigation.tabs[2]!.anchors![1]!.groups, [
		{ group: 'Webhooks', pages: ['plugins/github/webhooks/push'] },
	]);
	assert.equal(doc.navigation.tabs.length, 3);
});

test('syncPluginReferenceTab replaces a plugin tab in place and removes it when unsplit', () => {
	const doc = navDoc();
	syncPluginReferenceTab(doc, 'aws', 'AWS', ref(['ec2']), navInsertIndex);
	syncPluginReferenceTab(
		doc,
		'stripe',
		'Stripe',
		ref(['charges']),
		navInsertIndex,
	);
	syncPluginReferenceTab(
		doc,
		'aws',
		'Amazon Web Services',
		ref(['ec2', 's3']),
		navInsertIndex,
	);
	assert.deepEqual(
		doc.navigation.tabs.map((t) => t.tab),
		['Docs', 'Plugins', 'Amazon Web Services reference', 'Stripe reference'],
	);
	syncPluginReferenceTab(doc, 'aws', 'AWS', ref([]), navInsertIndex);
	assert.deepEqual(
		doc.navigation.tabs.map((t) => t.tab),
		['Docs', 'Plugins', 'Stripe reference'],
	);
});

test('syncPluginReferenceTab replaces a tab written before the back link', () => {
	const doc = navDoc();
	doc.navigation.tabs.push({
		tab: 'AWS reference',
		hidden: true,
		searchable: true,
		groups: [{ group: 'API', pages: ['plugins/aws/api/ec2'] }],
	});
	syncPluginReferenceTab(doc, 'aws', 'AWS', ref(['ec2']), navInsertIndex);
	assert.equal(doc.navigation.tabs.length, 3);
	assert.equal(doc.navigation.tabs[2]!.groups, undefined);
	assert.equal(doc.navigation.tabs[2]!.anchors![0]!.anchor, 'Back to AWS');
});

test('syncPluginReferenceTab leaves a hidden tab with other pages alone', () => {
	const doc = navDoc();
	doc.navigation.tabs.push({
		tab: 'Internal',
		hidden: true,
		groups: [{ group: 'x', pages: ['plugins/aws/api/old', 'hub/setup'] }],
	});
	syncPluginReferenceTab(doc, 'aws', 'AWS', ref([]), navInsertIndex);
	assert.equal(doc.navigation.tabs.length, 3);
});
