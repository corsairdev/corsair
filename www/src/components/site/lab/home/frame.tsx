import Link from 'next/link';
import type { ReactNode } from 'react';
import { escapeJsonLd } from '@/lib/integration-seo';
import { CLAIM_HREF, DOCS_URL, GITHUB_URL, MCP_URL } from '@/lib/site-links';
import { useCaseAppName } from '@/lib/use-cases';
import { AppMark } from './app-mark';
import { cases } from './cases';
import { Copy } from './controls';
import { Terminus } from './details';
import { StoryArt } from './drawings/illustration';
import type { Questions } from './faq';
import { QuestionsList } from './faq';
import { Connect, Header } from './header';
import { Lettering } from './lettering';
import { OnView } from './on-view';
import { home, products, prompt, slugs } from './products';
import './base.css';
import './drawing.css';
import './navigation.css';
import './frame.css';

export function Section({
	children,
	band = false,
	className = '',
	id,
}: {
	children: ReactNode;
	band?: boolean;
	className?: string;
	id?: string;
}) {
	return (
		<section id={id} className={band ? 'as-band' : ''}>
			<div className={'as-width as-slice ' + className}>{children}</div>
		</section>
	);
}
export function Hero({
	title,
	children,
	drawing,
	ticket,
}: {
	title: ReactNode;
	children: ReactNode;
	drawing: ReactNode;
	ticket?: ReactNode;
}) {
	return (
		<>
			<section className="as-width as-hero">
				<div className="as-intro">
					<h1>{title}</h1>
					<p>{children}</p>
					{ticket ?? (
						<div className="as-actions">
							<Link className="as-start" href={CLAIM_HREF}>
								Get started free
							</Link>
							<Connect />
						</div>
					)}
					<div className="as-clients">
						{['Claude', 'ChatGPT', 'Cursor', 'Codex'].map((name, i) => (
							<span key={name}>
								{i === 3 ? (
									<svg
										aria-hidden="true"
										width="21"
										height="21"
										viewBox="0 0 24 24"
										strokeWidth="2"
										stroke="currentColor"
										fill="none"
									>
										<path d="M6 20C0 19 0 10 5 9C6 1 18 1 19 9C25 11 23 20 18 20Z M7 10L10.5 13L7 16M12 16H17" />
									</svg>
								) : (
									<i
										style={{
											maskImage: `url(/clients/${['claude', 'chatgpt', 'cursor-light'][i]}.svg)`,
										}}
									/>
								)}
								{name}
							</span>
						))}
						{ticket && (
							<a href="/lab/home/connect" className="as-link">
								30+ agents
							</a>
						)}
					</div>
				</div>
				{drawing}
			</section>
			{!ticket && (
				<div className="as-band">
					<div className="as-width as-works">
						<span className="as-sign">Also works with</span>
						{[
							'VS Code',
							'Windsurf',
							'Raycast',
							'Zed',
							'Warp',
							'Goose',
							'Vercel AI SDK',
						].map((name) => (
							<span key={name}>{name}</span>
						))}
						<a className="as-link" href="/lab/home/connect">
							30+ agents
						</a>
					</div>
				</div>
			)}
			{/* Customer marks belong here once each company opts in. */}
		</>
	);
}

export function Cases({
	jobs = cases.slice(0, 6),
	band = false,
}: {
	jobs?: typeof cases;
	band?: boolean;
}) {
	return (
		<Section band={band}>
			<div className="as-heading">
				<h2>Ask your agent to work across apps.</h2>
				<Link className="as-link" href="/lab/home/use-cases">
					All use cases
				</Link>
			</div>
			<div
				className={'as-grid as-cases ' + (jobs.length === 2 ? 'as-two' : '')}
			>
				{jobs.map(({ name, slug, summary, apps }) => (
					<Link key={slug} href={'/lab/home/use-cases/' + slug}>
						<div className="as-icons">
							{apps.map((id) => (
								<AppMark id={id} key={id} />
							))}
							<span>{apps.map(useCaseAppName).join(' · ')}</span>
						</div>
						<h3>{name}</h3>
						<p>{summary}</p>
						<StoryArt slug={slug} />
					</Link>
				))}
			</div>
		</Section>
	);
}
export function FAQ({ groups }: { groups: Questions }) {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: Object.values(groups)
			.flat()
			.map(([name, text]) => ({
				'@type': 'Question',
				name,
				acceptedAnswer: { '@type': 'Answer', text },
			})),
	};
	return (
		<Section className="as-half as-faq" id="faq">
			<h2>
				Frequently asked
				<br />
				questions.
			</h2>
			<QuestionsList groups={groups} />
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: escapeJsonLd(JSON.stringify(schema)),
				}}
			/>
		</Section>
	);
}
function Close({ scene }: { scene?: ReactNode }) {
	return (
		<section className="as-band as-end">
			<div className="as-width as-slice as-half as-close">
				<div>
					<h2>
						One URL.
						<br />
						Any agent.
					</h2>
					<Link className="as-start" href={CLAIM_HREF}>
						Start free
					</Link>
				</div>
				<div className="as-setup">
					<span>Paste this prompt into your agent</span>
					<Copy text={prompt} />
					<span>Or add Corsair as an MCP server</span>
					<Copy text={MCP_URL} />
				</div>
			</div>
			<OnView className={scene ? 'as-depart' : 'as-sketch'}>
				{scene ?? <Terminus />}
			</OnView>
		</section>
	);
}
const columns = {
	Product: [
		...slugs.map((slug) => [products[slug].name, home + '/' + slug]),
		['Approvals', home + '/approvals'],
		['Paid APIs', home + '/paid-apis'],
		['Connect an agent', home + '/connect'],
		['Pricing', '/lab/home/pricing'],
	],
	Developers: [
		['Open-source SDK', '/lab/home/developers'],
		['MCP gateway', '/mcp-gateway'],
		['Docs', DOCS_URL],
		['GitHub', GITHUB_URL],
	],
	Resources: [
		['Integrations', '/lab/home/integrations'],
		['Use cases', '/lab/home/use-cases'],
		['Skills', '/lab/home/skills'],
		['Compare', '/lab/home/compare'],
		['Blog', '/lab/home/blog'],
	],
	Company: [
		['Security', '/lab/home/security'],
		['Partners', '/partners'],
		['Built with Corsair', '/built-with'],
		['Brand', '/brand'],
	],
};
function Footer() {
	return (
		<footer>
			<nav className="as-width" aria-label="Footer">
				{Object.entries(columns).map(([title, links]) => (
					<div key={title}>
						<strong>{title}</strong>
						{links.map(([label, url]) => (
							<a key={label} href={url}>
								{label}
							</a>
						))}
					</div>
				))}
			</nav>
			<div className="as-legal as-width">
				<span>© 2026 Demeter AI, Inc.</span>
				<a href="/privacy-policy">Privacy</a>
				<a href="/terms-of-service">Terms</a>
			</div>
			<Lettering />
		</footer>
	);
}
export function Frame({
	children,
	closing = true,
	scene,
}: {
	children: ReactNode;
	closing?: boolean;
	scene?: ReactNode;
}) {
	return (
		<div className="ah">
			<Header jobs={cases} />
			<main>
				{children}
				{closing && <Close scene={scene} />}
			</main>
			<Footer />
		</div>
	);
}
