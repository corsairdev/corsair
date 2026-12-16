import type { Metadata } from 'next';
import Link from 'next/link';

import { CopyPrompt } from '@/components/site/lab/pixel/copy-prompt';
import { PixelScene } from '@/components/site/lab/pixel/pixel-scene';
import { DESKTOP, PHONE } from '@/components/site/lab/pixel/world';
import { SiteHeader } from '@/components/site/site-header';
import { CLAIM_HREF } from '@/lib/site-links';

import '@/components/site/lab/pixel/pixel.css';

export const metadata: Metadata = {
	title: 'Pixel · homepage variant',
	robots: { index: false },
};

export default function PixelHome() {
	return (
		<div className="px">
			<SiteHeader />
			<main>
				<section className="px-hero" aria-labelledby="px-h1">
					<div className="wrap px-copy">
						<h1 id="px-h1">One URL puts your agent to work in every app.</h1>
						<p className="px-lede">
							Add <code>mcp.corsair.dev/mcp</code> to Claude, ChatGPT, Cursor or
							Codex, and it can read, write and file in 1,000+ apps. Corsair
							holds every key.
						</p>
						<div className="px-actions">
							<Link href={CLAIM_HREF} className="btn primary">
								Get started free
							</Link>
							<CopyPrompt />
						</div>
					</div>
					<div
						className="px-stage"
						role="img"
						aria-label="A landscape of app buildings drawn in square blocks. The Corsair block stands in the middle with an agent's cursor on it, and a call travels from it, block by block, to one app at a time."
					>
						<PixelScene spec={DESKTOP} className="px-wide" />
						<PixelScene spec={PHONE} className="px-narrow" />
					</div>
				</section>
			</main>
		</div>
	);
}
