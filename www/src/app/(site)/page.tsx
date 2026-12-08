import type { Metadata } from 'next';
import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { SkillCard } from '@/components/site/catalog/skill-card';
import { ClaimForm } from '@/components/site/claim-form';
import { HomeMetrics } from '@/components/site/home-metrics';
import { HomeProduct } from '@/components/site/home-product';
import { HomeUseCases } from '@/components/site/home-use-cases';
import { StatusScreen } from '@/components/site/hub-visuals';
import {
	ArcArt,
	PosterBlocks,
	StackArt,
	StripesArt,
} from '@/components/site/patterns';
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

				<section className="block" id="use-cases">
					<div className="wrap">
						<div className="center-head">
							<span className="eyebrow eyebrow-mark">Use cases</span>
							<h2>Drop it into the agent you already use</h2>
							<p>
								Personal agents, coding agents and chat apps all connect the
								same way: one MCP URL. They spend fewer tokens, answer more
								accurately and reply sooner.
							</p>
						</div>
						<HomeUseCases />
					</div>
				</section>

				<section className="block" id="product">
					<div className="wrap">
						<div className="center-head">
							<span className="eyebrow eyebrow-mark">Product</span>
							<h2>Your apps, indexed and wired in</h2>
							<p>
								Corsair does the work your agent would otherwise do in its own
								context window.
							</p>
						</div>
						<HomeProduct />
					</div>
				</section>

				<section className="block">
					<div className="wrap">
						<div className="center-head">
							<h2>Why agents run faster through Corsair</h2>
						</div>
						<ul className="feats">
							<li className="card">
								<div className="card-body">
									<div className="feat-art step-art">
										<StripesArt />
									</div>
									<div className="feat-text">
										<span className="eyebrow">Search</span>
										<h3>Search everything</h3>
										<p>
											One question searched across every connected app, always
											current.
										</p>
									</div>
								</div>
							</li>
							<li className="card">
								<div className="card-body">
									<div className="feat-art step-art">
										<ArcArt />
									</div>
									<div className="feat-text">
										<span className="eyebrow">Downloads</span>
										<h3>Files that travel</h3>
										<p>
											Every file is downloaded and parsed once, so any agent can
											open it.
										</p>
									</div>
								</div>
							</li>
							<li className="card">
								<div className="card-body">
									<div className="feat-art step-art">
										<StackArt />
									</div>
									<div className="feat-text">
										<span className="eyebrow">Sharing</span>
										<h3>Share with limits</h3>
										<p>
											Share an integration or a file. Set the access level and
											when it expires.
										</p>
									</div>
								</div>
							</li>
						</ul>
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
