import {
	ArrowRight,
	CursorClick,
	GitPullRequest,
	Key,
	Plugs,
	Stack,
} from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { GatewayLayout } from '@/components/gateway/gateway-ui';
import { IntegrationLogo } from '@/components/integrations/integration-logo';
import { PartnerForm } from '@/components/site/partners/partner-form';
import { PARTNER_INBOX } from '@/lib/site/partners';
import { DOCS_URL, GITHUB_URL } from '@/lib/site/site';
import { socialMetadata } from '@/lib/social-metadata';

const PATH = '/partners';
const TITLE = 'Partners: put your app in front of every agent';
const DESCRIPTION =
	'Partner with Corsair: list your app as an integration, give users one-click sign-in, offer your API without a customer key, or build Corsair into your product. Open source, free to join.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const PLUGIN_GUIDE = `${DOCS_URL}/guides/create-your-own-plugin`;
const PLUGIN_RULES = `${GITHUB_URL}/blob/main/.github/PLUGIN_PR_RULES.md`;
const NEW_ISSUE = `${GITHUB_URL}/issues/new`;

// APIs Corsair already sells per call with no customer key (hub managed-pricing plugins).
const NO_KEY_APIS: { id: string; name: string }[] = [
	{ id: 'firecrawl', name: 'Firecrawl' },
	{ id: 'exa', name: 'Exa' },
	{ id: 'apollo', name: 'Apollo' },
	{ id: 'reducto', name: 'Reducto' },
	{ id: 'contextdev', name: 'Context.dev' },
	{ id: 'dataforseo', name: 'DataForSEO' },
	{ id: 'typesafe', name: 'TypeSafe' },
	{ id: 'tinyfish', name: 'TinyFish' },
	{ id: 'parallel', name: 'Parallel' },
	{ id: 'hunterio', name: 'Hunter' },
	{ id: 'scrapecreators', name: 'ScrapeCreators' },
	{ id: 'tikhub', name: 'TikHub' },
	{ id: 'litescrape', name: 'LiteScrape' },
	{ id: 'bravesearch', name: 'Brave Search' },
	{ id: 'serper', name: 'Serper' },
	{ id: 'jina', name: 'Jina' },
	{ id: 'anyapi', name: 'AnyAPI' },
];

const TRACKS: {
	id: string;
	icon: ReactNode;
	name: string;
	body: string;
	gets: string[];
}[] = [
	{
		id: 'integration',
		icon: <Plugs size={22} weight="bold" aria-hidden />,
		name: 'List your app',
		body: 'Your API becomes a Corsair integration: typed actions, triggers from your webhooks, and a page in the catalog. Build it in the open-source repo yourself, or we build it with you.',
		gets: [
			'Reachable from every agent on Corsair: SDK, MCP, Claude, ChatGPT, Cursor',
			'An integration page on corsair.dev and docs on docs.corsair.dev',
			'Updates ship with each Corsair release, no work on your side',
		],
	},
	{
		id: 'one-click',
		icon: <CursorClick size={22} weight="bold" aria-hidden />,
		name: 'One-click sign-in',
		body: 'People connect your app with one click on Corsair’s own OAuth app instead of setting up keys. We register in your developer program or marketplace and pass your review.',
		gets: [
			'More of the people who try your app finish connecting it',
			'Scopes kept to what agents need, with approvals for writes',
			'Listed as a verified app in your marketplace, if you have one',
		],
	},
	{
		id: 'managed',
		icon: <Key size={22} weight="bold" aria-hidden />,
		name: 'Offer your API without a key',
		body: 'Developers call your API from their Corsair credits, with no account or key of their own. Corsair buys the usage on its own account and pays you for every call.',
		gets: [
			'Paid traffic from agents that would never sign up for a key',
			'Paid at your list price or a partner rate we agree on',
			'Developers with their own key can still bring it',
		],
	},
	{
		id: 'platform',
		icon: <Stack size={22} weight="bold" aria-hidden />,
		name: 'Build on Corsair',
		body: 'Put 1,000+ integrations inside your agent, IDE or product with the Corsair SDK or Corsair Cloud: your own OAuth apps, your brand on the connect page, keys encrypted per customer.',
		gets: [
			'One SDK and one MCP server instead of hundreds of integrations',
			'A spot on Built with Corsair and a launch post with us',
			'A direct line to the team that builds it',
		],
	},
];

const PERKS: { title: string; body: ReactNode }[] = [
	{
		title: 'A page in the catalog',
		body: (
			<>
				Every integration gets its page on{' '}
				<Link href="/integrations" className="underline underline-offset-4">
					corsair.dev/integrations
				</Link>
				, with its actions, triggers and setup.
			</>
		),
	},
	{
		title: 'A launch with us',
		body: 'A post from Corsair on X and LinkedIn when you go live, and a blog post for the bigger launches.',
	},
	{
		title: 'Works with Corsair badge',
		body: (
			<>
				Badges for your README and site, in the{' '}
				<Link href="/brand#badges" className="underline underline-offset-4">
					brand kit
				</Link>
				.
			</>
		),
	},
	{
		title: 'Free to join',
		body: 'No fee and no exclusivity. Corsair is open source under Apache 2.0, so your integration stays open too.',
	},
];

const STEPS: { title: string; body: string }[] = [
	{
		title: 'Apply',
		body: 'Tell us about your product with the form below. Two minutes.',
	},
	{
		title: 'Talk',
		body: 'We reply from team@corsair.dev and agree on what to build and how to launch it.',
	},
	{
		title: 'Build',
		body: 'You, we or both build the integration. Every one is reviewed and tested against the real API.',
	},
	{
		title: 'Launch',
		body: 'It ships in the next release, and we announce it together.',
	},
];

const FAQ: { q: string; a: ReactNode }[] = [
	{
		q: 'Does it cost anything?',
		a: 'No. Listing, one-click sign-in and co-marketing are free.',
	},
	{
		q: 'Who builds the integration?',
		a: (
			<>
				Whoever is fastest. Most partners open a pull request themselves with
				the{' '}
				<a href={PLUGIN_GUIDE} className="underline underline-offset-4">
					plugin guide
				</a>
				; for others we build it and you review it.
			</>
		),
	},
	{
		q: 'How does offering my API without a key work?',
		a: 'Corsair keeps one account with you and calls your API on it for developers who choose that option. They pay Corsair in credits; Corsair pays you per call at the rate we agree. Developers who have their own key can still use it.',
	},
	{
		q: 'We already have an MCP server. Do we still need this?',
		a: 'Your MCP server is welcome in Corsair. An integration adds what agents ask for most: sign-in handled for them, webhooks as triggers, and your actions next to the 1,000+ other apps their task needs.',
	},
	{
		q: 'Is there a review?',
		a: (
			<>
				Yes. Integration pull requests follow the{' '}
				<a href={PLUGIN_RULES} className="underline underline-offset-4">
					plugin rules
				</a>
				: one integration per pull request, tests, and a recording of it
				working.
			</>
		),
	},
];

export default function PartnersPage() {
	return (
		<GatewayLayout>
			<div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
				<div className="mx-auto max-w-[1040px]">
					<Hero />
					<Tracks />
					<NoKey />
					<Perks />
					<OpenSource />
					<Steps />
					<Apply />
					<Faq />
				</div>
			</div>
		</GatewayLayout>
	);
}

function Part({
	id,
	eyebrow,
	title,
	lede,
	children,
}: {
	id: string;
	eyebrow: string;
	title: string;
	lede?: ReactNode;
	children: ReactNode;
}) {
	return (
		<section id={id} className="scroll-mt-20 border-t border-border py-14">
			<p className="eyebrow mb-4">{eyebrow}</p>
			<h2 className="mb-4">{title}</h2>
			{lede ? (
				<p className="max-w-[640px] text-muted-foreground md:text-[17px]">
					{lede}
				</p>
			) : null}
			<div className="mt-8">{children}</div>
		</section>
	);
}

function Hero() {
	return (
		<header className="pt-12 pb-14 md:pt-14">
			<p className="eyebrow mb-5">Partner program</p>
			<h1 className="mb-6 max-w-[820px] text-[clamp(2.5rem,7vw,4.5rem)] leading-none">
				Put your app in front of every agent
			</h1>
			<p className="max-w-[660px] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-[1.65]">
				Agents on Corsair reach 1,000+ apps through one SDK and one MCP server.
				List your app, let people connect it in one click, offer your API
				without a key, or build Corsair into your own product.
			</p>
			<div className="mt-8 flex flex-wrap items-center gap-3">
				<a
					href="#apply"
					className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/85"
				>
					Apply to partner
					<ArrowRight size={16} weight="bold" aria-hidden />
				</a>
				<a
					href="#open-source"
					className="inline-flex items-center gap-2 rounded-lg border border-foreground/25 px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground"
				>
					<GitPullRequest size={16} weight="bold" aria-hidden />
					Add your integration
				</a>
			</div>
		</header>
	);
}

function Tracks() {
	return (
		<Part
			id="ways"
			eyebrow="Ways to partner"
			title="Four ways to work together"
			lede="Pick one or several. Most partners start by listing their app and add the rest later."
		>
			<div className="grid gap-4 md:grid-cols-2">
				{TRACKS.map((t) => (
					<article
						key={t.id}
						className="flex flex-col gap-4 rounded-xl border border-foreground/10 bg-card p-6"
					>
						<span className="grid size-10 place-items-center rounded-lg border border-foreground/15 text-foreground">
							{t.icon}
						</span>
						<h3 className="text-[19px] font-medium tracking-[-0.01em] text-foreground">
							{t.name}
						</h3>
						<p className="text-[15px] leading-relaxed text-muted-foreground">
							{t.body}
						</p>
						<ul className="mt-auto flex flex-col gap-2 border-t border-foreground/10 pt-4">
							{t.gets.map((g) => (
								<li
									key={g}
									className="flex gap-2.5 text-[14px] text-foreground/90"
								>
									<span
										aria-hidden
										className="mt-[8px] size-1.5 shrink-0 bg-primary"
									/>
									<span>{g}</span>
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</Part>
	);
}

function NoKey() {
	return (
		<Part
			id="no-key"
			eyebrow="Without a key"
			title="Already on Corsair without a key"
			lede="Developers call these APIs from their Corsair credits today, with no account of their own. Yours could be next."
		>
			<ul className="flex flex-wrap gap-2">
				{NO_KEY_APIS.map((api) => (
					<li key={api.id}>
						<Link
							href={`/integrations/${api.id}`}
							className="inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-card px-3 py-2 text-sm text-foreground no-underline transition-colors hover:border-foreground/40"
						>
							<IntegrationLogo
								id={api.id}
								displayName={api.name}
								size={18}
								className="rounded-[4px]"
							/>
							{api.name}
						</Link>
					</li>
				))}
			</ul>
		</Part>
	);
}

function Perks() {
	return (
		<Part id="perks" eyebrow="What partners get" title="What you get">
			<dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
				{PERKS.map((p) => (
					<div key={p.title} className="border-l-2 border-foreground pl-5">
						<dt className="mb-1.5 font-medium text-foreground">{p.title}</dt>
						<dd className="text-[15px] leading-relaxed text-muted-foreground">
							{p.body}
						</dd>
					</div>
				))}
			</dl>
		</Part>
	);
}

function OpenSource() {
	return (
		<Part
			id="open-source"
			eyebrow="Open source"
			title="Add your integration yourself"
			lede={
				<>
					The Corsair SDK is open source. Anyone can add an integration with a
					pull request, and the generator writes the scaffolding for you.
				</>
			}
		>
			<div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
				<pre
					translate="no"
					className="overflow-x-auto rounded-xl border border-foreground/10 bg-[#16181b] p-5 font-[family-name:var(--font-code)] text-[13px] leading-[1.8] text-[#ece9e2]"
				>
					<code translate="no">
						<span className="text-[#ece9e2]/45"># 1. Get the repo</span>
						{'\n'}git clone {GITHUB_URL}.git{'\n'}cd corsair && pnpm install
						{'\n\n'}
						<span className="text-[#ece9e2]/45">
							# 2. Scaffold your integration
						</span>
						{'\n'}pnpm run generate:plugin YourApp{'\n\n'}
						<span className="text-[#ece9e2]/45">
							# 3. Fill in the API calls, test, open a PR
						</span>
						{'\n'}pnpm test && git push
					</code>
				</pre>
				<div className="flex flex-col gap-4">
					<ol className="flex flex-col gap-3 text-[15px] text-foreground/90">
						<li>
							<span className="font-medium text-foreground">
								One integration per pull request.
							</span>{' '}
							The generator gives it the right shape.
						</li>
						<li>
							<span className="font-medium text-foreground">
								Tests and a recording.
							</span>{' '}
							Review bots can’t call your API, so a short video shows it
							working.
						</li>
						<li>
							<span className="font-medium text-foreground">
								We review and release it.
							</span>{' '}
							Merged integrations ship in the next release, on npm and in
							Corsair Cloud.
						</li>
					</ol>
					<div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
						<a
							href={PLUGIN_GUIDE}
							className="font-medium text-foreground underline underline-offset-4"
						>
							Plugin guide
						</a>
						<a
							href={PLUGIN_RULES}
							className="font-medium text-foreground underline underline-offset-4"
						>
							Plugin rules
						</a>
						<a
							href={GITHUB_URL}
							className="font-medium text-foreground underline underline-offset-4"
						>
							GitHub
						</a>
						<a
							href={NEW_ISSUE}
							className="font-medium text-foreground underline underline-offset-4"
						>
							Request an integration
						</a>
					</div>
				</div>
			</div>
		</Part>
	);
}

function Steps() {
	return (
		<Part id="how" eyebrow="How it works" title="From application to launch">
			<ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{STEPS.map((s, i) => (
					<li
						key={s.title}
						className="flex flex-col gap-2 border-t-2 border-foreground pt-4"
					>
						<span className="font-[family-name:var(--font-code)] text-xs text-muted-foreground">
							0{i + 1}
						</span>
						<span className="font-medium text-foreground">{s.title}</span>
						<span className="text-[14px] leading-relaxed text-muted-foreground">
							{s.body}
						</span>
					</li>
				))}
			</ol>
		</Part>
	);
}

function Apply() {
	return (
		<Part
			id="apply"
			eyebrow="Partnership application"
			title="Let’s build together"
			lede="Tell us what you make and what you’d like to do. A partial answer is fine; we’ll ask for the rest as we go."
		>
			<PartnerForm />
		</Part>
	);
}

function Faq() {
	return (
		<Part id="faq" eyebrow="Questions" title="Questions partners ask">
			<div className="flex flex-col divide-y divide-border border-y border-border">
				{FAQ.map((f) => (
					<details key={f.q} className="group py-4">
						<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
							{f.q}
							<span
								aria-hidden
								className="text-muted-foreground transition-transform group-open:rotate-45"
							>
								+
							</span>
						</summary>
						<div className="mt-3 max-w-[720px] text-[15px] leading-relaxed text-muted-foreground">
							{f.a}
						</div>
					</details>
				))}
			</div>
			<p className="mt-10 mb-16 text-sm text-muted-foreground">
				Press, events or anything else:{' '}
				<a
					href={`mailto:${PARTNER_INBOX}`}
					className="text-foreground underline underline-offset-4"
				>
					{PARTNER_INBOX}
				</a>
			</p>
		</Part>
	);
}
