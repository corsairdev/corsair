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
import { getAppNames } from '@/lib/site/catalog';
import { getSkills, skillBySlug } from '@/lib/site/skills';

// One skill from each kind of work, as a taste of /skills.
const FEATURED_SKILLS = ['morning-brief', 'revenue-digest', 'team-standup'];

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
								<h1 className="subhead">
									The drop-in MCP gateway for faster, smarter agents
								</h1>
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

				<section className="block" id="how-it-works">
					<div className="wrap">
						<div className="center-head">
							<span className="eyebrow eyebrow-mark">How it works</span>
							<h2>One MCP URL for any agent</h2>
							<p>
								Personal agents, coding agents and chat apps: if it takes MCP,
								it takes Corsair, and it knows how to use it.
							</p>
						</div>
						<HomeHow />
					</div>
				</section>

				<section className="block" id="engineering">
					<div className="wrap">
						<div className="center-head">
							<span className="eyebrow eyebrow-mark">Engineering</span>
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
			</main>
			<SiteFooter />
		</>
	);
}
