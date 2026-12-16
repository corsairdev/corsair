import Link from 'next/link';

import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { RunDetail } from './run-detail';
import { Sheet } from './sheet';

/** Sheet A-001, the first viewport: the offer, the action, and the building. */
export function ElevationSheet() {
	return (
		<Sheet
			number="A-001"
			title="Elevation"
			scale="One URL : every app"
			labelledBy="bp-title"
			notes={[
				'Paste one MCP URL into Claude, ChatGPT, Cursor or Codex.',
				'Your agent can then read, write and file in 1,000+ apps, with every operation each app has.',
				'Reads and writes run on their own. Anything it can’t undo waits for your OK.',
				'Corsair holds every key. The agent never sees one.',
			]}
			foot={
				<figure className="bp-elevation">
					<img
						src="/lab-assets/twa-west-elevation.jpg"
						alt="Measured drawing of the TWA Flight Center’s west elevation: two concrete wing roofs meeting over a central glass entrance."
						width={3500}
						height={670}
					/>
					<span className="bp-elevation-callout" aria-hidden>
						<span className="bp-callout-dot">1</span>
					</span>
					<figcaption>
						<span>West elevation · TWA Flight Center, Eero Saarinen, 1962</span>
						<span>Drawing: Historic American Buildings Survey</span>
					</figcaption>
				</figure>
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
						One URL connects your agent to the apps you already use, and asks
						you before anything it can’t take back.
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
