import Link from 'next/link';

import { Mark } from '@/components/site/brand';
import { DOCS_URL, GITHUB_URL, HUB_URL } from '@/lib/site/site';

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

/**
 * The foot of the set: links in ruled cells, the base row, and the wordmark
 * as a lettering drawing on its construction lines, standing on the bottom
 * edge of the page. Only the dot of the i and the period are inked, in rust.
 */
export function CyFooter() {
	return (
		<footer className="cy-foot">
			<div className="cy-foot-inner">
				<nav className="cy-foot-table" aria-label="Footer">
					<div className="cy-foot-cell cy-foot-brand">
						<Mark />
						<p>
							One door for your agent.
							<br />
							Every app behind it.
						</p>
						<code>https://mcp.corsair.dev/mcp</code>
					</div>
					{COLUMNS.map((col) => (
						<div key={col.title} className="cy-foot-cell">
							<p className="cy-label">{col.title}</p>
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
				<div className="cy-foot-base">
					<span>
						© {new Date().getFullYear()} Corsair, operated by Demeter AI, Inc.
					</span>
					<span>SDK licensed Apache 2.0</span>
					<span className="cy-foot-drawn">
						Drawn for corsair.dev · not to scale
					</span>
				</div>
			</div>
			<Lettering />
		</footer>
	);
}

/**
 * corsair.dev lettered on construction lines, the baseline on the page's
 * bottom edge. The i is set dotless (ı) and its dot drawn as a rust square,
 * so the dot and the period are the only ink. Michroma metrics at 100 units,
 * measured in the browser: cap height 75, x-height 56.25, the dot of the i
 * 9.38 square, 6.25 into the glyph; the word is 682.77 wide.
 */
const W = 682.77;
const CAP = 75;
const XH = 56.25;
const IDOT = { x: 356.83 + 6.25, size: 9.38 };

function Lettering() {
	return (
		<div className="cy-letters" aria-hidden>
			<div className="cy-letters-box">
				<svg className="cy-letters-svg" viewBox={`-2 -92 ${W + 4} 92`}>
					<g className="cy-letters-guides">
						<line x1={-2} x2={W + 2} y1={-CAP} y2={-CAP} />
						<line x1={-2} x2={W + 2} y1={-XH} y2={-XH} />
						<line x1={-2} x2={W + 2} y1={0} y2={0} />
						<text x={W} y={-CAP - 4} textAnchor="end">
							Cap height
						</text>
						<text x={W} y={-XH - 4} textAnchor="end">
							x-height
						</text>
						<text x={0} y={-CAP - 4}>
							Lettering · corsair.dev
						</text>
					</g>
					<text className="cy-letters-word" x={0} y={0}>
						corsaır<tspan className="cy-letters-dot">.</tspan>dev
					</text>
					<rect
						className="cy-letters-idot"
						x={IDOT.x}
						y={-CAP}
						width={IDOT.size}
						height={IDOT.size}
					/>
				</svg>
			</div>
		</div>
	);
}
