import { SKILL_URL } from '@/lib/site-links';

/** What a visitor pastes into their agent to set Corsair up (agents read the skill file). */
export const PROMPT = `Set me up with Corsair: ${SKILL_URL.replace('https://', '')}`;

/** Plate 02: real operations from the catalog, one per Facade bar, left to right. */
export const OPS = [
	{ app: 'Gmail', op: 'messages.send' },
	{ app: 'Slack', op: 'messages.post' },
	{ app: 'Linear', op: 'issues.update' },
	{ app: 'HubSpot', op: 'deals.create' },
	{ app: 'Google Calendar', op: 'events.create' },
	{ app: 'Stripe', op: 'refunds.create' },
] as const;

/** Plate 03: the approval modes, left to right from tightest to loosest. */
export type BarState = 'run' | 'wait' | 'refused';
export type ModeId = 'read' | 'strict' | 'cautious' | 'open';

/** Twelve calls on the Stripes plate: five reads, four writes, three destructive. */
export const CALL_KINDS = [
	...Array<'read'>(5).fill('read'),
	...Array<'write'>(4).fill('write'),
	...Array<'destructive'>(3).fill('destructive'),
];

export const MODES: readonly {
	id: ModeId;
	name: string;
	/** Center of the red gate, in the Stripes viewBox. */
	gate: number;
	states: Record<'read' | 'write' | 'destructive', BarState>;
}[] = [
	{
		id: 'read',
		name: 'Read',
		gate: 236,
		states: { read: 'run', write: 'refused', destructive: 'refused' },
	},
	{
		id: 'strict',
		name: 'Strict',
		gate: 236,
		states: { read: 'run', write: 'wait', destructive: 'refused' },
	},
	{
		id: 'cautious',
		name: 'Cautious',
		gate: 436,
		states: { read: 'run', write: 'run', destructive: 'wait' },
	},
	{
		id: 'open',
		name: 'Open',
		gate: 640,
		states: { read: 'run', write: 'run', destructive: 'run' },
	},
];

/** Plate 04: the newest commits in a memory repo, oldest first (the last one is the red block). */
export const COMMITS = [
	{ sha: '3e91c0a', path: 'people/dana.md', when: '3 days ago' },
	{ sha: '7f02b1d', path: 'decisions/pricing.md', when: 'yesterday' },
	{ sha: 'c93e6aa', path: 'todo/this-week.md', when: '2 hours ago' },
	{ sha: 'e1d07f4', path: 'notes/acme-renewal.md', when: 'just now' },
] as const;
