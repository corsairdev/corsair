import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';

import { APP_FAQS } from '@/data/app-faqs';
import type { IntegrationCapabilityGroup } from './integration-page.types';
import {
	buildIntegrationJsonLd,
	countToolsByRisk,
	escapeJsonLd,
	integrationApprovalSummary,
	integrationAuthSummary,
	integrationMcpFaqs,
	integrationMetaDescription,
	integrationMetaTitle,
	pageFaqs,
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

describe('integrationAuthSummary', () => {
	it('leads with the default auth type and mentions the alternative', () => {
		assert.match(
			integrationAuthSummary('Gmail', ['oauth_2']),
			/^Sign in to Gmail once/,
		);
		assert.match(
			integrationAuthSummary('Zoom', ['oauth_2', 'api_key']),
			/^Sign in to Zoom or add an API key/,
		);
		assert.match(
			integrationAuthSummary('Linear', ['api_key', 'oauth_2']),
			/^Add your Linear API key or sign in with OAuth/,
		);
		assert.match(
			integrationAuthSummary('Stripe', ['api_key']),
			/^Add your Stripe API key once/,
		);
		assert.match(
			integrationAuthSummary('Telegram', ['bot_token', 'api_key', 'oauth_2']),
			/^Add your Telegram bot token/,
		);
		assert.match(
			integrationAuthSummary('Webvizio', []),
			/^Add your Webvizio API key/,
		);
	});
});

describe('integrationApprovalSummary', () => {
	it('says how many destructive operations wait for approval', () => {
		const text = integrationApprovalSummary(
			'gmail',
			'Gmail',
			countToolsByRisk(gmailOps),
		);
		assert.match(
			text,
			/Cautious and Gmail's 1 destructive operation waits for your approval/,
		);
	});

	it('handles apps with no destructive operations', () => {
		const text = integrationApprovalSummary('weather', 'Weather', {
			read: 4,
			write: 1,
			destructive: 0,
		});
		assert.match(text, /None of Weather's operations are destructive/);
		assert.match(text, /each of its 1 write,/);
	});
});

describe('read-only apps', () => {
	it('skip the write-approval clause when there are no writes', () => {
		const risk = { read: 2, write: 0, destructive: 0 };
		const text = integrationApprovalSummary('webvizio', 'Webvizio', risk);
		assert.equal(
			text,
			'Every Webvizio operation only reads data, so it runs right away in every mode.',
		);
		assert.doesNotMatch(text, /0 writes/);
		assert.match(
			integrationMcpFaqs('webvizio', 'Webvizio', risk)[2].answer,
			/no changes to approve/,
		);
	});
});

describe('integrationMcpFaqs', () => {
	it('adds client and approval questions with app-specific answers', () => {
		const faqs = integrationMcpFaqs(
			'gmail',
			'Gmail',
			countToolsByRisk(gmailOps),
		);
		assert.deepEqual(
			faqs.map((faq) => faq.id),
			['mcp-exists', 'mcp-clients', 'mcp-approval', 'mcp-duet', 'mcp-accounts'],
		);
		assert.match(
			faqs[0].answer,
			/5 Gmail operations: 2 reads, 2 writes and 1 destructive operation\./,
		);
		assert.equal(
			faqs[1].question,
			'How do I connect Gmail to Claude, ChatGPT or Cursor?',
		);
		assert.match(faqs[1].answer, /mcp\.corsair\.dev\/mcp/);
		assert.match(faqs[1].answer, /Plugins or Customize > Connectors/);
		assert.doesNotMatch(faqs[1].answer, /read tools only/);
		assert.match(faqs[2].answer, /1 destructive Gmail operation\./);
		assert.equal(faqs[3].question, 'Can I use Gmail in Claude Duet?');
		assert.match(faqs[3].answer, /mcp\.corsair\.dev\/mcp/);
		assert.match(faqs[3].answer, /Plugins or Customize > Connectors/);
		assert.match(faqs[3].answer, /connect Gmail/);
		assert.match(faqs[4].answer, /up to five Gmail accounts/);
	});
});

describe('buildIntegrationJsonLd', () => {
	it('builds a breadcrumb and an FAQPage without backticks', () => {
		const json = buildIntegrationJsonLd({
			id: 'gmail',
			displayName: 'Gmail',
			faqs: [
				{ id: 'a', question: 'Is `send` gated?', answer: 'Use `Strict`.' },
			],
		});
		const [breadcrumb, faq] = json['@graph'];
		assert.equal(breadcrumb['@type'], 'BreadcrumbList');
		assert.equal(faq['@type'], 'FAQPage');
		assert.deepEqual(faq.mainEntity, [
			{
				'@type': 'Question',
				name: 'Is send gated?',
				acceptedAnswer: { '@type': 'Answer', text: 'Use Strict.' },
			},
		]);
	});

	it('leaves out the FAQPage when there are no FAQs', () => {
		const json = buildIntegrationJsonLd({
			id: 'x',
			displayName: 'X',
			faqs: [],
		});
		assert.equal(json['@graph'].length, 1);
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

describe('pageFaqs', () => {
	it('drops questions another section answers and keeps the rest', () => {
		const questions = [
			'How do I set up the Stripe integration?',
			'Do I need special permissions or API keys for Stripe in Corsair?',
			'Can I use Stripe with other apps in the same workflow?',
			'What can an agent do with Stripe through Corsair?',
			'What does Stripe cost on Corsair?',
			'What if the Stripe API changes?',
			'Does Corsair see my data?',
			'Is there a Stripe MCP server I can use with Claude or Cursor?',
			'How do I connect Stripe to Claude, ChatGPT or Cursor?',
			'Can I make the agent ask before it changes anything in Stripe?',
			'Can I use Stripe in Claude Duet?',
			'Can I connect more than one Stripe account?',
		];
		assert.deepEqual(
			pageFaqs(questions.map((question) => ({ question }))).map(
				(faq) => faq.question,
			),
			[
				'Do I need special permissions or API keys for Stripe in Corsair?',
				'What does Stripe cost on Corsair?',
				'Does Corsair see my data?',
				'Is there a Stripe MCP server I can use with Claude or Cursor?',
				'Can I make the agent ask before it changes anything in Stripe?',
				'Can I connect more than one Stripe account?',
			],
		);
	});
});

describe('APP_FAQS', () => {
	it('keeps every question on the page, under the id of a real app', () => {
		for (const [id, faqs] of Object.entries(APP_FAQS)) {
			assert.ok(
				existsSync(
					new URL(`../../../explorer/data/plugins/${id}.json`, import.meta.url),
				),
				id,
			);
			assert.deepEqual(pageFaqs(faqs), faqs);
			const ids = [
				...faqs,
				...integrationMcpFaqs('x', 'X', {
					read: 0,
					write: 0,
					destructive: 0,
				}),
			].map((f) => f.id);
			assert.equal(new Set(ids).size, ids.length, id);
		}
	});
});
