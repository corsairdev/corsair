import { Mark } from '@/components/site/brand';
import { DISCORD_URL, DOCS_URL, GITHUB_URL, MCP_URL } from '@/lib/site-links';
import { Copy } from '../kit/controls';
import { Lettering } from './lettering';
import { YCMark } from './marks';
import { productPath, products, slugs } from './products';
import { Social } from './social';

const X_URL = 'https://x.com/corsairdotdev';
const LINKEDIN_URL = 'https://www.linkedin.com/company/corsairdev';
// No group is long: seven links at most, so all five stand in one row.
const groups = {
	Product: [
		...slugs.map((slug) => [products[slug].name, productPath(slug)]),
		['One-click sign-in', '/sign-in'],
		['Approvals', '/approvals'],
		['Reminders', '/reminders'],
	],
	Pricing: [
		['Plans', '/pricing'],
		['Paid APIs', '/paid-apis'],
		['Corsair paid tools', '/paid-tools'],
		['Startups', '/startups'],
		['YC companies', '/yc'],
	],
	Developers: [
		['Open-source SDK', '/developers'],
		['MCP gateway', '/mcp-gateway'],
		['Connect an agent', '/agents#connect'],
		['Webhooks', '/webhooks'],
		['Docs', DOCS_URL],
	],
	Resources: [
		['Use cases', '/use-cases'],
		['Skills', '/skills'],
		['Compare', '/compare'],
		['Blog', '/blog'],
	],
	Company: [
		['Security', '/security'],
		['Partners', '/partners'],
		['Built with Corsair', '/built-with'],
		['Brand', '/brand'],
	],
};
const follow = [
	['x', 'X', X_URL],
	['linkedin', 'LinkedIn', LINKEDIN_URL],
	['github', 'GitHub', GITHUB_URL],
	['discord', 'Discord', DISCORD_URL],
] as const;

// Every page ends with it, on a screen of its own: help to connect, the links,
// then the name.
export function Footer() {
	return (
		<footer className="as-footer">
			<div className="as-width as-foot-help">
				<div>
					<strong>Connecting an agent?</strong>
					<p>
						<a href="/agents#connect">Find your setup guide</a> or{' '}
						<a href={DISCORD_URL}>ask in Discord</a>.
					</p>
				</div>
				<div className="as-foot-plates">
					<div className="as-foot-plate as-foot-url">
						<Mark />
						<div>
							<strong>Give your agent all your apps</strong>
							<Copy text={MCP_URL} />
						</div>
					</div>
					<a className="as-foot-plate" href="/startups">
						<YCMark />
						<span>
							<strong>YC company or startup?</strong>
							Get the Team plan free
						</span>
					</a>
				</div>
			</div>
			<nav className="as-width as-foot" aria-label="Footer">
				{Object.entries(groups).map(([title, links]) => (
					<div key={title}>
						<strong>{title}</strong>
						{links.map(([label, href]) => (
							<a key={label} href={href}>
								{label}
							</a>
						))}
					</div>
				))}
			</nav>
			<div className="as-legal as-width">
				<span>© 2026 Demeter AI, Inc.</span>
				<a href="/privacy-policy">Privacy</a>
				<a href="/terms-of-service">Terms</a>
				<div>
					{follow.map(([id, name, href]) => (
						<a key={id} href={href} aria-label={'Corsair on ' + name}>
							<Social name={id} />
						</a>
					))}
				</div>
			</div>
			<Lettering />
		</footer>
	);
}
