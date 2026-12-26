import type { Metadata } from 'next';

import { IntegrationsListPage } from '@/components/integrations/integrations-list-page';

export const metadata: Metadata = {
	title: '1,000+ MCP integrations for Claude and ChatGPT',
	description:
		'Browse 1,000+ typed Corsair integrations for AI agents — OAuth, webhooks, MCP, and local DB sync for Gmail, Slack, GitHub, Notion, and more.',
	alternates: {
		canonical: '/integrations',
	},
	openGraph: {
		title: 'Corsair Integrations — Plug every app into your agents',
		description:
			'Browse 1,000+ typed Corsair integrations for AI agents — OAuth, webhooks, MCP, and local DB sync.',
		url: 'https://corsair.dev/integrations',
	},
};

export default function IntegrationsPage() {
	return <IntegrationsListPage page={1} />;
}
