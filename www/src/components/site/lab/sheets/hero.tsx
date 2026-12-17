import Link from 'next/link';

import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { RunCard } from './run-card';
import { Sheet } from './sheet';
import { TwaElevation } from './twa-elevation';

/**
 * Sheet A-001, the first viewport: the offer, the action, one request, and
 * the TWA elevation drawn live under them (the TWA live hero, as it is).
 */
export function Hero() {
	return (
		<Sheet
			number="A-001"
			title="Elevation"
			scale="One URL : every app"
			labelledBy="ss-title"
			foot={<TwaElevation />}
		>
			<div className="ss-hero">
				<div className="ss-hero-copy">
					<h1 id="ss-title">
						Your agent,
						<br />
						at work in every app.
					</h1>
					<p className="ss-lede">
						One MCP URL connects Claude, ChatGPT, Cursor or Codex to 1,000+
						apps. It reads, writes and files for you, and{' '}
						<span className="ss-pen">asks before anything it can’t undo</span>.
					</p>
					<div className="ss-actions">
						<Link href={CLAIM_HREF} className="ss-cta">
							Get started free
						</Link>
						<CopyPrompt />
					</div>
				</div>
				<div className="ss-hero-detail">
					<RunCard />
				</div>
			</div>
		</Sheet>
	);
}
