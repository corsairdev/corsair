import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { countActions } from './integration-capabilities';
import type { IntegrationDetailData } from './integration-page.types';
import { countToolsByRisk, integrationMcpFaqs } from './integration-seo';
import { markSignInTools, signInTools, usableToolCount } from './sign-in-tools';

const group = (resource: string, label: string, ids: string[]) => ({
	resource,
	resourceLabel: label,
	actions: ids.map((id) => ({ id, label: id })),
});

const notes: IntegrationDetailData = {
	id: 'notes',
	displayName: 'Notes',
	blurb: '',
	description: '',
	authTypes: ['api_key'],
	popularOperationIds: [],
	faqs: [],
	counts: { api: 4, webhooks: 0, db: 0 },
	operations: [
		group('mcp', 'Mcp', ['mcp.search', 'mcp.create']),
		group('notes', 'Notes', ['notes.list', 'notes.mine']),
	],
	triggers: [],
};

const needs = (app: IntegrationDetailData) =>
	Object.fromEntries(
		app.operations.flatMap((g) => g.actions.map((a) => [a.id, a.needs])),
	);

describe('signInTools', () => {
	it('knows the apps whose sign-in runs other tools than a key, and no other app', () => {
		assert.ok(signInTools('garmin')?.includes('summaries.list'));
		assert.ok(!signInTools('garmin')?.includes('activities.get'));
		assert.equal(signInTools('github'), undefined);
		assert.equal(signInTools('constructor'), undefined);
	});
});

describe('markSignInTools', () => {
	const tools = ['mcp.search', 'mcp.create', 'notes.mine'];
	const both = { signInOn: true, needsKey: true };

	it('marks each tool with the way it needs, inside one group too', () => {
		const app = markSignInTools(notes, tools, both);
		assert.deepEqual(needs(app), {
			'mcp.search': 'sign_in',
			'mcp.create': 'sign_in',
			'notes.list': 'key',
			'notes.mine': 'sign_in',
		});
		assert.equal(app.counts.api, 4);
	});

	it('names the group of sign-in tools Tools, and leaves an app that manages MCP servers alone', () => {
		const labels = (app: IntegrationDetailData) =>
			app.operations.map((g) => g.resourceLabel);
		assert.deepEqual(labels(markSignInTools(notes, tools, both)), [
			'Tools',
			'Notes',
		]);
		assert.deepEqual(labels(markSignInTools(notes, ['notes.mine'], both)), [
			'Mcp',
			'Notes',
		]);
	});

	it("asks for no key where the other tools run on Corsair's account", () => {
		const app = markSignInTools(notes, tools, { ...both, needsKey: false });
		assert.equal(needs(app)['mcp.search'], 'sign_in');
		assert.equal(needs(app)['notes.list'], undefined);
	});

	it('leaves out what nobody can run while the sign-in is off, in every count', () => {
		const app = markSignInTools(notes, tools, { ...both, signInOn: false });
		assert.deepEqual(needs(app), { 'notes.list': undefined });
		assert.equal(app.counts.api, 1);
		assert.equal(countActions(app.operations), 1);
		const [exists] = integrationMcpFaqs(
			app.id,
			app.displayName,
			countToolsByRisk(app.operations),
		);
		assert.match(exists?.answer ?? '', /with 1 Notes operation:/);
	});
});

describe('usableToolCount', () => {
	it("counts a card's sign-in tools only while the sign-in is on", () => {
		const bySignIn = signInTools('garmin')?.length ?? 0;
		assert.ok(bySignIn > 0);
		assert.equal(usableToolCount('garmin', 30, true), 30);
		assert.equal(usableToolCount('garmin', 30, false), 30 - bySignIn);
		assert.equal(usableToolCount('github', 30, false), 30);
	});
});
