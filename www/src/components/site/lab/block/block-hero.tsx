import Link from 'next/link';

import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import { BlockFigure } from './block-figure';
import { CopyPrompt } from './copy-prompt';
import './block.css';

/**
 * The Block is the world: the mark at hero scale. Its rust face is the one
 * URL your agent talks to; its extrusion is built from the apps behind it.
 */
export function BlockHero() {
	return (
		<div className="blk">
			<SiteHeader />
			<main>
				<section className="blk-hero" aria-labelledby="blk-title">
					<div className="blk-copy">
						<h1 id="blk-title">
							One URL for your agent. <br className="blk-br" />
							Every app behind it.
						</h1>
						<p className="blk-lede">
							Add one MCP URL to Claude, ChatGPT, Cursor or Codex and it can
							read, write and file in 1,000+ apps, with every operation each app
							has. Corsair holds the keys and asks before anything it can’t
							undo.
						</p>
						<div className="blk-actions">
							<Link href={CLAIM_HREF} className="blk-cta">
								Get started free
							</Link>
							<CopyPrompt />
						</div>
					</div>
					<BlockFigure />
				</section>
			</main>
		</div>
	);
}
