// The terminal variant's content: agents are aircraft, apps are gates, Corsair is
// the airport and its tower. Every operation name here is a real catalog operation.

export type Kind = 'read' | 'write' | 'destructive';
export type Mode = 'read' | 'strict' | 'cautious' | 'open';
export type Clearance = 'cleared' | 'hold' | 'refused';

export type Flight = {
	time: string;
	agent: string;
	app: string;
	call: string;
	kind: Kind;
};

/** An example morning on the board, as Cautious (the default) would clear it. */
export const DEPARTURES: Flight[] = [
	{
		time: '08:58',
		agent: 'CLAUDE',
		app: 'GMAIL',
		call: 'messages.list',
		kind: 'read',
	},
	{
		time: '09:02',
		agent: 'CLAUDE',
		app: 'GOOGLE CALENDAR',
		call: 'calendar.getAvailability',
		kind: 'read',
	},
	{
		time: '09:05',
		agent: 'CLAUDE',
		app: 'GOOGLE CALENDAR',
		call: 'events.create',
		kind: 'write',
	},
	{
		time: '09:14',
		agent: 'CHATGPT',
		app: 'HUBSPOT',
		call: 'deals.create',
		kind: 'write',
	},
	{
		time: '09:21',
		agent: 'CURSOR',
		app: 'LINEAR',
		call: 'issues.update',
		kind: 'write',
	},
	{
		time: '09:26',
		agent: 'CURSOR',
		app: 'GITHUB',
		call: 'pullRequests.merge',
		kind: 'destructive',
	},
	{
		time: '09:30',
		agent: 'CODEX',
		app: 'SLACK',
		call: 'messages.post',
		kind: 'write',
	},
	{
		time: '09:37',
		agent: 'CHATGPT',
		app: 'STRIPE',
		call: 'charges.list',
		kind: 'read',
	},
	{
		time: '09:41',
		agent: 'CHATGPT',
		app: 'STRIPE',
		call: 'refunds.create',
		kind: 'destructive',
	},
	{
		time: '09:44',
		agent: 'CLAUDE',
		app: 'NOTION',
		call: 'pages.createPage',
		kind: 'write',
	},
];

/** The flight strips on the tower's desk: one of each kind, then the two that hold. */
export const STRIPS: Flight[] = [
	DEPARTURES[0],
	DEPARTURES[6],
	DEPARTURES[3],
	DEPARTURES[5],
	DEPARTURES[8],
];

export const MODES: {
	id: Mode;
	name: string;
	rule: string;
	clears: Record<Kind, Clearance>;
}[] = [
	{
		id: 'read',
		name: 'Read',
		rule: 'Reads only. Writes are refused.',
		clears: { read: 'cleared', write: 'refused', destructive: 'refused' },
	},
	{
		id: 'strict',
		name: 'Strict',
		rule: 'Every write waits for your approval. Destructive actions are refused.',
		clears: { read: 'cleared', write: 'hold', destructive: 'refused' },
	},
	{
		id: 'cautious',
		name: 'Cautious',
		rule: 'Reads and writes run. Destructive actions wait for your approval.',
		clears: { read: 'cleared', write: 'cleared', destructive: 'hold' },
	},
	{
		id: 'open',
		name: 'Open',
		rule: 'Everything runs without asking.',
		clears: { read: 'cleared', write: 'cleared', destructive: 'cleared' },
	},
];

export const CLEARANCE_LABEL: Record<Clearance, string> = {
	cleared: 'CLEARED',
	hold: 'HOLDING · YOUR OK',
	refused: 'REFUSED',
};

/** Concourses: apps grouped the way a terminal groups gates. All are catalog apps. */
export const CONCOURSES: { code: string; name: string; apps: string[] }[] = [
	{
		code: 'A',
		name: 'Mail · chat',
		apps: [
			'Gmail',
			'Outlook',
			'Slack',
			'Discord',
			'WhatsApp',
			'Telegram',
			'Intercom',
			'Twilio',
		],
	},
	{
		code: 'B',
		name: 'Docs · files',
		apps: [
			'Notion',
			'Google Docs',
			'Google Drive',
			'Dropbox',
			'Box',
			'Confluence',
			'OneDrive',
			'SharePoint',
		],
	},
	{
		code: 'C',
		name: 'Engineering',
		apps: [
			'GitHub',
			'GitLab',
			'Linear',
			'Jira',
			'Sentry',
			'Vercel',
			'Supabase',
			'Cloudflare',
		],
	},
	{
		code: 'D',
		name: 'Sales',
		apps: [
			'HubSpot',
			'Salesforce',
			'Pipedrive',
			'Attio',
			'Apollo.io',
			'Gong',
			'Mailchimp',
			'Calendly',
		],
	},
	{
		code: 'E',
		name: 'Money',
		apps: [
			'Stripe',
			'QuickBooks',
			'Xero',
			'PayPal',
			'Square',
			'Brex',
			'Ramp',
			'Mercury',
		],
	},
	{
		code: 'F',
		name: 'Planning',
		apps: [
			'Asana',
			'Trello',
			'ClickUp',
			'Monday.com',
			'Airtable',
			'Figma',
			'Zoom',
			'Google Meet',
		],
	},
];
