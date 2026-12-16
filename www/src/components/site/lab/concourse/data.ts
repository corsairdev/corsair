// Everything the concourse page shows about apps and operations. Operation names are
// real catalog paths and the counts are each app's `counts.api` in
// explorer/data/catalog.json (12-16); keep both in step with the catalog.

export type Risk = 'read' | 'write' | 'destructive';

export type Op = { app: string; name: string; risk: Risk };

export const APPS = [
	{ id: 'github', name: 'GitHub', kind: 'Code', count: 1250 },
	{ id: 'stripe', name: 'Stripe', kind: 'Payments', count: 557 },
	{ id: 'linear', name: 'Linear', kind: 'Issues', count: 431 },
	{ id: 'slack', name: 'Slack', kind: 'Chat', count: 142 },
	{ id: 'notion', name: 'Notion', kind: 'Docs', count: 74 },
	{ id: 'hubspot', name: 'HubSpot', kind: 'CRM', count: 35 },
	{ id: 'gmail', name: 'Gmail', kind: 'Email', count: 24 },
	{ id: 'googlecalendar', name: 'Google Calendar', kind: 'Calendar', count: 6 },
] as const;

export type AppId = (typeof APPS)[number]['id'];

export const OPS: Op[] = [
	{ app: 'github', name: 'pullRequests.merge', risk: 'destructive' },
	{ app: 'stripe', name: 'invoices.list', risk: 'read' },
	{ app: 'stripe', name: 'charges.list', risk: 'read' },
	{ app: 'stripe', name: 'refunds.create', risk: 'destructive' },
	{ app: 'linear', name: 'issues.update', risk: 'write' },
	{ app: 'slack', name: 'messages.post', risk: 'write' },
	{ app: 'notion', name: 'pages.createPage', risk: 'write' },
	{ app: 'hubspot', name: 'deals.create', risk: 'write' },
	{ app: 'gmail', name: 'messages.list', risk: 'read' },
	{ app: 'gmail', name: 'messages.send', risk: 'write' },
	{ app: 'googlecalendar', name: 'events.create', risk: 'write' },
	{ app: 'googlecalendar', name: 'calendar.getAvailability', risk: 'read' },
];

export function appName(id: string): string {
	return APPS.find((a) => a.id === id)?.name ?? id;
}

export const PROMPT = 'Set me up with Corsair: corsair.dev/skill.md';
