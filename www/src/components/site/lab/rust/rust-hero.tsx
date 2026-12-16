import Link from 'next/link';

import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyField } from './copy-field';
import { RunCard } from './run-card';
import './rust.css';

/** The Block mark drawn big: a flat paper face on its ink extrusion. */
function BigMark() {
	return (
		<svg className="rs-mark" viewBox="0 0 64 64" aria-hidden="true">
			<polygon
				points="30,4 30,34 60,34 34,60 4,60 4,30"
				className="rs-mark-ext"
			/>
			<rect x="30" y="4" width="30" height="30" className="rs-mark-face" />
		</svg>
	);
}

/**
 * Rust as the material: the first screen is one flat field of Fallingwater
 * rust, the way boat.dev floods its blue. Paper type, one big cropped mark,
 * and the product set into the field on an ink card.
 */
export function RustHero() {
	return (
		<div className="rs">
			<div className="rs-ground">
				<SiteHeader />
				<div className="rs-crop" aria-hidden="true">
					<BigMark />
				</div>
				<section className="rs-hero" aria-labelledby="rs-title">
					<h1 id="rs-title">Your agent, at work in every app you use.</h1>
					<p className="rs-lede">
						Paste one URL into Claude, ChatGPT, Cursor or Codex. It works in
						1,000+ apps, and asks before anything it can’t undo.
					</p>
					<div className="rs-actions">
						<Link href={CLAIM_HREF} className="rs-cta">
							Get started free
						</Link>
						<CopyField />
					</div>
					<div className="rs-run">
						<RunCard />
					</div>
				</section>
			</div>
			<p className="rs-proof">
				Works with Claude, ChatGPT, Cursor, Codex and any MCP client. Corsair
				holds every key; your agent never sees one.
			</p>
		</div>
	);
}
