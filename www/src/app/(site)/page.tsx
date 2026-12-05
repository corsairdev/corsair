import type { Metadata } from 'next';
import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { SkillCard } from '@/components/site/catalog/skill-card';
import { ClaimForm } from '@/components/site/claim-form';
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
import {
	ClaimScreen,
	ConnectScreen,
	RepoScreen,
} from '@/components/site/step-screens';
import { TokenCalculator } from '@/components/site/token-calculator';
import { getAppNames } from '@/lib/site/catalog';
import { CORSAIR, MCP_SERVERS } from '@/lib/site/mcp-cost';
import { getSkills, skillBySlug } from '@/lib/site/skills';

const PLAIN_TOOLS = MCP_SERVERS.reduce((n, s) => n + s.tools, 0);
const PLAIN_TOKENS = MCP_SERVERS.reduce((n, s) => n + s.tokens, 0);
const GITHUB = MCP_SERVERS.find((s) => s.id === 'github');
const k = (n: number) =>
	n < 10_000 ? `${(n / 1000).toFixed(1)}K` : `${Math.round(n / 1000)}K`;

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
						<ul className="why" aria-label="Why Corsair">
							<li>
								<span className="why-n">
									{k(CORSAIR.tokens)} <small>vs</small> {k(PLAIN_TOKENS)}
								</span>
								<h3>Fewer tokens on tools</h3>
								<p>
									Your agent sees {CORSAIR.tools} tools however many apps you
									connect. GitHub, Linear and Slack’s own MCP servers load{' '}
									{PLAIN_TOOLS} tools before it reads a word.
								</p>
							</li>
							<li>
								<span className="why-n">
									{GITHUB?.corsairOperations.toLocaleString('en-US')}{' '}
									<small>vs</small> {GITHUB?.tools}
								</span>
								<h3>The whole API, not a subset</h3>
								<p>
									Corsair wraps each app’s full API. GitHub’s MCP server ships{' '}
									{GITHUB?.tools} tools; through Corsair your agent reaches
									every GitHub API operation.
								</p>
							</li>
							<li>
								<span className="why-n">
									&lt;200 <small>ms</small>
								</span>
								<h3>More context, less digging</h3>
								<p>
									One search covers every connected app, and Corsair’s own share
									of it takes under 200 ms. Your agents leave notes for each
									other in a shared repo, so each one starts with what the last
									one learned.
								</p>
							</li>
						</ul>
					</div>
				</section>

				<section className="block" id="tokens">
					<div className="wrap">
						<div className="center-head">
							<h2>What your MCP servers cost your agent</h2>
							<p>
								Every MCP server you add puts its whole tool list in your
								agent’s context window. Corsair keeps that list short.
							</p>
						</div>
						<TokenCalculator />
					</div>
				</section>

				<section className="block">
					<div className="wrap">
						<div className="center-head">
							<h2>Set up the MCP gateway in three steps</h2>
						</div>
						<ol className="start">
							<li className="card">
								<div className="card-body">
									<div className="start-text">
										<span className="start-n">01</span>
										<h3>Create an MCP URL</h3>
										<p>Give this to your agents.</p>
									</div>
									<div className="start-stage">
										<ClaimScreen />
									</div>
								</div>
							</li>
							<li className="card">
								<div className="card-body">
									<div className="start-text">
										<span className="start-n">02</span>
										<h3>We create an empty git repo</h3>
										<p>Where your notes, automations, and downloads go.</p>
									</div>
									<div className="start-stage">
										<RepoScreen />
									</div>
								</div>
							</li>
							<li className="card">
								<div className="card-body">
									<div className="start-text">
										<span className="start-n">03</span>
										<h3>Connect all of your integrations to Corsair</h3>
										<p>1,000+ integrations.</p>
									</div>
									<div className="start-stage">
										<ConnectScreen />
									</div>
								</div>
							</li>
						</ol>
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
