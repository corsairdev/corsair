import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import type { IntegrationCapabilityGroup } from './integration-page.types';
import {
	countToolsByRisk,
	escapeJsonLd,
	integrationMetaDescription,
	integrationMetaTitle,
	withMcp,
} from './integration-seo';

const gmailOps: IntegrationCapabilityGroup[] = [
	{
		resource: 'messages',
		resourceLabel: 'Messages',
		actions: [
			{ id: 'messages.list', label: 'List', riskLevel: 'read' },
			{ id: 'messages.send', label: 'Send', riskLevel: 'write' },
			{ id: 'messages.delete', label: 'Delete', riskLevel: 'destructive' },
		],
	},
	{
		resource: 'labels',
		resourceLabel: 'Labels',
		actions: [
			{ id: 'labels.list', label: 'List', riskLevel: 'read' },
			{ id: 'labels.create', label: 'Create', riskLevel: 'write' },
		],
	},
];

describe('integrationMetaTitle', () => {
	it('leads with Fitbit for the fitbit page', () => {
		const title = integrationMetaTitle('Google Health (Fitbit)', 'fitbit');
		assert.equal(title, 'Fitbit MCP Server (Google Health) for AI Agents');
		assert.ok(title.length <= 50);
		assert.match(
			integrationMetaTitle('Google Health (Fitbit)'),
			/^Google Health/,
		);
	});

	it('names the clients when the title fits in 50 characters', () => {
		assert.equal(
			integrationMetaTitle('Gmail'),
			'Gmail MCP Server for Claude, ChatGPT & Cursor',
		);
	});

	it('falls back to shorter forms for long app names', () => {
		assert.equal(
			integrationMetaTitle('Google Calendar'),
			'Google Calendar MCP Server for AI Agents',
		);
		const longName = 'Accredible Certificates Suite';
		assert.equal(integrationMetaTitle(longName), `${longName} MCP Server`);
	});

	it('never exceeds 50 characters for names up to 37 characters', () => {
		for (const name of ['Linear', 'Notion', 'Microsoft Dynamics 365']) {
			assert.ok(integrationMetaTitle(name).length <= 50, name);
		}
	});
});

describe('integrationMetaDescription', () => {
	it('says an app needs no key, within the length a search result shows', () => {
		for (const name of [
			'Wikipedia',
			'Hacker News',
			'Internet Archive',
			'npm',
		]) {
			const text = integrationMetaDescription(name, 38, 'no_key');
			assert.match(text, /free with no key/);
			assert.ok(text.length <= 160, `${name}: ${text.length}`);
		}
	});

	it('stays within 160 characters and mentions the operation count', () => {
		for (const name of ['Gmail', 'Accredible Certificates Suite']) {
			const text = integrationMetaDescription(name, 23);
			assert.ok(text.length <= 160, `${name}: ${text.length}`);
			assert.match(text, /Corsair's MCP server/);
		}
		assert.match(
			integrationMetaDescription('Gmail', 23),
			/23 Gmail operations/,
		);
		assert.match(integrationMetaDescription('Gmail', 1), /1 Gmail operation,/);
	});
});

describe('countToolsByRisk', () => {
	it('counts actions by risk level, treating unlabeled ones as writes', () => {
		assert.deepEqual(countToolsByRisk(gmailOps), {
			read: 2,
			write: 2,
			destructive: 1,
		});
		const unlabeled: IntegrationCapabilityGroup[] = [
			{
				resource: 'x',
				resourceLabel: 'X',
				actions: [{ id: 'x.run', label: 'Run' }],
			},
		];
		assert.deepEqual(countToolsByRisk(unlabeled), {
			read: 0,
			write: 1,
			destructive: 0,
		});
		assert.deepEqual(countToolsByRisk([]), {
			read: 0,
			write: 0,
			destructive: 0,
		});
	});
});

describe('escapeJsonLd', () => {
	it('escapes characters that could close the script tag', () => {
		const out = escapeJsonLd(JSON.stringify({ text: '</script>&' }));
		assert.equal(/[<>&]/.test(out), false);
		assert.deepEqual(JSON.parse(out), { text: '</script>&' });
	});
});

describe('withMcp', () => {
	it('adds MCP once, even for names that already end in it', () => {
		assert.equal(withMcp('Gmail'), 'Gmail MCP');
		assert.equal(withMcp('Tavily MCP'), 'Tavily MCP');
		assert.equal(
			integrationMetaTitle('Tavily MCP'),
			'Tavily MCP Server for Claude, ChatGPT & Cursor',
		);
		assert.equal(withMcp('McpHub'), 'McpHub MCP');
	});
});
