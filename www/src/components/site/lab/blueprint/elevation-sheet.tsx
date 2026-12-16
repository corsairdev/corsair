import Link from 'next/link';
import type { ReactNode } from 'react';

import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { RunDetail } from './run-detail';
import { Sheet } from './sheet';

/** Sheet A-001, the first viewport: the offer, the action, and the building. */
export function ElevationSheet({
	drawing,
}: {
	/** A drawing in place of the TWA elevation. */
	drawing?: ReactNode;
} = {}) {
	return (
		<Sheet
			number="A-001"
			title="Elevation"
			scale="One URL : every app"
			labelledBy="bp-title"
			foot={
				drawing ?? (
					<figure className="bp-elevation">
						<img
							src="/lab-assets/twa-west-elevation.jpg"
							alt="Measured drawing of the TWA Flight Center’s west elevation: two concrete wing roofs meeting over a central glass entrance."
							width={3500}
							height={670}
						/>
						<figcaption>
							<span>
								West elevation · TWA Flight Center, Eero Saarinen, 1962
							</span>
							<span>Historic American Buildings Survey</span>
						</figcaption>
					</figure>
				)
			}
		>
			<div className="bp-hero">
				<div className="bp-hero-copy">
					<h1 id="bp-title">
						Your agent,
						<br />
						at work in every app.
					</h1>
					<p className="bp-lede">
						One MCP URL connects Claude, ChatGPT, Cursor or Codex to 1,000+
						apps. It reads, writes and files for you, and asks before anything
						it can’t undo.
					</p>
					<div className="bp-actions">
						<Link href={CLAIM_HREF} className="bp-cta">
							Get started free
						</Link>
						<CopyPrompt />
					</div>
				</div>

				<div className="bp-hero-detail">
					<RunDetail />
				</div>
			</div>
		</Sheet>
	);
}
