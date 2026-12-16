import Link from 'next/link';

import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import type { StackLayout } from './stack-drawing';
import { StackDrawing } from './stack-drawing';
import './stack.css';

const DESK: StackLayout = {
	name: 'desk',
	width: 660,
	height: 620,
	x0: 180,
	y0: 140,
	W: 468,
	a: 120,
	H: 22,
	G: 220,
	cols: 13,
	rows: 4,
	icon: 18,
	agentCols: [1, 4, 7, 10],
	agentRow: 1,
	agentChip: 'row',
	bands: {
		agents: 'your agent · any MCP client',
		corsair: 'one MCP URL · holds every key · asks before it can’t undo',
		apps: '1,000+ apps · every operation',
	},
	text: { band: 11.5, label: 12, chip: 13, mono: 12 },
	corsairRow: 0.2,
	tagDrop: 0,
};

const PHONE: StackLayout = {
	name: 'phone',
	width: 358,
	height: 362,
	x0: 120,
	y0: 64,
	W: 232,
	a: 52,
	H: 18,
	G: 132,
	cols: 8,
	rows: 3,
	icon: 14,
	agentCols: [1, 3, 5, 7],
	agentRow: 0,
	agentChip: 'stack',
	bands: {
		agents: 'your agent · any MCP client',
		corsair: 'holds every key · asks before it can’t undo',
		apps: '1,000+ apps · every operation',
	},
	text: { band: 9.5, label: 10, chip: 10, mono: 9.5 },
	corsairRow: 0.22,
	tagDrop: 2,
};

/**
 * The stack, labelled: your agent on top, every app underneath, Corsair in
 * between. One call goes all the way down; a refund stops at Corsair.
 */
export function StackHero() {
	return (
		<div className="stk">
			<SiteHeader />
			<main>
				<section className="stk-hero" aria-labelledby="stk-title">
					<div className="stk-copy">
						<h1 id="stk-title">
							Your agent on top. <br className="stk-br" />
							Every app underneath. <br className="stk-br" />
							Corsair in between.
						</h1>
						<p className="stk-lede">
							Add one MCP URL to Claude, ChatGPT, Cursor or Codex and it can
							read, write and file in 1,000+ apps. Corsair holds every key, so
							the agent never sees one, and asks you before anything it can’t
							undo.
						</p>
						<div className="stk-actions">
							<Link href={CLAIM_HREF} className="stk-cta">
								Get started free
							</Link>
							<CopyPrompt />
						</div>
					</div>
					<figure className="stk-figure">
						<StackDrawing L={DESK} />
						<StackDrawing L={PHONE} />
					</figure>
				</section>
			</main>
		</div>
	);
}
