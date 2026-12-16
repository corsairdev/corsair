import type { Metadata } from 'next';
import type { FaqItem } from '@/components/gateway/gateway-ui';
import {
	Body,
	EndCta,
	Faq,
	GatewayLayout,
	H3,
	JsonLd,
	PageHero,
	pageJsonLd,
	Section,
	SITE_URL,
	textLink,
} from '@/components/gateway/gateway-ui';
import { catalogStats } from '@/lib/catalog-stats';
import { CLAIM_HREF, DOCS_URL } from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

export const dynamic = 'force-static';

const PATH = '/research/integrations';
const s = catalogStats();
const n = (x: number) => x.toLocaleString('en-US');
const pct = (x: number, of: number) =>
	`${((x / of) * 100).toFixed(1).replace(/\.0$/, '')}%`;
const asOf = new Date(s.generatedAt).toLocaleDateString('en-US', {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
	timeZone: 'UTC',
});

const TITLE = `What AI agents can do in ${n(s.apps)} apps: integration stats`;
const DESCRIPTION = `${n(s.operations)} API operations across ${n(s.apps)} apps: ${pct(s.risk.read, s.operations)} read, ${pct(s.risk.write, s.operations)} write, ${pct(s.risk.destructive, s.operations)} destructive. Counted from Corsair's open catalog.`;

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const FINDINGS = [
	`${n(s.apps)} apps expose ${n(s.operations)} API operations to an agent through Corsair, a median of ${n(s.medianOperations)} per app.`,
	`${pct(s.risk.read, s.operations)} of operations only read. ${pct(s.risk.write, s.operations)} write and ${pct(s.risk.destructive, s.operations)} are destructive, such as a delete.`,
	`${n(s.appsWithDestructive)} of ${n(s.apps)} apps (${pct(s.appsWithDestructive, s.apps)}) have at least one destructive operation.`,
	`${n(s.auth.apiKeyOnly)} apps sign in with an API key only, ${n(s.auth.oauthOnly)} with OAuth only, and ${n(s.auth.both)} accept both.`,
	`${n(s.appsWithWebhooks)} apps send webhooks, ${n(s.webhookEvents)} event types in all.`,
];

const FAQ: FaqItem[] = [
	{
		q: 'How many API actions can an AI agent take through Corsair?',
		a: `${n(s.operations)} operations across ${n(s.apps)} apps, as of ${asOf} (Corsair ${s.corsairVersion}).`,
	},
	{
		q: 'What share of agent actions are destructive?',
		a: `${pct(s.risk.destructive, s.operations)} of operations (${n(s.risk.destructive)}) are labeled destructive, and ${pct(s.appsWithDestructive, s.apps)} of apps have at least one.`,
	},
	{
		q: 'Who decides whether an operation is read, write or destructive?',
		a: "Corsair does. Each operation in a Corsair plugin carries a risk level, set in the plugin's code; the apps themselves don't publish one. Corsair uses the label for permissions, for example to ask a person before a destructive call.",
	},
	{
		q: 'Can I use this data?',
		a: 'Yes. The catalog is in the open-source corsair repository under Apache 2.0, in explorer/data/catalog.json. Please link to this page when you quote the numbers.',
	},
];

export default function ResearchIntegrationsPage() {
	const url = `${SITE_URL}${PATH}`;
	const dataset = {
		'@context': 'https://schema.org',
		'@type': 'Dataset',
		name: TITLE,
		description: DESCRIPTION,
		url,
		dateModified: s.generatedAt,
		license: 'https://www.apache.org/licenses/LICENSE-2.0',
		isAccessibleForFree: true,
		creator: { '@type': 'Organization', name: 'Corsair', url: SITE_URL },
		variableMeasured: [
			'apps',
			'API operations',
			'risk level (read, write, destructive)',
			'authentication type',
			'webhook event types',
		],
		distribution: {
			'@type': 'DataDownload',
			encodingFormat: 'application/json',
			contentUrl:
				'https://raw.githubusercontent.com/corsairdev/corsair/main/explorer/data/catalog.json',
		},
	};
	const cell = 'px-3 py-2 text-right tabular-nums';
	return (
		<GatewayLayout>
			<JsonLd
				data={pageJsonLd({
					path: PATH,
					title: TITLE,
					description: DESCRIPTION,
					crumbs: [{ name: 'Integration stats', path: PATH }],
					faq: FAQ,
				})}
			/>
			<JsonLd data={dataset} />
			<PageHero
				eyebrow="Research"
				title={`What AI agents can do in ${n(s.apps)} apps`}
				lede={`Every operation in Corsair's integration catalog, counted by risk, sign-in type and category. Updated ${asOf}, Corsair ${s.corsairVersion}.`}
			/>
			<Section id="findings" title="Key findings">
				<ul className="list-disc space-y-3 pl-5 text-[15px] leading-[1.65] text-muted-foreground md:text-base">
					{FINDINGS.map((f) => (
						<li key={f}>{f}</li>
					))}
				</ul>
			</Section>
			<Section
				id="categories"
				title="By category"
				lede="Apps, operations and destructive operations in each category."
				width="wide"
			>
				<div className="overflow-x-auto border border-border">
					<table className="w-full text-sm">
						<thead className="bg-card text-left text-foreground">
							<tr>
								<th className="px-3 py-2 font-medium">Category</th>
								<th className={`${cell} font-medium`}>Apps</th>
								<th className={`${cell} font-medium`}>Operations</th>
								<th className={`${cell} font-medium`}>Destructive</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border text-muted-foreground">
							{s.categories.map((c) => (
								<tr key={c.id}>
									<td className="px-3 py-2">{c.label}</td>
									<td className={cell}>{n(c.apps)}</td>
									<td className={cell}>{n(c.operations)}</td>
									<td className={cell}>
										{pct(c.destructive, c.operations || 1)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</Section>
			<Section id="largest" title="The largest APIs">
				<ol className="list-decimal space-y-2 pl-5 text-[15px] text-muted-foreground md:text-base">
					{s.largest.map((p) => (
						<li key={p.id}>
							<a href={`/integrations/${p.id}`} className={textLink}>
								{p.name}
							</a>
							: {n(p.operations)} operations
						</li>
					))}
				</ol>
			</Section>
			<Section id="method" title="Method">
				<div className="space-y-4">
					<Body>
						Counted from explorer/data/catalog.json in the{' '}
						<a
							href="https://github.com/corsairdev/corsair"
							className={textLink}
						>
							corsair repository
						</a>
						, which a bot rebuilds from the plugin packages whenever a plugin
						changes. An operation is one typed API call a plugin offers;
						webhooks and database tables are not operations.
					</Body>
					<Body>
						Risk levels are Corsair&apos;s labels, not the apps&apos;. Read only
						fetches data, write creates or changes it, and destructive removes
						it, such as a delete.{' '}
						{s.unlabeled > 0
							? `${n(s.unlabeled)} operations have no label and are left out of the split. `
							: null}
						Corsair&apos;s permissions use them. On a Corsair{' '}
						<a
							href={`${DOCS_URL}/cloud/mcp#modes-and-approvals`}
							className={textLink}
						>
							MCP link
						</a>
						, the default Cautious mode lets reads and writes through and asks a
						person before a destructive call. With the SDK, you choose a{' '}
						<a href={`${DOCS_URL}/concepts/permissions`} className={textLink}>
							permission mode
						</a>{' '}
						per plugin.
					</Body>
					<H3>Questions</H3>
					<Faq items={FAQ} />
				</div>
			</Section>
			<EndCta
				title="Give your agent these apps"
				body="One MCP URL for every app you connect. In the default mode, a destructive call waits for your approval."
				ctas={[
					{ label: 'Claim your URL', href: CLAIM_HREF },
					{ label: 'Read the SDK docs', href: DOCS_URL, external: true },
				]}
			/>
		</GatewayLayout>
	);
}
