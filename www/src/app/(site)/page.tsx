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
			['/mcp-gateway', 'How the MCP gateway works'],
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

const TITLE = 'Corsair: The MCP Gateway for Faster, Smarter Agents';
const DESCRIPTION =
	"One MCP URL for Claude, ChatGPT and Cursor. Connect 1,000+ apps, keep tool bloat out of your agent's context, and give it memory in a git repo you own.";

export const metadata: Metadata = {
	title: { absolute: TITLE },
	description: DESCRIPTION,
	alternates: { canonical: '/' },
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
	const [nameOf, { skills }] = await Promise.all([getAppNames(), getSkills()]);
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
								Browse all {skills.length} skills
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
