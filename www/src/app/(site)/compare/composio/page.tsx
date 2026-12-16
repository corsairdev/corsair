import { CompareFeatureTable } from '@/components/compare/compare-feature-table';
import { CompareHtmlContent } from '@/components/compare/compare-html-content';
import {
	CompareTable,
	comparisonMetadata,
	GatewayComparisonPage,
} from '@/components/compare/gateway-comparison';
import {
	Body,
	CodeWindow,
	H3,
	Section,
	textLink,
} from '@/components/gateway/gateway-ui';
import content from '@/content/compare/composio.json';
import {
	COMPOSIO_OSS_CHECKED_LABEL,
	COMPOSIO_OSS_ROWS,
} from '@/content/compare/gateway';
import type { ComparePageContent } from '@/content/compare/types';
import { CLAIM_HREF, DOCS_URL } from '@/lib/site-links';

/**
 * One page for both Composio comparisons: the MCP gateway against Composio
 * For You first (from lug.dev/compare/composio, facts in
 * content/compare/gateway.ts), then the SDK against Composio's developer
 * platform (the page that was here before, content/compare/composio.json).
 */

const sdk = content as ComparePageContent;

const SDK_EXAMPLE = `npm install corsair @corsair-dev/github @corsair-dev/slack

import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';
import { slack } from '@corsair-dev/slack';

// Credentials stay in your own database, encrypted with your key.
const corsair = createCorsair({
  plugins: [github(), slack()],
  database: db, // your Postgres or SQLite connection
  kek: process.env.CORSAIR_KEK,
});

await corsair.github.api.issues.create({ owner: 'acme', repo: 'app', title: 'Bug' });
await corsair.slack.api.messages.post({ channel: 'C123', text: 'On it.' });`;

export const metadata = comparisonMetadata('composio');

export default function CompareComposioPage() {
	return (
		<GatewayComparisonPage
			slug="composio"
			heroNote={
				<p className="text-sm text-muted-foreground">
					Adding integrations to your own product?{' '}
					<a href="#sdk" className={textLink}>
						Compare the SDKs
					</a>
				</p>
			}
			lead={
				<>
					<Section
						id="open-source"
						title="Is Corsair an open-source alternative to Composio?"
						lede="Yes. Corsair's SDK, its app packages and its MCP package are all open source under Apache 2.0. Composio's SDK is open source under MIT, so the license alone does not separate them. The rows below do."
						width="wide"
					>
						<CompareTable
							x={{
								slug: 'composio',
								name: 'Composio',
								rows: COMPOSIO_OSS_ROWS,
							}}
						/>
						<Body className="mt-4">
							Facts in this table checked {COMPOSIO_OSS_CHECKED_LABEL}. Sources
							are listed at the bottom of the page.
						</Body>
					</Section>
					<Section
						id="typescript-sdk"
						title="Is Corsair a TypeScript SDK for integrations and MCP tools?"
						lede="Yes. Install the corsair package and one @corsair-dev package for each app, then call every app the same typed way. The @corsair-dev/mcp package gives the same apps to an agent as MCP tools, with adapters for the Vercel AI SDK, the Anthropic SDK, OpenAI and Mastra."
					>
						<CodeWindow title="Install and call two apps" code={SDK_EXAMPLE} />
					</Section>
				</>
			}
			endCtas={[
				{ label: 'Claim your URL', href: CLAIM_HREF },
				{ label: 'Read the SDK docs', href: DOCS_URL, external: true },
			]}
		>
			<Section
				id="sdk"
				title="Building on the SDK instead?"
				lede={`Everything above is about using your own apps through one URL. If you're building integrations into your own product, compare the open-source Corsair SDK with Composio. ${sdk.hero.description}`}
				width="wide"
			>
				<div className="grid gap-8 md:grid-cols-3">
					{sdk.sections.map((section) => (
						<div key={section.title} className="flex flex-col gap-3">
							<H3>{section.title}</H3>
							<div className="text-[15px] leading-[1.65] text-muted-foreground md:text-base">
								<CompareHtmlContent html={section.body} />
							</div>
						</div>
					))}
				</div>
				<div className="mt-14">
					<CompareFeatureTable {...sdk.recap} title="Recap: the SDKs" />
				</div>
			</Section>
		</GatewayComparisonPage>
	);
}
