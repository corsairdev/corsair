import type { Metadata } from 'next';
import Link from 'next/link';

import '@/components/site/reading/reading.css';
import './home-hero.css';
import './home.css';

import { AgentDemo } from '@/components/site/agent-demo';
import { Mark } from '@/components/site/brand';
import { SkillCard } from '@/components/site/catalog/skill-card';
import { ClaimForm } from '@/components/site/claim-form';
import { PlayOnView } from '@/components/site/flap';
import '@/components/site/agent-demo.css';
import { HeroMark } from '@/components/site/hero-mark/hero-mark';
import '@/components/site/hero-mark/hero-mark.css';
import { HomeEngineering } from '@/components/site/home-engineering';
import { HomeHow } from '@/components/site/home-how';
import { HomeMetrics } from '@/components/site/home-metrics';
import { HomeProof } from '@/components/site/home-proof';
import { HomeQol } from '@/components/site/home-qol';
import { StatusScreen } from '@/components/site/hub-visuals';
import { Pricing } from '@/components/site/pricing';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { HOME_FAQ } from '@/lib/home-faq';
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

const FAQ_JSON_LD = {
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	'@id': 'https://corsair.dev/#faq',
	mainEntity: HOME_FAQ.map((f) => ({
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
			{/* The landing is dark whatever the theme: the hero sets the mood. */}
			<div className="dark home-dark">
				<SiteHeader />

				<main className="home reading">
					<HeroMark />

					<section className="block" id="see-it-work">
						<div className="wrap ad-layout">
							<header className="hs-head">
								<h2>Watch an agent use it</h2>
								<p>
									One request in Claude. Corsair finds what it needs, works
									across your apps, and stops for you before anything changes.
								</p>
								<ul className="ad-points">
									<li>
										<i>1</i>
										<div>
											<b>It remembers</b>
											<span>
												Notes in your own repo: Priya prefers mornings.
											</span>
										</div>
									</li>
									<li>
										<i>2</i>
										<div>
											<b>It asks first</b>
											<span>
												Writes wait for your approval, in the chat and in the
												Hub bell.
											</span>
										</div>
									</li>
									<li>
										<i>3</i>
										<div>
											<b>It works across apps</b>
											<span>Calendar and Slack through one address.</span>
										</div>
									</li>
								</ul>
							</header>
							<AgentDemo />
						</div>
					</section>

					<section className="block proof" aria-label="Where it works">
						<div className="wrap">
							<HomeProof />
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

					<section className="block" id="what-else">
						<div className="wrap">
							<header className="hs-head">
								<h2>What else you get</h2>
								<p>Things a plain MCP server can’t do for you.</p>
							</header>
							<HomeQol />
						</div>
					</section>

					<section className="block" id="engineering">
						<div className="wrap">
							<header className="hs-head">
								<h2>The engineering behind it</h2>
								<p>
									Corsair does the work your agent would otherwise do in its own
									context window.
								</p>
							</header>
							<HomeEngineering />
						</div>
					</section>

					<section className="block" id="pricing">
						<div className="wrap">
							<header className="hs-head">
								<h2>Every MCP URL starts free</h2>
							</header>
							<Pricing />
						</div>
					</section>

					<section className="block" id="skills">
						<div className="wrap">
							<header className="hs-head">
								<h2>Give your agent a job</h2>
								<p>
									A skill is a job your agent does with your apps, once or every
									morning. Pick one, connect the apps it needs, and paste one
									prompt.
								</p>
							</header>
							<PlayOnView className="igrid home-skills">
								{FEATURED_SKILLS.map((slug) => {
									const skill = skillBySlug(skills, slug);
									return skill ? (
										<SkillCard key={slug} skill={skill} nameOf={nameOf} />
									) : null;
								})}
							</PlayOnView>
							<div className="hs-foot">
								<Link href="/skills" className="btn outline">
									{skills.length
										? `Browse all ${skills.length} skills`
										: 'Browse skills'}
								</Link>
							</div>
						</div>
					</section>

					<section className="block" id="hub">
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
										Connect to the apps your users rely on without maintaining
										the infrastructure that keeps it working.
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

					<section className="block" id="faq">
						<script
							type="application/ld+json"
							// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own FAQ copy
							dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
						/>
						<div className="wrap">
							<header className="hs-head">
								<h2>FAQ</h2>
							</header>
							<div className="faq home-faq">
								{HOME_FAQ.map((item) => (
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
							<p className="hs-foot home-faq-more">
								More on MCP gateways, proxies and servers:{' '}
								<Link href="/mcp-gateway#faq">the MCP gateway guide →</Link>
							</p>
						</div>
					</section>

					{/* the page ends where it started: the claim, on a raised plane */}
					<section className="block home-end" aria-labelledby="home-end-title">
						<div className="wrap">
							<div className="home-end-plane">
								<div className="home-end-copy">
									<h2 id="home-end-title">Claim your MCP URL</h2>
									<p>Free for 30 connections and 10,000 tool calls a month.</p>
								</div>
								<ClaimForm id="claim-end" />
							</div>
						</div>
					</section>

					<section
						className="block home-explore"
						aria-label="More from Corsair"
					>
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
				</main>
				<SiteFooter />
			</div>
		</>
	);
}
