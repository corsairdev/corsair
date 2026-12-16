import Link from 'next/link';

import { DOCS_URL, GITHUB_URL, HUB_URL } from '@/lib/site/site';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
	{
		title: 'Product',
		links: [
			{ label: 'How it works', href: '/#how-it-works' },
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
			{ label: 'Built with Corsair', href: '/built-with' },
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

// Copied from ../blueprint/bp-footer.tsx (read-only there): the same footer
// without the TWA drawing credit, which this page doesn't carry.

/**
 * The bottom of the last sheet: a construction detail of the mark, then the
 * links set as a ruled title block, then the base row (rights, licence,
 * drawing credit, revision).
 */
export function IgFooter() {
	return (
		<footer className="bpf">
			<div className="bpf-inner">
				<div className="bpf-top">
					<figure className="bpf-detail">
						<MarkDetail />
						<figcaption>
							<span className="bp-tag">Detail · the mark</span>
						</figcaption>
					</figure>
					<div className="bpf-claim">
						<p className="bpf-line">
							One face your agent talks to.
							<br />
							Every app behind it.
						</p>
						<p className="bpf-url">
							<span className="bp-tag">MCP URL</span>
							<code>https://mcp.corsair.dev/mcp</code>
						</p>
					</div>
				</div>

				<nav className="bpf-table" aria-label="Footer">
					{COLUMNS.map((col) => (
						<div key={col.title} className="bpf-cell">
							<p className="bp-tag">{col.title}</p>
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

				<div className="bpf-base">
					<span>
						© {new Date().getFullYear()} Corsair, operated by Demeter AI, Inc.
					</span>
					<span>SDK licensed Apache 2.0</span>
					<span className="bpf-rev">
						<span className="bp-tag">Rev</span> A · Integration sheets drawn
					</span>
				</div>
			</div>
			<LetteringDrawing />
		</footer>
	);
}

/**
 * The wordmark as a drawing of lettering: outline letters set on labelled
 * construction lines, cropped by the edge of the page. Only the dot is inked,
 * in rust, as it is in the logo.
 */
function LetteringDrawing() {
	// Michroma metrics at 200 units: cap height ≈ 146, x-height ≈ 116.
	const base = 250;
	const cap = base - 146;
	const x = base - 116;
	return (
		<div className="bpf-letters" aria-hidden>
			<svg viewBox="0 84 1240 150" preserveAspectRatio="xMinYMin meet">
				<g className="bpf-guides">
					<line x1="0" x2="1240" y1={cap} y2={cap} />
					<line x1="0" x2="1240" y1={x} y2={x} />
					<line x1="0" x2="1240" y1={base} y2={base} />
					<text x="1236" y={cap - 8} textAnchor="end">
						CAP HEIGHT
					</text>
					<text x="1236" y={x - 8} textAnchor="end">
						X-HEIGHT
					</text>
					<text x="1236" y={base - 8} textAnchor="end">
						BASELINE
					</text>
				</g>
				<text
					className="bpf-word"
					x="0"
					y={base}
					textLength="1100"
					lengthAdjust="spacingAndGlyphs"
				>
					corsair<tspan className="bpf-dot">.</tspan>dev
				</text>
			</svg>
		</div>
	);
}

/**
 * The Block mark drawn as a construction detail: the rust face, the extrusion
 * hatched at 45°, dimension lines and two notes on what each part means.
 */
function MarkDetail() {
	// mark geometry (64-unit viewBox in brand.tsx) at 4x: face 120 square, extrusion 104 at 45°
	const o = { x: 150, y: 40 };
	const k = 4;
	const P = (x: number, y: number) => `${o.x + x * k},${o.y + y * k}`;
	const ext = [
		P(30, 4),
		P(30, 34),
		P(60, 34),
		P(34, 60),
		P(4, 60),
		P(4, 30),
	].join(' ');
	return (
		<svg
			className="bpf-mark"
			viewBox="0 0 520 330"
			role="img"
			aria-label="The Corsair mark: a rust square face on a hard 45 degree extrusion"
		>
			<defs>
				<pattern
					id="bpf-hatch"
					width="7"
					height="7"
					patternUnits="userSpaceOnUse"
					patternTransform="rotate(45)"
				>
					<line x1="0" y1="0" x2="0" y2="7" className="bpf-hatch" />
				</pattern>
			</defs>
			{/* extrusion: cut, hatched */}
			<polygon points={ext} className="bpf-ext" />
			<polygon points={ext} fill="url(#bpf-hatch)" />
			{/* face */}
			<rect
				x={o.x + 30 * k}
				y={o.y + 4 * k}
				width={30 * k}
				height={30 * k}
				className="bpf-face"
			/>
			{/* dimension: face width */}
			<g className="bpf-dim">
				<line x1={o.x + 30 * k} y1={o.y - 6} x2={o.x + 60 * k} y2={o.y - 6} />
				<line x1={o.x + 30 * k} y1={o.y - 12} x2={o.x + 30 * k} y2={o.y + 2} />
				<line x1={o.x + 60 * k} y1={o.y - 12} x2={o.x + 60 * k} y2={o.y + 2} />
				<line
					x1={o.x + 30 * k - 4}
					y1={o.y - 2}
					x2={o.x + 30 * k + 4}
					y2={o.y - 10}
				/>
				<line
					x1={o.x + 60 * k - 4}
					y1={o.y - 2}
					x2={o.x + 60 * k + 4}
					y2={o.y - 10}
				/>
				<text x={o.x + 45 * k} y={o.y - 14} textAnchor="middle">
					1 URL
				</text>
			</g>
			{/* 45° note */}
			<g className="bpf-dim">
				<path d={`M ${o.x + 4 * k} ${o.y + 60 * k + 14} h 70`} />
				<path
					d={`M ${o.x + 4 * k + 34} ${o.y + 60 * k + 14} a 34 34 0 0 0 -10 -24`}
				/>
				<text x={o.x + 4 * k + 42} y={o.y + 60 * k + 30}>
					45°
				</text>
			</g>
			{/* leaders */}
			<g className="bpf-leader">
				<circle cx={o.x + 52 * k} cy={o.y + 14 * k} r="3" />
				<polyline
					points={`${o.x + 52 * k},${o.y + 14 * k} ${o.x + 52 * k + 70},${o.y + 14 * k - 30} 512,${o.y + 14 * k - 30}`}
				/>
				<text x="512" y={o.y + 14 * k - 38} textAnchor="end">
					Face: the one URL
				</text>
				<circle cx={o.x + 14 * k} cy={o.y + 50 * k} r="3" />
				<polyline
					points={`${o.x + 14 * k},${o.y + 50 * k} ${o.x + 14 * k - 60},${o.y + 50 * k + 22} 8,${o.y + 50 * k + 22}`}
				/>
				<text x="0" y={o.y + 50 * k + 40}>
					Depth: every app behind it
				</text>
			</g>
		</svg>
	);
}
