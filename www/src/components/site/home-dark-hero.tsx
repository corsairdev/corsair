import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { HeroGrid } from '@/components/site/hero-grid';
import { CodeLine } from '@/components/site/reading/code-line';
import { CLAIM_HREF, MCP_URL } from '@/lib/site-links';

/**
 * The landing's first screen: the Corsair mark, very large, tilted and
 * softened into the dark, with the product told in one corner. The picture
 * sets the mood; the corner does the explaining.
 */
export function HomeDarkHero() {
	return (
		<section className="dark-hero" aria-labelledby="dark-hero-title">
			<div className="dark-hero-art" aria-hidden>
				<HeroGrid />
				<div className="dark-hero-grain" />
			</div>

			<div className="dark-hero-corner">
				<h1 id="dark-hero-title" className="dark-hero-title">
					Give your agent every app. Keep the final say.
				</h1>
				<p className="dark-hero-lede">
					Corsair connects Claude, ChatGPT, Cursor and Codex to 1,000+ apps
					through one MCP address. It asks before your agent changes anything,
					and remembers in a git repo you own.
				</p>
				<div className="dark-hero-actions">
					<Link
						href={CLAIM_HREF}
						className="reading-button"
						data-variant="primary"
					>
						Get started free
						<ArrowRight size={16} weight="bold" aria-hidden />
					</Link>
					<CodeLine code={MCP_URL} className="dark-hero-url" />
				</div>
				<p className="dark-hero-note">Free to start. No card.</p>
			</div>

			<p className="dark-hero-works">
				Works in Claude · ChatGPT · Cursor · Codex
			</p>
		</section>
	);
}
