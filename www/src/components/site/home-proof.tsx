import Link from 'next/link';

import { integrationIconUrl } from '@/lib/integrations-catalog';
import { APP_URL } from '@/lib/site-links';

/**
 * The strip under the hero: the agents it works in and a handful of the
 * apps behind the URL. No customer logos yet. When there are named customers
 * who agreed to be shown, add them to CUSTOMERS and a third group appears.
 */

/** Hub serves a site's icon at /icon/<domain>; Claude and ChatGPT ship as local files. */
const CLIENTS = [
	{ name: 'Claude', icon: '/clients/claude.svg' },
	{ name: 'ChatGPT', icon: '/clients/chatgpt.svg' },
	{ name: 'Cursor', icon: `${APP_URL}/icon/cursor.com` },
	{ name: 'Codex', icon: `${APP_URL}/icon/openai.com` },
] as const;

/** Plugin ids; each has an icon at /plugin-icons/<id>. */
const APPS = [
	['gmail', 'Gmail'],
	['googlecalendar', 'Google Calendar'],
	['slack', 'Slack'],
	['github', 'GitHub'],
	['linear', 'Linear'],
	['notion', 'Notion'],
	['hubspot', 'HubSpot'],
	['salesforce', 'Salesforce'],
	['stripe', 'Stripe'],
	['figma', 'Figma'],
	['jira', 'Jira'],
	['airtable', 'Airtable'],
] as const;

/** Named customers who agreed to appear: { name, logo } with logo under /public. Empty until then. */
const CUSTOMERS: readonly { name: string; logo: string }[] = [];

function Tile({ src, label }: { src: string; label: string }) {
	return (
		<span className="app-logo pf-tile" title={label}>
			<img src={src} alt="" width={22} height={22} loading="lazy" />
		</span>
	);
}

export function HomeProof() {
	return (
		<div className="pf">
			<div className="pf-group">
				<p className="pf-sign">WORKS IN</p>
				<ul className="pf-clients">
					{CLIENTS.map((c) => (
						<li key={c.name}>
							<Tile src={c.icon} label={c.name} />
							{c.name}
						</li>
					))}
				</ul>
			</div>
			<div className="pf-group pf-apps">
				<p className="pf-sign">CONNECTS</p>
				<Link href="/integrations" className="pf-apps-link">
					<span className="pf-icons" aria-hidden="true">
						{APPS.map(([id, name]) => (
							<Tile key={id} src={integrationIconUrl(id)} label={name} />
						))}
					</span>
					<span className="pf-count">
						<b>1,000+ apps</b> <span>Browse them →</span>
					</span>
				</Link>
			</div>
			{CUSTOMERS.length ? (
				<div className="pf-group">
					<p className="pf-sign">USED BY</p>
					<ul className="pf-customers">
						{CUSTOMERS.map((c) => (
							<li key={c.name}>
								<img src={c.logo} alt={c.name} height={24} loading="lazy" />
							</li>
						))}
					</ul>
				</div>
			) : null}
		</div>
	);
}
