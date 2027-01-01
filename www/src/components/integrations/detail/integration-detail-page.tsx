import { WorksWithSection } from '@/components/integrations/combo/works-with-section';
import { IntegrationDetailHero } from '@/components/integrations/detail/integration-detail-hero';
import { IntegrationFactsSection } from '@/components/integrations/detail/integration-facts-section';
import { IntegrationFaqSection } from '@/components/integrations/detail/integration-faq-section';
import { IntegrationMcpSetup } from '@/components/integrations/detail/integration-mcp-setup';
import { IntegrationToolsSection } from '@/components/integrations/detail/integration-tools-section';
import { IntegrationUseCasesSection } from '@/components/integrations/detail/integration-use-cases-section';
import { ReadingFrame } from '@/components/site/reading/reading-frame';
import type { ReadingTocItem } from '@/components/site/reading/reading-toc';
import { APP_FAQS } from '@/data/app-faqs';
import { clientPagesFor, getClientPage } from '@/lib/client-pages';
import { getWorksWith } from '@/lib/combined-integrations';
import { connectFacts } from '@/lib/connect-facts';
import type { ConnectMethod } from '@/lib/connect-method';
import { permissionsAnswer } from '@/lib/connect-method';
import { integrationAsks } from '@/lib/integration-asks';
import {
	countActions,
	limitCapabilityGroups,
	orderCapabilityGroups,
	visibleTriggerGroups,
} from '@/lib/integration-capabilities';
import type { IntegrationDetailData } from '@/lib/integration-page.types';
import {
	buildIntegrationJsonLd,
	countToolsByRisk,
	escapeJsonLd,
	integrationMcpFaqs,
	pageFaqs,
} from '@/lib/integration-seo';
import { featuredOperationIds, useCasesForApp } from '@/lib/use-cases';

// Covers all but the ~3% of apps with the largest APIs; those link to their docs
// for the rest, so no page grows with its operation count.
const MAX_TOOLS_ON_PAGE = 300;

// Order: how to connect first, what to know before you do, then what the app
// can do (prompts, then every tool), then related apps and questions.
/** Operations the app's client guides use, as featured fallbacks. */
async function guideOperationIds(appId: string): Promise<string[]> {
	const guide = clientPagesFor(appId)[0];
	if (!guide) return [];
	const page = await getClientPage(appId, guide.client);
	return page ? Object.keys(page.app.tools) : [];
}

export async function IntegrationDetailPage({
	integration,
	connectMethod,
}: {
	integration: IntegrationDetailData;
	connectMethod: ConnectMethod | null;
}) {
	// The catalog's "Do I need API keys?" answer is built from a static list of sign-in apps, which can say one
	// click for an app whose sign-in is off in production. Hub's answer replaces it when there is one.
	const permissions = permissionsAnswer(
		connectMethod,
		integration.displayName,
		integration.authTypes,
	);
	const catalogFaqs = permissions
		? integration.faqs.map((faq) =>
				faq.id === 'permissions' ? { ...faq, answer: permissions } : faq,
			)
		: integration.faqs;
	const faqs = pageFaqs([
		...(APP_FAQS[integration.id] ?? []),
		...catalogFaqs,
		...integrationMcpFaqs(
			integration.id,
			integration.displayName,
			countToolsByRisk(integration.operations),
		),
	]);
	const jsonLd = buildIntegrationJsonLd({
		id: integration.id,
		displayName: integration.displayName,
		faqs,
	});
	const signInIds = integration.operations
		.flatMap((group) => group.actions)
		.filter((action) => action.needs === 'sign_in')
		.map((action) => action.id);
	// First rank wins: an op both lists name keeps its use-case place.
	const featured = Array.from(
		new Set([
			...featuredOperationIds(integration.id),
			...(await guideOperationIds(integration.id)),
			// The few a sign-in runs, before "Show all" hides them.
			...signInIds,
		]),
	);
	const allOperations = orderCapabilityGroups(integration.operations, featured);
	const operations = limitCapabilityGroups(allOperations, MAX_TOOLS_ON_PAGE);
	const triggers = orderCapabilityGroups(
		visibleTriggerGroups(integration.triggers),
	);

	const worksWith = await getWorksWith(integration.id);
	const hasUseCases =
		useCasesForApp(integration.id).length > 0 ||
		integrationAsks(integration.id).length > 0;
	const toolTotal = countActions(allOperations);
	const triggerTotal = countActions(triggers);
	const toc: ReadingTocItem[] = [
		{ id: 'connect', label: 'Setup' },
		...(connectFacts(integration.id).length
			? [{ id: 'before-you-connect', label: 'What to know' }]
			: []),
		...(hasUseCases ? [{ id: 'use-cases', label: 'Prompts' }] : []),
		...(toolTotal + triggerTotal > 0
			? [{ id: 'tools', label: 'Tools', count: toolTotal }]
			: []),
		...(worksWith.length ? [{ id: 'works-with', label: 'Works with' }] : []),
		...(faqs.length ? [{ id: 'faq', label: 'FAQ' }] : []),
	];

	return (
		<main>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(JSON.stringify(jsonLd)),
				}}
			/>
			<ReadingFrame
				toc={toc}
				head={
					<IntegrationDetailHero
						integration={{
							...integration,
							// Match the Triggers tab, which leaves out webhook plumbing.
							counts: {
								...integration.counts,
								webhooks: triggerTotal,
							},
						}}
						connectMethod={connectMethod}
					/>
				}
			>
				<IntegrationMcpSetup
					integration={integration}
					connectMethod={connectMethod}
				/>
				<IntegrationFactsSection
					integrationId={integration.id}
					displayName={integration.displayName}
				/>
				<IntegrationUseCasesSection
					integrationId={integration.id}
					displayName={integration.displayName}
				/>
				<IntegrationToolsSection
					pluginId={integration.id}
					displayName={integration.displayName}
					operations={operations}
					toolTotal={toolTotal}
					triggers={triggers}
				/>
				<WorksWithSection
					displayName={integration.displayName}
					items={worksWith}
				/>
				<IntegrationFaqSection
					displayName={integration.displayName}
					faqs={faqs}
				/>
			</ReadingFrame>
		</main>
	);
}
