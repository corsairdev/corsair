import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { HeroLive } from '@/components/site/hero-live';
import { CodeLine } from '@/components/site/reading/code-line';
import { CLAIM_HREF, MCP_URL } from '@/lib/site-links';

/**
 * The landing's first screen: the Corsair mark, very large, tilted and
 * softened into the dark, with the product told in one corner. The picture
 * sets the mood; the corner does the explaining.
 */
export function HomeDarkHero() {
	return (
		<section
			className="dark-hero dark-hero-live"
			aria-labelledby="dark-hero-title"
		>
			<div className="dh-inner">
				<HeroLive />
				<div className="dh-under">
					<p className="dark-hero-lede">
						One MCP address connects Claude, ChatGPT, Cursor and Codex to 1,000+
						apps. Memory lives in a git repo you own.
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
				</div>
			</div>
		</section>
	);
}
