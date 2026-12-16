import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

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
				{/* The brand mark (components/site/brand.tsx), drawn large. */}
				<svg viewBox="0 0 64 64" className="dark-hero-mark">
					<defs>
						<linearGradient id="dh-ink" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0" stopColor="#4b4d53" />
							<stop offset="0.55" stopColor="#2a2b30" />
							<stop offset="1" stopColor="#18191c" />
						</linearGradient>
						<linearGradient id="dh-rust" x1="0" y1="0" x2="1" y2="1">
							<stop offset="0" stopColor="#d0623f" />
							<stop offset="1" stopColor="#8a3420" />
						</linearGradient>
					</defs>
					<polygon
						points="30,4 30,34 60,34 34,60 4,60 4,30"
						fill="url(#dh-ink)"
					/>
					<rect x="30" y="4" width="30" height="30" fill="url(#dh-rust)" />
				</svg>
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
