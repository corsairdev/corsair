import { integrationIconUrl } from '@/lib/integrations-catalog';

import { BlockFace } from './block-face';

/*
 * The Block mark at hero scale, drawn on a square grid.
 *
 * The mark's face is 30 units with a 26-unit extrusion (DESIGN.md, Logo):
 * here the face is N cells and the extrusion M cells, 8 and 7, ratio .875.
 * The extrusion is M rings. Ring k is the face's left column and bottom row
 * moved k cells down and to the left: 2N - 1 app cells, closed at each end
 * by a half cell, so the two 45° edges fall exactly on cell diagonals and
 * the silhouette is the logo's, not a staircase.
 */
const N = 8;
const M = 7;
const C = 44; // cell, in viewBox units (= px at desktop size)
const ICON = 22;
const SIZE = (N + M) * C;

/** Ring 1 sits right behind the face: the apps people reach for most. */
const RINGS: string[][] = [
	[
		'gmail',
		'slack',
		'github',
		'linear',
		'notion',
		'stripe',
		'hubspot',
		'googlecalendar',
		'figma',
		'jira',
		'salesforce',
		'shopify',
		'googledrive',
		'zoom',
		'asana',
	],
	[
		'airtable',
		'dropbox',
		'googlesheets',
		'intercom',
		'zendesk',
		'discord',
		'trello',
		'clickup',
		'monday',
		'calendly',
		'mailchimp',
		'twilio',
		'sentry',
		'vercel',
		'cloudflare',
	],
	[
		'quickbooks',
		'xero',
		'docusign',
		'typeform',
		'miro',
		'webflow',
		'box',
		'pipedrive',
		'attio',
		'todoist',
		'googledocs',
		'outlook',
		'supabase',
		'resend',
		'posthog',
	],
	[
		'confluence',
		'gitlab',
		'bitbucket',
		'youtube',
		'twitter',
		'linkedin',
		'instagram',
		'facebook',
		'whatsapp',
		'telegram',
		'spotify',
		'paypal',
		'square',
		'plaid',
		'chargebee',
	],
	[
		'brex',
		'ramp',
		'gusto',
		'rippling',
		'workday',
		'freshdesk',
		'front',
		'pagerduty',
		'mixpanel',
		'amplitude',
		'segment',
		'snowflake',
		'neon',
		'planetscale',
		'canva',
	],
	[
		'googlemeet',
		'onedrive',
		'wix',
		'ghost',
		'reddit',
		'tiktok',
		'pinterest',
		'googleanalytics',
		'googleads',
		'klaviyo',
		'sendgrid',
		'postmark',
		'apollo',
		'harvest',
		'toggl',
	],
	[
		'cal',
		'fathom',
		'gong',
		'granola',
		'fireflies',
		'make',
		'n8n',
		'render',
		'fly',
		'netlify',
		'digitalocean',
		'aws',
		'dockerhub',
		'circleci',
		'firecrawl',
	],
];

/** Icons drawn in black that ship a light version for dark grounds. */
const HAS_DARK = new Set([
	'github',
	'intercom',
	'zendesk',
	'sentry',
	'vercel',
	'resend',
	'fly',
	'dockerhub',
]);

/** Face origin: the face's top-left corner sits M cells in from the left. */
const FX = M * C;
const FY = 0;
const px = (i: number, j: number) => `${FX + i * C},${FY + j * C}`;

function ringPolygon(k: number) {
	return [
		px(-k + 1, k - 1),
		px(-k + 1, N + k - 1),
		px(N - k + 1, N + k - 1),
		px(N - k, N + k),
		px(-k, N + k),
		px(-k, k),
	].join(' ');
}

/** Cell positions of ring k: its column top to bottom, then its row. */
function ringCells(k: number) {
	const cells: Array<[number, number]> = [];
	for (let j = k; j <= N + k - 1; j++) cells.push([-k, j]);
	for (let i = -k + 1; i <= N - k - 1; i++) cells.push([i, N + k - 1]);
	return cells;
}

function Icon({ id, x, y }: { id: string; x: number; y: number }) {
	const at = { x: x + (C - ICON) / 2, y: y + (C - ICON) / 2 };
	if (!HAS_DARK.has(id)) {
		return (
			<image
				href={integrationIconUrl(id)}
				{...at}
				width={ICON}
				height={ICON}
				preserveAspectRatio="xMidYMid meet"
			/>
		);
	}
	// light ink extrusion in dark mode wants the normal icon; ink wants the light one
	return (
		<>
			<image
				className="blk-on-ink"
				href={`${integrationIconUrl(id)}&theme=dark`}
				{...at}
				width={ICON}
				height={ICON}
				preserveAspectRatio="xMidYMid meet"
			/>
			<image
				className="blk-on-light"
				href={integrationIconUrl(id)}
				{...at}
				width={ICON}
				height={ICON}
				preserveAspectRatio="xMidYMid meet"
			/>
		</>
	);
}

export function BlockFigure() {
	const rings = Array.from({ length: M }, (_, n) => M - n); // deepest first
	return (
		<figure className="blk-figure">
			<div className="blk-object">
				<svg
					className="blk-depth"
					viewBox={`0 0 ${SIZE} ${SIZE}`}
					role="img"
					aria-label="The Corsair block: a rust face, and behind it an extrusion built from the icons of 105 apps."
				>
					{rings.map((k) => (
						<g
							key={k}
							className="blk-ring"
							style={{ '--k': k } as React.CSSProperties}
						>
							<polygon className="blk-ring-ink" points={ringPolygon(k)} />
							{ringCells(k).map(([i, j], n) => (
								<Icon
									key={RINGS[k - 1][n]}
									id={RINGS[k - 1][n]}
									x={FX + i * C}
									y={FY + j * C}
								/>
							))}
						</g>
					))}
				</svg>
				<BlockFace />
			</div>
			<figcaption>
				<span>The face is the one URL your agent talks to.</span>
				<span>The depth is 105 of the 1,000+ apps behind it.</span>
			</figcaption>
		</figure>
	);
}
