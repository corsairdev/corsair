import Link from 'next/link';

import { Mark } from '@/components/site/brand';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { RunCard } from './run-card';

/**
 * The first view, as on /lab/blueprint: the offer and the action, the TWA
 * west elevation printed into the paper, and the request card resting half
 * on the building. The section below is the same building, cut open.
 */
export function Hero() {
	return (
		<section
			id="walk-elevation"
			className="wk-sheet"
			aria-labelledby="wk-title"
		>
			<div className="wk-hero">
				<div className="wk-hero-copy">
					<h1 id="wk-title">
						Your agent,
						<br />
						at work in every app.
					</h1>
					<p className="wk-lede">
						One MCP URL connects Claude, ChatGPT, Cursor or Codex to 1,000+
						apps. It reads, writes and files for you, and{' '}
						<span className="wk-pen-line">
							asks before anything it can’t undo
						</span>
						.
					</p>
					<div className="wk-actions">
						<Link href={CLAIM_HREF} className="wk-cta">
							Get started free
						</Link>
						<CopyPrompt />
					</div>
				</div>
				<div className="wk-hero-detail">
					<RunCard />
				</div>
			</div>
			<figure className="wk-elevation">
				<img
					src="/lab-assets/twa-west-elevation.jpg"
					alt="Measured drawing of the TWA Flight Center’s west elevation: two concrete wing roofs meeting over a central glass entrance."
					width={3500}
					height={670}
				/>
				<figcaption>
					<span>West elevation · TWA Flight Center, Eero Saarinen, 1962</span>
					<span>Historic American Buildings Survey</span>
				</figcaption>
			</figure>
			<footer className="wk-strip" aria-label="Sheet A-001">
				<span className="wk-strip-project">
					<Mark className="wk-strip-mark" />
					corsair.dev
				</span>
				<span>Elevation</span>
				<span>Section A–A follows the request inside</span>
				<span className="wk-strip-number">A-001</span>
			</footer>
		</section>
	);
}
