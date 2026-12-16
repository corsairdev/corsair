import Link from 'next/link';

import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { RunCard } from './run-card';
import './drawing.css';

/**
 * A modern page with one archival material: the West Elevation of Saarinen's
 * TWA Flight Center (1962) from the Historic American Buildings Survey,
 * printed into the paper, with the product laid over it on a plane.
 */
export function DrawingHero() {
	return (
		<div className="dw">
			<SiteHeader />
			<main>
				<section className="dw-hero" aria-labelledby="dw-title">
					<div className="dw-copy">
						<h1 id="dw-title">
							Your agent,
							<br />
							at work in every app.
						</h1>
						<p className="dw-lede">
							One MCP URL connects Claude, ChatGPT, Cursor or Codex to 1,000+
							apps. It reads, writes and files for you, and asks before anything
							it can’t undo.
						</p>
						<div className="dw-actions">
							<Link href={CLAIM_HREF} className="dw-cta">
								Get started free
							</Link>
							<CopyPrompt />
						</div>
					</div>
					<div className="dw-run">
						<RunCard />
					</div>
					<figure className="dw-plate">
						<img
							src="/lab-assets/twa-west-elevation.jpg"
							alt="Measured drawing of the TWA Flight Center’s west elevation: two concrete wing roofs meeting over a central glass entrance."
							width={3500}
							height={670}
						/>
						<figcaption>
							<span>TWA Flight Center, Eero Saarinen, 1962</span>
							<span>West elevation · Historic American Buildings Survey</span>
						</figcaption>
					</figure>
				</section>
				<p className="dw-works">
					Works with Claude, ChatGPT, Cursor, Codex and any MCP client · 1,000+
					apps · every operation, not a trimmed set
				</p>
			</main>
		</div>
	);
}
