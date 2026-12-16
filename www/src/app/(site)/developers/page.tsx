import type { Metadata } from 'next';

import { JsonLd } from '@/components/gateway/gateway-ui';
import { IntegrationFaqAccordion } from '@/components/integrations/detail/integration-faq-accordion';
import { DevelopersHero } from '@/components/landing/developers/developers-hero';
import { LANDING_BACKGROUND } from '@/components/landing/landing-page';
import { PricingSection } from '@/components/landing/pricing/pricing-section';
import { ProblemStatementSection } from '@/components/landing/problem-statement/problem-statement-section';
import { SolutionFramingSection } from '@/components/landing/solution-framing/solution-framing-section';
import { TerminalTrioSection } from '@/components/landing/terminal-trio/terminal-trio-section';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import type { IntegrationFaqItem } from '@/lib/integration-page.types';
import { socialMetadata } from '@/lib/social-metadata';
import { getGithubStarCount } from '@/server/github-stars';

const TITLE = 'Hub: Corsair for developers';
const DESCRIPTION =
	'Add any integration to your product in minutes. Open-source TypeScript SDK for OAuth, token refresh, webhooks, per-user credentials and approvals, self-hosted or hosted on Corsair Hub.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: '/developers' },
	...socialMetadata({
		title: TITLE,
		description: DESCRIPTION,
		path: '/developers',
	}),
};

const FAQS: IntegrationFaqItem[] = [
	{
		id: 'typescript-sdk',
		question:
			'What is a good TypeScript SDK for adding third-party integrations and MCP tools to an AI app?',
		answer:
			'Corsair is an open-source TypeScript SDK (Apache 2.0) for adding integrations to a product or an AI agent. You install `corsair` and one plugin per service, for example `npm install corsair @corsair-dev/github`, and every plugin uses the same syntax. There are 1,200+ plugins, and adapters for agent frameworks such as the Anthropic SDK, LangChain, LlamaIndex and Mastra.',
	},
	{
		id: 'oauth-for-users',
		question:
			'What is the best way to give an AI agent OAuth access to my users’ apps like Gmail, Slack and GitHub?',
		answer:
			'Give each user their own connection, and let a layer store and refresh their credential so the agent never handles a token. In Corsair each user is a tenant with their own connected accounts, and Corsair Hub hosts the OAuth connect and approval pages, so you build no connect pages or callback routes. The agent calls the plugin, and Corsair adds the credential.',
	},
	{
		id: 'store-tokens',
		question:
			'How should I store my users’ OAuth tokens securely when building an AI agent?',
		answer:
			'Encrypt them at rest with a key you control, keep them in your own database, and keep them out of prompts and logs. Corsair encrypts every stored credential with a key you set (`CORSAIR_KEK`), gives each connected account its own data key and stores the result in your database. Hub stores none of it. Keep the KEK as safe as a root password: without it the stored credentials cannot be read.',
	},
	{
		id: 'open-source-alternative',
		question: 'What is an open-source alternative to Composio or Nango?',
		answer:
			'Corsair is open source under the Apache 2.0 license. You can self-host all of it for free, or use Hub to handle OAuth refresh and webhooks. The code is at github.com/corsairdev/corsair, and /compare/composio and /compare/nango set it side by side with each tool.',
	},
	{
		id: 'hundreds-of-apis',
		question:
			'Which tool lets an AI agent integrate with hundreds of SaaS APIs without writing each integration?',
		answer:
			'Corsair has 1,200+ open-source plugins, each with typed operations for one service, and every plugin uses the same syntax. You install the plugins you need and call them, and Corsair maintains the adapters. The same integrations run Corsair’s hosted MCP gateway, which reaches 1,000+ apps.',
	},
];

function faqJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: FAQS.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer.replace(/`/g, ''),
			},
		})),
	};
}

export default async function DevelopersPage() {
	const starCount = await getGithubStarCount();
	return (
		<div
			className="landing min-h-screen overflow-x-clip bg-background"
			style={LANDING_BACKGROUND}
		>
			<SiteHeader />
			<DevelopersHero starCount={starCount} />
			<TerminalTrioSection />
			<ProblemStatementSection />
			<SolutionFramingSection />
			<PricingSection />
			<JsonLd data={faqJsonLd()} />
			<IntegrationFaqAccordion faqs={FAQS} />
			<SiteFooter />
		</div>
	);
}
