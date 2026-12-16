import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { ThemeToggle } from '@/components/site/theme-toggle';
import { DOCS_URL } from '@/lib/site/site';
import { CLAIM_HREF, hubMeSignInUrl } from '@/lib/site-links';

const NAV = [
	{ label: 'Integrations', href: '/integrations' },
	{ label: 'Skills', href: '/skills' },
	{ label: 'Pricing', href: '/pricing' },
	{ label: 'Docs', href: DOCS_URL },
];

/**
 * The set's top border: the mark, the nav and the actions sit in a strip
 * ruled like the edge of a sheet. "Get started" stays chalk here; the hero's
 * button is the one rust action on the first screen.
 */
export function LvHeader() {
	return (
		<header className="lv-head">
			<div className="lv-head-bar">
				<Link className="lv-head-brand" href="/" aria-label="corsair.dev home">
					<Mark />
					<Wordmark />
				</Link>
				<nav className="lv-head-nav" aria-label="Site">
					{NAV.map((l) => (
						<a key={l.label} href={l.href}>
							{l.label}
						</a>
					))}
				</nav>
				<div className="lv-head-actions">
					<ThemeToggle />
					<a className="lv-head-signin" href={hubMeSignInUrl()}>
						Sign in
					</a>
					<Link className="lv-head-start" href={CLAIM_HREF}>
						Get started
					</Link>
					<details className="lv-head-menu">
						<summary>Menu</summary>
						<nav aria-label="Site">
							{NAV.map((l) => (
								<a key={l.label} href={l.href}>
									{l.label}
								</a>
							))}
							<a href={hubMeSignInUrl()}>Sign in</a>
						</nav>
					</details>
				</div>
			</div>
		</header>
	);
}
