import assert from 'node:assert/strict';
import { test } from 'node:test';
import { APP_FAQS } from '@/data/app-faqs';
import type { ConnectMethod } from '@/lib/connect-method';
import catalog from '../catalog/catalog.json';
import { appQuestions } from './app-questions';

const app = {
	id: 'stripe',
	name: 'Stripe',
	auth: 'API key',
	authTypes: ['api_key'],
	groups: [{ resource: 'charges', resourceLabel: 'Charges', actions: [] }],
	risk: { read: 2, write: 3, destructive: 1 },
	managed: false,
	sdkOnly: false,
};
const signIn = (method: ConnectMethod | null) => ({ method, line: 'A line.' });
const answers = (method: ConnectMethod | null, risk = app.risk) =>
	Object.fromEntries(
		Object.values(appQuestions({ ...app, risk }, signIn(method))).flat(),
	);

// Google ranks the app pages for these. Do not reword them.
const ranked = [
	'Is there a Stripe MCP server I can use with Claude or Cursor?',
	'Do I need special permissions or API keys for Stripe in Corsair?',
	'What does Stripe cost on Corsair?',
	'Does Corsair see my data?',
	'Can I make the agent ask before it changes anything in Stripe?',
	'Can I connect more than one Stripe account?',
];

test('the page has the questions people search for, word for word', () => {
	const topics = appQuestions(app, signIn('one_click'));
	const all = Object.values(topics)
		.flat()
		.map(([question]) => question);
	assert.equal(all[0], ranked[0]);
	for (const question of ranked) assert.ok(all.includes(question), question);
	assert.equal(new Set(all).size, all.length);
	for (const [topic, list] of Object.entries(topics))
		assert.ok(list.length > 1, topic + ' has one question');
});

test('an app with its own questions shows them before the others', () => {
	const { General } = appQuestions(
		{ ...app, id: 'github' },
		signIn('one_click'),
	);
	assert.equal(General[0][0], 'Does GitHub have an official MCP server?');
});

test('the numbers and the rule fit the app', () => {
	const own = answers('one_click');
	assert.match(
		own[ranked[0]],
		/6 Stripe operations: 2 reads, 3 writes and 1 destructive operation\./,
	);
	assert.match(own[ranked[4]], /only the 1 destructive Stripe operation waits/);
	assert.match(own[ranked[4]], /New links start on Open/);
	const reads = answers('one_click', { read: 4, write: 0, destructive: 0 });
	assert.match(reads[ranked[4]], /nothing to approve today/);
});

test('an app on our own account asks for no account of yours', () => {
	assert.match(
		answers('corsair_account')[ranked[2]],
		/^Each Stripe call uses Corsair credits/,
	);
	const free = answers('corsair_account_free');
	assert.match(free[ranked[2]], /^Stripe calls are free/);
	assert.match(free[ranked[3]], /stores no Stripe sign-in of yours/);
	assert.match(free[ranked[5]], /^You need none/);
});

test('an app that needs no key never speaks of your account', () => {
	for (const method of ['no_key', 'contact', 'nothing'] as const) {
		const open = answers(method);
		assert.match(open[ranked[1]], /^No\./, method);
		assert.match(open[ranked[2]], /^Stripe needs no account/, method);
		assert.match(open[ranked[3]], /^Corsair needs no Stripe sign-in/, method);
		assert.match(open[ranked[5]], /^You need none/, method);
	}
	assert.match(answers('contact')[ranked[3]], /contact address/);
	assert.match(answers('key_optional')[ranked[1]], /^Not for public data/);
});

test('without an answer from Hub, the page makes no promise', () => {
	assert.equal(answers(null)[ranked[1]], 'A line.');
});

test('an app for the SDK only has no questions about the MCP server', () => {
	const all = appQuestions({ ...app, sdkOnly: true }, signIn('api_key'));
	assert.doesNotMatch(JSON.stringify(all), /MCP/);
});

test('every written question belongs to an app in the catalog', () => {
	const ids = new Set(catalog.apps.map(({ id }) => id));
	for (const id of Object.keys(APP_FAQS)) assert.ok(ids.has(id), id);
});

test('the answer about approval says what Open does in this app', () => {
	const ask = (id: string) =>
		appQuestions({ ...app, id }, signIn('one_click')).Security[0][1];
	assert.match(ask('gmail'), /Open, which almost never asks/);
	assert.match(ask('hlrlookup'), /these wait there too/);
	assert.match(ask('youtube'), /^It always asks/);
});
