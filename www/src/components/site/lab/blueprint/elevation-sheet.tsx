import Link from 'next/link';
import type { ReactNode } from 'react';

import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { RunDetail } from './run-detail';
import { Sheet } from './sheet';

/** Sheet A-001, the first viewport: the offer, the action, and the building. */
export function ElevationSheet({
	drawing,
	side,
}: {
	/** A drawing in place of the TWA elevation. */
	drawing?: ReactNode;
	/** A tall drawing: set it beside the copy instead of under it. */
	side?: boolean;
} = {}) {
	const twa = (
		<figure className="bp-elevation">
			<div className="bp-elev-stage">
				<img
					src="/lab-assets/twa-west-elevation-ink.png"
					alt="Measured drawing of the TWA Flight Center’s west elevation: two concrete wing roofs meeting over a central glass entrance."
					width={3500}
					height={670}
				/>
				{/* the glazing, lit as glass where a page turns it on (the blueprint print) */}
				<span className="bp-glass" aria-hidden />
			</div>
			<figcaption>
				<span>West elevation · TWA Flight Center, Eero Saarinen, 1962</span>
				<span>Historic American Buildings Survey</span>
			</figcaption>
		</figure>
	);
	const art = drawing ?? twa;
	return (
		<Sheet
			number="A-001"
			title="Elevation"
			scale="One URL : every app"
			labelledBy="bp-title"
			foot={side ? undefined : art}
		>
			<div className="bp-hero" data-side={side ? true : undefined}>
				<div className="bp-hero-copy">
					<h1 id="bp-title">
						Your agent,
						<br />
						at work in every app.
					</h1>
					<p className="bp-lede">
						One MCP URL connects Claude, ChatGPT, Cursor or Codex to 1,000+
						apps. It reads, writes and files for you, and{' '}
						<span className="bp-pen">asks before anything it can’t undo</span>.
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
				{side ? <div className="bp-hero-side">{art}</div> : null}
			</div>
		</Sheet>
	);
}
