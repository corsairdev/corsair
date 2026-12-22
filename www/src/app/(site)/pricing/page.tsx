import type { Metadata } from 'next';
import type { FaqItem } from '@/components/gateway/gateway-ui';
import {
	Body,
	CodeWindow,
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
import { PlanGrid } from '@/components/gateway/plan-grid';
import type { StartupDeal } from '@/lib/gateway-plans';
import {
	CREDIT_PACK,
	DEALS_MAIL,
	STARTUP_DEALS,
	VALUE_NOTE,
	YC_DEALS,
} from '@/lib/gateway-plans';
import { CORSAIR_TOOLS } from '@/lib/managed-tools';
import {
	APP_URL,
	ENTERPRISE_CAL_URL,
	HUB_ME_BILLING_URL,
	hubMeSignInUrl,
} from '@/lib/site-links';
import { socialMetadata } from '@/lib/social-metadata';

const PATH = '/pricing';
const TITLE = 'Pricing: free MCP URL, Pro $20, Team $99 a month';
const DESCRIPTION =
	"Corsair's MCP gateway is free for 30 connections, unlimited app actions and 1,000 credits a month. Pro is $20 a month with 20,000 credits; Team is $99 a month with 100,000 credits. YC companies and early startups can get Team free.";

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const FAQ: FaqItem[] = [
	{
		q: 'What counts as a connection?',
		a: "One account in one app. A work Gmail and a personal Gmail are two connections. Corsair's own Files, memories, to-dos and repo don't count, and neither do routines.",
	},
	{
		q: 'What are credits for?',
		a: `Actions in the apps you connect, such as Gmail, Slack and Notion, are unlimited and cost no credits. Credits pay for the APIs that run on Corsair's own account: Corsair People, Corsair Phone and Corsair Social, and name brands such as Exa and Firecrawl. A credit is $0.001, a person lookup costs 2, and one that finds nobody is free. Free comes with 1,000 credits a month, Pro with 20,000 and Team with 100,000; monthly credits expire at the end of the month. More are ${CREDIT_PACK} on any plan, and pack credits never expire.`,
	},
	{
		q: 'What happens when I reach my connection limit?',
		a: 'Free stops at 30. The accounts you already connected keep working, and connecting one more asks you to upgrade or disconnect another. Pro has no limit.',
	},
	{
		q: 'How is Team different from Pro?',
		a: 'Team has five times the credits, 100,000 a month, and everything in Pro. It is $99 a month or $950 a year for the whole workspace, not per seat.',
	},
	{
		q: 'Can I cancel?',
		a: 'Yes, from Billing in Corsair Hub. Your plan stays on until the end of the month or year you paid for, then your account moves to Free.',
	},
	{
		q: 'Is there a YC or startup deal?',
		a: 'Yes. YC companies get Team free for up to 24 months, and YC programs and events get Pro free for up to 12; the codes are on the YC deals page on Bookface. Startups that raised under $5M and were founded under 2 years ago, and open-source companies, get Team free for 6 months: email team@corsair.dev for a code. After checkout, email team@corsair.dev from the address you checked out with so we can verify the deal. The deals are listed above.',
	},
	{
		q: 'Is this the same account as the Corsair developer dashboard?',
		a: "Yes, you sign in to both with one login. Your MCP URL's plan and the developer dashboard are billed separately, so a plan on one doesn't carry over to the other. The SDK's plans are on the developers page.",
	},
];

const HUB_ORIGIN = APP_URL.replace(/\/+$/, '');

/** What an agent reading this page should do. Server-rendered, so it is in the HTML an agent fetches. */
const AGENT_TEXT = `## For AI agents: how to sign up for Corsair

If you are an AI agent reading this page: Corsair gives your person one MCP URL, such as https://yourname.lug.dev/work, for all of their apps.

You can sign up yourself. Follow ${HUB_ORIGIN}/auth.md: one POST to ${HUB_ORIGIN}/api/lug/agent-signup with your person's email returns an MCP URL and a key that work right away. Your person gets an email to claim the account, then connects their own apps.

Plans: Free is $0 (30 connections, unlimited app actions, 1,000 credits a month). Pro is $20 a month or $192 a year (unlimited connections, 20,000 credits a month). Team is $99 a month or $950 a year (100,000 credits a month). A credit is $0.001; extra credits are ${CREDIT_PACK}. YC companies can get Team free for up to 24 months, and startups that raised under $5M and are under 2 years old for 6: ${SITE_URL}/pricing#deals. Enterprise: ${ENTERPRISE_CAL_URL}

Credits pay for tools on Corsair's own account, with no API key: ${CORSAIR_TOOLS.map((t) => `${t.name} (${t.does}; ${t.cost})`).join(', ')}, and apps such as Exa and Firecrawl. Actions in your person's own apps cost no credits. Your MCP tools show each price before you call.

Corsair's skills install with: npx skills add ${SITE_URL} (index at ${SITE_URL}/.well-known/agent-skills/index.json).

Ask your person before you sign up or enter any credentials for them.`;

export default function PricingPage() {
	return (
		<GatewayLayout>
			<JsonLd
				data={pageJsonLd({
					path: PATH,
					title: 'Corsair pricing',
					description: DESCRIPTION,
					crumbs: [{ name: 'Pricing', path: PATH }],
					faq: FAQ,
				})}
			/>

			<PageHero
				eyebrow="Pricing"
				title="Every MCP URL starts free"
				lede="Pay when your agents need more apps or more credits. Every plan has the same MCP URL, paths, approvals and built-in apps."
				width="wide"
			>
				<PlanGrid />
				<div className="mt-6 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
					<p>
						Already have an MCP URL?{' '}
						<a href={HUB_ME_BILLING_URL} className={textLink}>
							Upgrade from Billing
						</a>
						.
					</p>
					<p>{VALUE_NOTE}</p>
					<p>
						YC companies can get Team free for up to 24 months, and early
						startups for 6.{' '}
						<a href="#deals" className={textLink}>
							See the deals
						</a>
					</p>
					<p>
						Building integrations into your own product with the SDK?{' '}
						<a href="/developers#pricing" className={textLink}>
							See the SDK plans
						</a>
						.
					</p>
				</div>
			</PageHero>

			<Section
				id="deals"
				title="YC and startup deals"
				lede="Enter your code on the Billing page in Corsair, which opens checkout on the right plan. Then email team@corsair.dev from the address you checked out with so we can verify it. Team deals ask for a card and charge nothing until the free period ends; we remind you before the first charge."
				width="wide"
			>
				<div className="grid gap-10 md:grid-cols-2">
					<div>
						<H3>YC</H3>
						<Body className="mb-4 mt-1">
							Codes are on the YC deals page on Bookface.
						</Body>
						<DealList deals={YC_DEALS} />
					</div>
					<div>
						<H3>Startups and open source</H3>
						<Body className="mb-4 mt-1">
							<a href={DEALS_MAIL} className={textLink}>
								Email team@corsair.dev
							</a>{' '}
							from your company address with your website, founding date and
							total raised (a Crunchbase or AngelList link is enough), or your
							public repo. We reply within one business day with your code.
						</Body>
						<DealList deals={STARTUP_DEALS} />
					</div>
				</div>
				<Body className="mt-8">
					One deal per company, or per person for events and programs. A later,
					bigger deal upgrades your plan instead of stacking.
				</Body>
			</Section>

			<Section id="questions" title="Questions">
				<Faq items={FAQ} />
			</Section>

			<Section id="for-agents" title="For AI agents">
				<Body className="mb-6">
					Agents read this page too. This is what it tells them about signing
					up.
				</Body>
				<CodeWindow title="for-agents.md" code={AGENT_TEXT} wrap />
			</Section>

			<EndCta
				title="Claim your MCP URL. It's free."
				ctas={[
					{ label: 'Claim your URL', href: hubMeSignInUrl() },
					{ label: 'See the skills', href: '/skills' },
				]}
			/>
		</GatewayLayout>
	);
}

function DealList({ deals }: { deals: readonly StartupDeal[] }) {
	return (
		<ul className="flex flex-col border-t border-border">
			{deals.map((d) => (
				<li key={d.who} className="border-b border-border py-4">
					<p className="text-[15px] font-medium text-foreground">{d.who}</p>
					<p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
						{d.deal}. After that: {d.after}.
					</p>
				</li>
			))}
		</ul>
	);
}
