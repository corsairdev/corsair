import { integrationMetaDescription } from '@/lib/integration-seo';
import { MCP_URL } from '@/lib/site-links';

import type { IgData } from './data';

const SITE = 'https://corsair.dev';
const plain = (s: string) => s.replace(/`/g, '');

/**
 * The page's structured data as it would ship at /integrations/<id>:
 * the app, the breadcrumb trail, the questions and the connect steps.
 */
export function integrationJsonLd(d: IgData) {
	const url = `${SITE}/integrations/${d.id}`;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'SoftwareApplication',
				'@id': `${url}#app`,
				name: `${d.mcpName} server by Corsair`,
				url,
				description: integrationMetaDescription(d.name, d.counts.api),
				applicationCategory: 'DeveloperApplication',
				applicationSubCategory: 'MCP server',
				operatingSystem: 'Web',
				image: `${SITE}/plugin-icons/${d.id}?format=png`,
				featureList: d.groups
					.slice(0, 8)
					.map((g) => `${g.label}: ${g.ops.length} operations`),
				publisher: { '@type': 'Organization', name: 'Corsair', url: SITE },
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
					{
						'@type': 'ListItem',
						position: 2,
						name: 'Integrations',
						item: `${SITE}/integrations`,
					},
					{ '@type': 'ListItem', position: 3, name: d.name, item: url },
				],
			},
			{
				'@type': 'FAQPage',
				mainEntity: d.faqs.map((f) => ({
					'@type': 'Question',
					name: plain(f.question),
					acceptedAnswer: { '@type': 'Answer', text: plain(f.answer) },
				})),
			},
			{
				'@type': 'HowTo',
				name: `Connect ${d.name} to Claude, ChatGPT, Cursor or Codex`,
				totalTime: 'PT2M',
				step: [
					{
						'@type': 'HowToStep',
						position: 1,
						name: `Connect ${d.name} in Corsair`,
						text: `Sign in to Corsair and connect ${d.name} (${d.authLabel}). Corsair keeps the credential; your agent never sees it.`,
					},
					{
						'@type': 'HowToStep',
						position: 2,
						name: 'Add the Corsair MCP server to your client',
						text: `Add ${MCP_URL} as a remote MCP server in Claude, ChatGPT, Cursor, Codex or Claude Code.`,
					},
					{
						'@type': 'HowToStep',
						position: 3,
						name: 'Sign in and allow',
						text: 'Your client opens Corsair. Sign in and allow the link, which sets what runs and what waits for your OK.',
					},
					{
						'@type': 'HowToStep',
						position: 4,
						name: `Ask for something in ${d.name}`,
						text:
							d.asks[0]?.ask ?? `Ask your agent to do something in ${d.name}.`,
					},
				],
			},
		],
	};
}

/** Safe inside a <script> tag. */
export function jsonLdString(value: unknown) {
	return JSON.stringify(value)
		.replace(/&/g, '\\u0026')
		.replace(/</g, '\\u003c')
		.replace(/>/g, '\\u003e');
}
