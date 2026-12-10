import type { Metadata } from 'next';
import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { SkillCard } from '@/components/site/catalog/skill-card';
import { ClaimForm } from '@/components/site/claim-form';
import { HomeEngineering } from '@/components/site/home-engineering';
import { HomeHow } from '@/components/site/home-how';
import { HomeMetrics } from '@/components/site/home-metrics';
import { StatusScreen } from '@/components/site/hub-visuals';
import { PosterBlocks } from '@/components/site/patterns';
import { Pricing } from '@/components/site/pricing';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { FAQ_ITEMS } from '@/lib/home-faq';
import { getAppNames } from '@/lib/site/catalog';
import { getSkills, skillBySlug } from '@/lib/site/skills';

// One skill from each kind of work, as a taste of /skills.
const FEATURED_SKILLS = ['morning-brief', 'revenue-digest', 'team-standup'];

// Links the old home page carried: they keep these pages in the site's link graph.
const EXPLORE = [
	{
		head: 'Use cases',
		links: [
			['/use-cases/sales-call-prep-hubspot', 'Sales call prep from HubSpot'],
			[
				'/use-cases/executive-assistant-morning-briefing',
				'Morning briefing from Gmail and Google Calendar',
			],
			[
				'/use-cases/github-pull-request-digest-slack',
				'GitHub pull request digest in Slack',
			],
			[
				'/use-cases/slack-thread-to-linear-issue',
				'Slack thread to Linear issue',
			],
		],
	},
	{
		head: 'Compare',
		links: [
			['/compare/composio', 'Corsair vs Composio'],
			['/compare/nango', 'Corsair vs Nango'],
			['/connect', 'Set up Corsair in every MCP client'],
		],
	},
	{
		head: 'Pay per call, no API key',
		links: [
			['/integrations/exa', 'Exa'],
			['/integrations/firecrawl', 'Firecrawl'],
			['/integrations/reducto', 'Reducto'],
			['/integrations/apollo', 'Apollo'],
			['/integrations/tinyfish', 'TinyFish'],
			['/integrations/contextdev', 'Context.dev'],
		],
	},
] as const;

// Without a gateway every client keeps one server block per app, tokens included.
const BEFORE = `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_…" }
    },
    "slack": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-slack"],
      "env": { "SLACK_BOT_TOKEN": "xoxb-…" }
    },
    "linear": { "url": "https://mcp.linear.app/mcp" },
    "notion": { "url": "https://mcp.notion.com/mcp" }
  }
}`;
const AFTER = `{
  "mcpServers": {
    "corsair": { "url": "https://ada.lug.dev/work" }
  }
}`;

const KINDS = [
	{
		name: 'Hosted: Corsair',
		body: 'Claim a URL and connect apps that are already wired up. Nothing to deploy, and every agent gets the same address.',
	},
	{
		name: 'Self-hosted gateways',
		body: "Open-source gateways such as Docker's and Microsoft's. You run them, bring your own MCP servers and credentials, and keep everything on your machines.",
	},
	{
		name: 'Enterprise gateways',
		body: 'Platforms such as Kong, TrueFoundry and Traefik, for platform teams putting many internal MCP servers behind single sign-on and company-wide policy.',
	},
] as const;

const FAQ_JSON_LD = {
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	'@id': 'https://corsair.dev/#faq',
	mainEntity: FAQ_ITEMS.map((f) => ({
		'@type': 'Question',
		name: f.question,
		acceptedAnswer: { '@type': 'Answer', text: f.answer },
	})),
};

const TITLE = 'Corsair: The MCP Gateway for Faster, Smarter Agents';
const DESCRIPTION =
	"One MCP URL for Claude, ChatGPT and Cursor. Connect 1,000+ apps, keep tool bloat out of your agent's context, and give it memory in a git repo you own.";

export const metadata: Metadata = {
	title: { absolute: TITLE },
	description: DESCRIPTION,
	alternates: {
		canonical: '/',
		types: { 'text/markdown': '/index.md' },
	},
	openGraph: {
		title: TITLE,
		description: DESCRIPTION,
		url: 'https://corsair.dev',
		images: ['/og-image.png'],
	},
	twitter: {
		card: 'summary_large_image',
		title: TITLE,
		description: DESCRIPTION,
		images: ['/og-image.png'],
	},
};

export default async function Home() {
	// The skill cards are a taste of /skills: if Hub's content feed or the catalog
	// is down, the page still renders, without the cards (or with app ids as names).
	const [nameOf, skills] = await Promise.all([
		getAppNames().catch(() => (id: string) => id),
		getSkills()
			.then((s) => s.skills)
			.catch(() => []),
	]);
	return (
		<>
			<SiteHeader />

			<main>
				<section className="hero">
					<div className="wrap">
						<p className="wordmark">
							<Wordmark />
						</p>
						<div>
							<div className="cant" />
							<div className="cant red" />
						</div>
						<div className="hero-main">
							<div className="hero-copy">
								<h1 className="subhead">One MCP URL for every app and agent</h1>
								<ClaimForm />
							</div>
							<PosterBlocks />
						</div>
					</div>
				</section>

				<section className="block metrics" id="why" aria-label="Why Corsair">
					<div className="wrap">
						<HomeMetrics />
					</div>
				</section>

				{/* Compare chart hidden until benchmark numbers replace its sample data */}

				<section className="block" id="how-it-works">
					<div className="wrap">
						<HomeHow />
					</div>
				</section>

				<section className="block" id="mcp-gateway">
					<div className="wrap">
						<div className="center-head">
							<h2>What is an MCP gateway?</h2>
							<p>
								An MCP gateway sits between your agents and the apps they use.
								Each agent connects to one address instead of one MCP server per
								app, and the gateway handles sign-in, permissions and which
								tools the agent sees. Corsair hosts one for you.
							</p>
						</div>
						<div className="gw-config">
							<figure>
								<figcaption>
									Without a gateway: one server per app, in every client
								</figcaption>
								<pre>{BEFORE}</pre>
							</figure>
							<figure>
								<figcaption>With Corsair: one URL</figcaption>
								<pre>{AFTER}</pre>
							</figure>
						</div>
						<h3 className="gw-kinds-head">Hosted, self-hosted or enterprise</h3>
						<ul className="gw-kinds">
							{KINDS.map((k) => (
								<li key={k.name}>
									<h4>{k.name}</h4>
									<p>{k.body}</p>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section className="block" id="engineering">
					<div className="wrap">
						<div className="center-head">
							<h2>The engineering behind it</h2>
							<p>
								Corsair does the work your agent would otherwise do in its own
								context window.
							</p>
						</div>
						<HomeEngineering />
					</div>
				</section>

				<section className="block">
					<div className="wrap">
						{/* Hub is a second product: its own panel, so it doesn't read as more of the first */}
						<div className="also">
							<div className="also-text">
								<div className="also-lockup">
									<Mark />
									<span>HUB</span>
								</div>
								<h2>Also for your users</h2>
								<p>
									Connect to the apps your users rely on without maintaining the
									infrastructure that keeps it working.
								</p>
								<Link href="/developers" className="btn outline light">
									Learn more
								</Link>
							</div>
							<div className="also-stage">
								<StatusScreen />
							</div>
						</div>
					</div>
				</section>
				<section className="block" id="pricing">
					<div className="wrap">
						<div className="center-head">
							<h2>Every MCP URL starts free</h2>
						</div>
						<Pricing />
					</div>
				</section>
				<section className="block">
					<div className="wrap">
						<div className="center-head">
							<h2>Give your agent a job</h2>
							<p>
								A skill is a job your agent does with your apps, once or every
								morning. Pick one, connect the apps it needs, and paste one
								prompt. Every agent on your URL can run it after that.
							</p>
						</div>
						<ul className="igrid home-skills">
							{FEATURED_SKILLS.map((slug) => {
								const skill = skillBySlug(skills, slug);
								return skill ? (
									<SkillCard key={slug} skill={skill} nameOf={nameOf} />
								) : null;
							})}
						</ul>
						<div className="center-cta">
							<Link href="/skills" className="btn outline">
								{skills.length
									? `Browse all ${skills.length} skills`
									: 'Browse skills'}
							</Link>
						</div>
					</div>
				</section>
				<section className="block" aria-label="More from Corsair">
					<div className="wrap">
						<nav className="explore">
							{EXPLORE.map((g) => (
								<div key={g.head}>
									<h3>{g.head}</h3>
									<ul>
										{g.links.map(([href, label]) => (
											<li key={href}>
												<Link href={href}>{label}</Link>
											</li>
										))}
									</ul>
								</div>
							))}
						</nav>
					</div>
				</section>
				<section className="block" id="faq">
					<script
						type="application/ld+json"
						// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own FAQ copy
						dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
					/>
					<div className="wrap">
						<div className="center-head">
							<h2>FAQ</h2>
						</div>
						<div className="faq home-faq">
							{FAQ_ITEMS.map((item) => (
								<details key={item.id}>
									<summary>{item.question}</summary>
									<p>
										{item.answer}
										{'link' in item ? (
											<>
												{' '}
												<Link href={item.link.href}>{item.link.label} →</Link>
											</>
										) : null}
									</p>
								</details>
							))}
						</div>
					</div>
				</section>
			</main>
			<SiteFooter />
		</>
	);
}
