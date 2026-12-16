import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

import { integrationIconUrl } from '@/lib/integrations-catalog';
import { CLAIM_HREF } from '@/lib/site-links';

import { CopyPrompt } from './copy-prompt';
import { Mark3D } from './mark-3d';

/** Apps behind the hero, faint: the field the one URL reaches into. */
const FIELD = [
	'slack',
	'gmail',
	'github',
	'linear',
	'notion',
	'googlecalendar',
	'stripe',
	'hubspot',
	'jira',
	'figma',
	'googledrive',
	'salesforce',
	'zendesk',
	'asana',
	'airtable',
	'discord',
	'shopify',
	'intercom',
	'dropbox',
	'trello',
	'clickup',
	'monday',
	'zoom',
	'calendly',
	'sentry',
	'vercel',
	'supabase',
	'posthog',
	'confluence',
	'box',
	'gitlab',
	'pipedrive',
	'mailchimp',
	'twilio',
	'quickbooks',
	'xero',
	'webflow',
	'miro',
	'todoist',
	'typeform',
	'loom',
	'canva',
];

const PROMPT = 'Set me up with Corsair: corsair.dev/skill.md';

/**
 * The landing's first screen: the headline, one line, two actions (sign up;
 * copy a setup prompt for your agent), and the Corsair mark as a glossy object
 * over a faint field of the apps it reaches.
 */
export function HeroMark() {
	return (
		<section className="hm" aria-labelledby="hm-title">
			<div className="hm-field" aria-hidden>
				{FIELD.map((id) => (
					<img key={id} src={integrationIconUrl(id)} alt="" loading="lazy" />
				))}
			</div>
			<div className="hm-inner">
				<div className="hm-copy">
					<h1 id="hm-title" className="hm-title">
						One MCP URL for every app and agent
					</h1>
					<p className="hm-lede">
						Connect Claude, ChatGPT, Cursor and Codex to 1,000+ apps. Your
						agent’s memory lives in a git repo you own.
					</p>
					<div className="hm-actions">
						<Link
							href={CLAIM_HREF}
							className="reading-button"
							data-variant="primary"
						>
							Get started free
							<ArrowRight size={16} weight="bold" aria-hidden />
						</Link>
						<CopyPrompt prompt={PROMPT} />
					</div>
					<p className="hm-works">
						Works with Claude, ChatGPT, Cursor, Codex and any MCP client
					</p>
				</div>
				<div className="hm-art">
					<span className="hm-shadow" aria-hidden />
					<Mark3D className="hm-canvas" />
				</div>
			</div>
		</section>
	);
}
