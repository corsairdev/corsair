import Link from 'next/link';

import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';

/**
 * The first view: the offer and the action over one large, well-made drawing.
 * The 1962 west elevation of Saarinen's TWA Flight Center runs edge to edge,
 * enlarged so the entrance is the centrepiece and the wings run off the page,
 * with drafting notes on it that tell the product: one door, every app behind.
 */
export function HeroDrawing() {
	return (
		<section id="a-001" className="bpx" aria-labelledby="bpx-title">
			<div className="bpx-copy">
				<h1 id="bpx-title">
					Your agent,
					<br />
					at work in every app.
				</h1>
				<p className="bpx-lede">
					One MCP URL connects Claude, ChatGPT, Cursor or Codex to 1,000+ apps.
					It reads, writes and files for you, and asks before anything it can’t
					undo.
				</p>
				<div className="bpx-actions">
					<Link href={CLAIM_HREF} className="bp-cta">
						Get started free
					</Link>
					<CopyPrompt />
				</div>
			</div>

			<figure className="bpx-figure">
				<div className="bpx-stage">
					<img
						src="/lab-assets/twa-west-elevation.jpg"
						alt="Measured drawing of the TWA Flight Center’s west elevation: two concrete wing roofs meeting over a central glass entrance."
						width={3500}
						height={670}
					/>
					<svg
						className="bpx-notes"
						viewBox="0 0 3500 670"
						aria-hidden
						preserveAspectRatio="xMidYMid meet"
					>
						{/* red pen around the entrance: one door */}
						<path className="bpx-red" d={cloud(1500, 470, 500, 196, 30)} />
						<g className="bpx-red-note">
							<polyline points="2000,640 2060,760 2220,760" />
							<text x="2232" y="772">
								One door: mcp.corsair.dev/mcp
							</text>
						</g>
						{/* who comes in: under the ground line */}
						<g className="bpx-leader">
							<circle cx="1600" cy="640" r="7" />
							<polyline points="1600,640 1540,760 1300,760" />
							<text x="1288" y="772" textAnchor="end">
								Claude, ChatGPT, Cursor and Codex come in here
							</text>
						</g>
						{/* the wings: above the roof */}
						<g className="bpx-leader">
							<circle cx="700" cy="200" r="7" />
							<polyline points="700,200 820,-50 1180,-50" />
							<circle cx="2800" cy="200" r="7" />
							<polyline points="2800,200 2680,-50 2320,-50" />
							<text x="1750" y="-38" textAnchor="middle">
								Every app behind it: gmail, slack, stripe, github and 1,000+
								more
							</text>
						</g>
					</svg>
				</div>
				<figcaption>
					West elevation · TWA Flight Center, Eero Saarinen, 1962 · Historic
					American Buildings Survey
				</figcaption>
			</figure>
		</section>
	);
}

/** A revision cloud path around a rectangle (x, y, w, h), arcs of about `size`. */
function cloud(x: number, y: number, w: number, h: number, size: number) {
	const parts = [`M ${x} ${y}`];
	const run = (x0: number, y0: number, x1: number, y1: number) => {
		const len = Math.hypot(x1 - x0, y1 - y0);
		const n = Math.max(2, Math.round(len / size));
		const r = len / n / 2 + 1;
		for (let i = 1; i <= n; i++) {
			const px = x0 + ((x1 - x0) * i) / n;
			const py = y0 + ((y1 - y0) * i) / n;
			parts.push(`A ${r} ${r} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)}`);
		}
	};
	run(x, y, x + w, y);
	run(x + w, y, x + w, y + h);
	run(x + w, y + h, x, y + h);
	run(x, y + h, x, y);
	return parts.join(' ');
}
