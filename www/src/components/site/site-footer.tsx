import Link from 'next/link';

import { Mark, Wordmark } from '@/components/site/brand';
import { BlockField } from '@/components/site/patterns';
import { DOCS_URL, GITHUB_URL, HUB_URL } from '@/lib/site/site';

// Links every section of the site, legacy pages included, so none is left without internal links.

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
	{
		title: 'Product',
		links: [
			{ label: 'Corsair', href: '/' },
			{ label: 'How it works', href: '/#how-it-works' },
			{ label: 'Hub', href: '/developers' },
			{ label: 'Integrations', href: '/integrations' },
			{ label: 'Skills', href: '/skills' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'Sign in', href: `${HUB_URL}/login` },
		],
	},
	{
		title: 'Developers',
		links: [
			{ label: 'Docs', href: DOCS_URL },
			{
				label: 'Build an integration',
				href: `${DOCS_URL}/guides/create-your-own-plugin`,
			},
			{ label: 'GitHub', href: GITHUB_URL },
			{ label: 'Report an issue', href: `${GITHUB_URL}/issues` },
		],
	},
	{
		title: 'Resources',
		links: [
			{ label: 'Blog', href: '/blog' },
			{ label: 'MCP gateway', href: '/mcp-gateway' },
			{ label: 'Compare', href: '/compare' },
			{ label: 'Use cases', href: '/use-cases' },
			{ label: 'Built with Corsair', href: '/built-with' },
			{ label: 'Connect an agent', href: '/connect' },
			{ label: 'Open source program', href: '/oss' },
		],
	},
	{
		title: 'Community',
		links: [
			{ label: 'Discord', href: 'https://discord.com/invite/uNgCP3mSzU' },
			{ label: 'X', href: 'https://x.com/corsairdotdev' },
		],
	},
	{
		title: 'Company',
		links: [
			{ label: 'Partners', href: '/partners' },
			{ label: 'Brand', href: '/brand' },
			{ label: 'Security', href: '/security' },
			{ label: 'Privacy', href: '/privacy-policy' },
			{ label: 'Terms', href: '/terms-of-service' },
		],
	},
];

export function SiteFooter() {
	return (
		<footer className="footer">
			<div className="wrap footer-grid">
				<div className="footer-brand">
					<Link className="brand" href="/">
						<Mark />
						<Wordmark />
					</Link>
					<p>Connect your agent to any app.</p>
					<BlockField />
				</div>
				<nav className="footer-links" aria-label="Footer">
					{COLUMNS.map((col) => (
						<div key={col.title}>
							<span className="eyebrow">{col.title}</span>
							<ul>
								{col.links.map((l) => (
									<li key={l.label}>
										{l.href.startsWith('/') ? (
											<Link href={l.href}>{l.label}</Link>
										) : (
											<a href={l.href}>{l.label}</a>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</nav>
			</div>
			<div className="wrap footer-base">
				<span>
					© {new Date().getFullYear()} Corsair, operated by Demeter AI, Inc.
				</span>
				<span>Apache 2.0 SDK</span>
			</div>
		</footer>
	);
}
