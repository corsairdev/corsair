import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { DOCS_URL, GITHUB_URL, HUB_URL } from '@/lib/site/site';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';

const DATA = [
	{ k: 'Door', v: 'https://mcp.corsair.dev/mcp', mono: true },
	{ k: 'Agents', v: 'Claude, ChatGPT, Cursor, Codex' },
	{ k: 'Apps', v: '1,000+, every operation', mono: false },
	{ k: 'Keys', v: 'Held by Corsair, never by the agent' },
	{ k: 'Memory', v: 'A git repo you own' },
];

/**
 * The way out: the drawing's title block. The last line is the approval, and
 * the one action sits on it.
 */
export function WayOut() {
	return (
		<section id="walk-out" className="wk-out" aria-labelledby="wk-out-title">
			<div className="wk-out-copy">
				<h2 id="wk-out-title">Start with one URL.</h2>
				<p>
					Sign up free, connect the apps you use and paste the URL into your
					agent. It takes about a minute, and no code.
				</p>
			</div>
			<div className="wk-tb">
				<div className="wk-tb-head">
					<div>
						<p className="wk-tb-k">Project</p>
						<p className="wk-tb-project">
							<Mark className="wk-tb-mark" />
							corsair.dev
						</p>
					</div>
					<div className="wk-tb-sheet">
						<p className="wk-tb-k">Drawing</p>
						<p>Section A–A</p>
					</div>
				</div>
				<p className="wk-tb-title">
					One request, walked from the door to the archive
				</p>
				<dl className="wk-tb-data">
					{DATA.map((d) => (
						<div key={d.k}>
							<dt>{d.k}</dt>
							<dd className={d.mono ? 'wk-mono' : undefined}>{d.v}</dd>
						</div>
					))}
				</dl>
				<div className="wk-tb-approve">
					<div className="wk-tb-sign">
						<span className="wk-tb-by">Approved by:</span>
						<span className="wk-tb-you">You</span>
						<Link href={CLAIM_HREF} className="wk-cta">
							Get started free
						</Link>
					</div>
					<div className="wk-tb-or">
						<span>Or have your agent set it up</span>
						<CopyPrompt />
					</div>
				</div>
			</div>
		</section>
	);
}

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
	{
		title: 'Product',
		links: [
			{ label: 'Integrations', href: '/integrations' },
			{ label: 'Skills', href: '/skills' },
			{ label: 'Hub', href: '/developers' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'Sign in', href: `${HUB_URL}/login` },
		],
	},
	{
		title: 'Developers',
		links: [
			{ label: 'Docs', href: DOCS_URL },
			{
				label: 'Build an integration',
				href: `${DOCS_URL}/guides/create-your-own-plugin`,
			},
			{ label: 'GitHub', href: GITHUB_URL },
			{ label: 'Report an issue', href: `${GITHUB_URL}/issues` },
			{ label: 'Open source program', href: '/oss' },
		],
	},
	{
		title: 'Resources',
		links: [
			{ label: 'Blog', href: '/blog' },
			{ label: 'MCP gateway', href: '/mcp-gateway' },
			{ label: 'Compare', href: '/compare' },
			{ label: 'Use cases', href: '/use-cases' },
			{ label: 'Connect an agent', href: '/connect' },
		],
	},
	{
		title: 'Company',
		links: [
			{ label: 'Partners', href: '/partners' },
			{ label: 'Brand', href: '/brand' },
			{ label: 'Security', href: '/security' },
			{ label: 'Privacy', href: '/privacy-policy' },
			{ label: 'Terms', href: '/terms-of-service' },
			{ label: 'Discord', href: 'https://discord.com/invite/uNgCP3mSzU' },
			{ label: 'X', href: 'https://x.com/corsairdotdev' },
		],
	},
];

/** Links in ruled cells, the base row, and the wordmark lettered on the bottom edge. */
export function WkFooter() {
	return (
		<footer className="wkf">
			<div className="wkf-inner">
				<nav className="wkf-table" aria-label="Footer">
					<div className="wkf-cell wkf-brand">
						<Link href="/" className="wkf-logo" aria-label="Corsair home">
							<Mark />
							<Wordmark />
						</Link>
						<p>
							One door for your agent.
							<br />
							Every app behind it.
						</p>
						<code>https://mcp.corsair.dev/mcp</code>
					</div>
					{COLUMNS.map((col) => (
						<div key={col.title} className="wkf-cell">
							<p className="wkf-k">{col.title}</p>
							<ul>
								{col.links.map((l) => (
									<li key={l.label}>
										{l.href.startsWith('/') ? (
											<Link href={l.href}>{l.label}</Link>
										) : (
											<a href={l.href}>{l.label}</a>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</nav>
				<div className="wkf-base">
					<span>
						© {new Date().getFullYear()} Corsair, operated by Demeter AI, Inc.
					</span>
					<span>SDK licensed Apache 2.0</span>
					<span>TWA elevation: Historic American Buildings Survey</span>
				</div>
			</div>
			<Lettering />
		</footer>
	);
}

/**
 * corsair.dev lettered on dashed construction lines, cropped by the bottom
 * edge of the page: the svg stops a little above the baseline, so the letters
 * run off the page. The i is set dotless (ı) and its dot drawn as a rust
 * square; the period is rust too. Michroma at 100 units, measured for
 * /lab/cyanotype: cap height 75, x-height 56.25, the i's dot 9.38 square,
 * 6.25 into the glyph; the word is 682.77 wide.
 */
const LW = 682.77;
const CAP = 75;
const XH = 56.25;
const IDOT = { x: 356.83 + 6.25, size: 9.38 };
/** How much of the letters the page edge cuts off. */
const CROP = 4;

function Lettering() {
	return (
		<div className="wkf-letters" aria-hidden>
			<svg viewBox={`-2 -96 ${LW + 4} ${96 - CROP}`}>
				<g className="wkf-guides">
					<line x1={-2} x2={LW + 2} y1={-CAP} y2={-CAP} />
					<line x1={-2} x2={LW + 2} y1={-XH} y2={-XH} />
					<text x={LW} y={-CAP - 4} textAnchor="end">
						Cap height
					</text>
					<text x={LW} y={-XH - 4} textAnchor="end">
						x-height
					</text>
					<text x={0} y={-CAP - 4}>
						Lettering · corsair.dev
					</text>
				</g>
				<text className="wkf-word" x={0} y={0}>
					corsaır<tspan className="wkf-dot">.</tspan>dev
				</text>
				<rect
					className="wkf-idot"
					x={IDOT.x}
					y={-CAP}
					width={IDOT.size}
					height={IDOT.size}
				/>
			</svg>
		</div>
	);
}
