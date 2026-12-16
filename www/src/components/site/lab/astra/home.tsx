import Link from 'next/link';
import { Mark, Wordmark } from '@/components/site/brand';
import { ThemeToggle } from '@/components/site/theme-toggle';

import {
	CLAIM_HREF,
	DOCS_URL,
	GITHUB_URL,
	hubMeSignInUrl,
	MCP_DOCS_URL,
	MCP_URL,
} from '@/lib/site-links';
import { Approvals, Copy } from './controls';
import { Arch, Archive, Junction, Safe, Terminus } from './details';
import { Station } from './station';
import './astra.css';

const prompt = 'Set me up with Corsair: corsair.dev/skill.md';

function Brand() {
	return (
		<Link href="/" className="as-logo" aria-label="Corsair home">
			<Mark />
			<Wordmark />
		</Link>
	);
}
function Header() {
	return (
		<header>
			<div className="as-width as-bar">
				<Brand />
				<nav aria-label="Main">
					<a href="#route">How it works</a>
					<Link href="/integrations">Integrations</Link>
					<Link href="/pricing">Pricing</Link>
					<a href={DOCS_URL}>Docs</a>
				</nav>
				<ThemeToggle />
				<a className="as-login" href={hubMeSignInUrl()}>
					Sign in
				</a>
			</div>
		</header>
	);
}
function Hero() {
	return (
		<section className="as-width as-hero">
			<div className="as-intro">
				<h1>
					One gateway.
					<br />
					1,000+ apps.
				</h1>
				<p>
					Give your AI agent one MCP URL to read files, send emails and update
					issues across your apps. You decide what needs approval.
				</p>
				<div className="as-actions">
					<Link className="as-start" href={CLAIM_HREF}>
						Get started free
					</Link>
					<Copy label="Copy setup prompt" text={prompt} />
				</div>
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
				</div>
			</div>
			<Station />
		</section>
	);
}

export function Astra() {
	return (
		<div className="astra">
			<Header />
			<main>
				<Hero />
				<Route />
				<Approvals />
				<Directory />
				<Storage />
				<Start />
			</main>
			<Footer />
		</div>
	);
}

const stops = [
	['Stripe', 'Find the duplicate charge', 'charges.list'],
	['Linear', 'Flag the billing issue', 'issues.update'],
	['Stripe', 'Refund the extra charge', 'refunds.create'],
];
function Route() {
	return (
		<section className="as-band" id="route">
			<div className="as-width as-slice as-half">
				<div>
					<span className="as-sign">How it works</span>
					<h2>
						One request.
						<br />
						Two apps.
					</h2>
					<p>
						“Check Stripe for a duplicate charge, flag it in Linear and refund
						the extra payment.”
					</p>
				</div>
				<div className="as-route">
					<div className="as-switch">
						<Junction />
						<i />
						<i />
						<i />
					</div>
					<ol>
						{stops.map(([app, task, op]) => (
							<li key={op}>
								<strong>{task}</strong>
								<code>
									{app.toLowerCase()}.{op}
								</code>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
}

// Operation counts from explorer/data/catalog.json, counts.api.
const apps = [
	['GitHub', '1250', 'Merge a pull request'],
	['Gmail', '24', 'Send an email'],
	['Slack', '142', 'Post a message'],
	['Linear', '431', 'Update an issue'],
	['Stripe', '557', 'Create a refund'],
	['Notion', '74', 'Create a page'],
];

function Directory() {
	return (
		<section className="as-width as-slice as-rule">
			<div className="as-deck">
				<div>
					<span className="as-sign">Integrations</span>
					<h2>
						Every operation
						<br />
						in 1,000+ apps.
					</h2>
				</div>
				<div>
					<p>
						Connect an app once and your agent can use its full API, including
						reads, writes and files.
					</p>
					<Link className="as-link" href="/integrations">
						Browse all integrations
					</Link>
				</div>
			</div>
			<div className="as-arcade">
				{apps.map(([name, count, example]) => {
					const id = name.toLowerCase();
					return (
						<Link key={id} href={`/integrations/${id}`}>
							<div>
								<Arch />
								<Insignia app={id} />
							</div>
							<strong>{name}</strong>
							<span>{example}</span>
							<small>{Number(count).toLocaleString('en-US')} operations</small>
						</Link>
					);
				})}
			</div>
		</section>
	);
}
function Storage() {
	return (
		<section className="as-width as-rule as-slice as-storage">
			<article>
				<Safe />
				<span className="as-sign">Credentials</span>
				<h2>Keys stay in Corsair.</h2>
				<p>
					Corsair signs each request with the right credential. Your agent never
					sees an API key.
				</p>
				<Link className="as-link" href="/security">
					Security
				</Link>
			</article>
			<article>
				<Archive />
				<span className="as-sign">Memory</span>
				<h2>You own the history.</h2>
				<p>
					Connect a Git repository you own. Each memory is a Markdown file you
					can read, edit or restore.
				</p>
				<a className="as-link" href={`${MCP_DOCS_URL}#memories`}>
					How memory works
				</a>
			</article>
		</section>
	);
}
function Start() {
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
						Get started free
					</Link>
				</div>
				<div className="as-setup">
					<span>Paste this prompt into your agent</span>
					<Copy text={prompt} />
					<span>Or add Corsair as an MCP server</span>
					<Copy text={MCP_URL} />
				</div>
			</div>
			<Terminus />
		</section>
	);
}

function Footer() {
	return (
		<footer className="as-width">
			<Brand />
			<nav aria-label="Footer">
				<Link href="/integrations">Integrations</Link>
				<Link href="/skills">Skills</Link>
				<Link href="/pricing">Pricing</Link>
				<a href={DOCS_URL}>Docs</a>
				<a href={GITHUB_URL}>Open-source SDK</a>
				<Link href="/privacy-policy">Privacy</Link>
				<Link href="/terms-of-service">Terms</Link>
			</nav>
		</footer>
	);
}

const signs: Record<string, React.ReactNode> = {
	github: (
		<path d="M16 1a15 15 0 0 0 -4.7 29.25c.75.14 1-.32 1-.73v-2.9c-4.18.9-5-1.78-5-1.78-.71-1.72-1.7-2.16-1.7-2.16-1.34-.95.12-.92.12-.92 1.49.1 2.29 1.54 2.29 1.54 1.34 2.31 3.51 1.64 4.36 1.26.12-.98.51-1.64.94-2.01-3.33-.37-6.82-1.66-6.82-7.43 0-1.6.58-2.98 1.54-4.05-.15-.38-.67-1.91.15-3.98 0 0 1.26-.42 4.13 1.53a14 14 0 0 1 7.48 0c2.87-1.95 4.13-1.53 4.13-1.53.82 2.07.3 3.6.15 3.98.96 1.07 1.54 2.45 1.54 4.05 0 5.77-3.49 7.06-6.82 7.43.54.47 1.02 1.38 1.02 2.78v4.19c0 .41.25.87 1 .73A15 15 0 0 0 16 1Z" />
	),
	gmail: (
		<path d="M1 26V7Q1 3 5 5L16 13L27 5Q31 3 31 7V26Q31 28 29 28H25V14L16 21L7 14V28H3Q1 28 1 26Z" />
	),
	slack: [0, 90, 180, 270].map((a) => (
		<g key={a} transform={`rotate(${a} 16 16)`}>
			<path d="M5 15a3.4 3.4 0 0 1 0 -6.8H11.6a3.4 3.4 0 0 1 0 6.8Z" />
			<path d="M15 7H12a3 3 0 1 1 3 -3Z" />
		</g>
	)),
	linear: (
		<>
			<circle cx="16" cy="16" r="15" />
			<path
				stroke="var(--background)"
				strokeWidth="2"
				d="M1 1l30 30M1 10l21 21M1 19l12 12"
			/>
		</>
	),
	stripe: (
		<>
			<rect x="1" y="1" width="30" height="30" rx="4" />
			<path fill="var(--background)" d="M8 23V13L24 9V19Z" />
		</>
	),
	notion: (
		<>
			<path
				d="M1 4L23 2L31 8V29L9 31L1 24ZM5 6L10 10L27 8L22 5ZM10 12V29L29 27V10Z"
				fillRule="evenodd"
			/>
			<path d="M12 14H17L23 22V15H21V13L27 12V14L25 15V26H22L16 18V25H18V27H12V25H14V16H12Z" />
		</>
	),
};
function Insignia({ app }: { app: string }) {
	return (
		<svg className="as-insignia" aria-hidden="true" viewBox="0 0 32 32">
			{signs[app]}
		</svg>
	);
}
