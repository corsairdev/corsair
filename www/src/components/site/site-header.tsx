import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { ThemeToggle } from '@/components/site/theme-toggle';
import { DOCS_URL } from '@/lib/site/site';

export function SiteHeader() {
	return (
		<header className="topbar">
			<div className="wrap">
				<Link className="brand" href="/">
					<Mark />
					<Wordmark />
				</Link>
				<nav className="topnav" aria-label="Site">
					<Link href="/mcp-gateway">MCP Gateway</Link>
					<Link href="/integrations">Integrations</Link>
					<Link href="/skills">Skills</Link>
					<Link href="/developers">Hub</Link>
					<Link href="/blog">Blog</Link>
					<Link href="/pricing">Pricing</Link>
					<a href={DOCS_URL}>Docs</a>
				</nav>
				<ThemeToggle />
			</div>
		</header>
	);
}
