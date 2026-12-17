import Link from 'next/link';

import { DOCS_URL, GITHUB_URL, HUB_URL } from '@/lib/site/site';

import { Lettering } from '../lettering';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
	{
		title: 'Product',
		links: [
			{ label: 'Integrations', href: '/integrations' },
			{ label: 'Skills', href: '/skills' },
			{ label: 'Hub', href: '/developers' },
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
			{ label: 'Open source program', href: '/oss' },
		],
	},
	{
		title: 'Resources',
		links: [
			{ label: 'Blog', href: '/blog' },
			{ label: 'MCP gateway', href: '/mcp-gateway' },
			{ label: 'Compare', href: '/compare' },
			{ label: 'Use cases', href: '/use-cases' },
			{ label: 'Connect an agent', href: '/connect' },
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
			{ label: 'Discord', href: 'https://discord.com/invite/uNgCP3mSzU' },
			{ label: 'X', href: 'https://x.com/corsairdotdev' },
		],
	},
];

/**
 * The set's back cover: the links in ruled cells, the credits, and the
 * wordmark lettered on the bottom edge of the page, flush, no space under it.
 */
export function SsFooter() {
	return (
		<footer className="ssf">
			<div className="ssf-inner">
				<nav className="ssf-table" aria-label="Footer">
					<div className="ssf-cell ssf-brand">
						<p>One building, one door. Every app a sheet in the set.</p>
						<code>https://mcp.corsair.dev/mcp</code>
					</div>
					{COLUMNS.map((col) => (
						<div key={col.title} className="ssf-cell">
							<p className="ss-tag">{col.title}</p>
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
				<div className="ssf-base">
					<span>
						© {new Date().getFullYear()} Corsair, operated by Demeter AI, Inc.
					</span>
					<span>SDK licensed Apache 2.0</span>
					<span>
						TWA elevation traced after the Historic American Buildings Survey
					</span>
				</div>
			</div>
			<Lettering />
		</footer>
	);
}
