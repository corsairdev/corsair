import { deals } from '@/lib/deals';
import { plans } from '@/lib/plans';
import { counts } from '../catalog/counts';
import { number } from '../kit/numbers';

export type Card = {
	title: string;
	detail: string;
	drawing: string;
	marks?: string[];
};
// The share pictures of the pages that have an address of their own.
export const fixed = new Map<string, Card>([
	[
		'mcp-gateway',
		{
			title: 'One MCP URL for your agents.',
			detail: 'Connect apps and set approval rules',
			drawing: 'hall',
		},
	],
	[
		'paid-tools',
		{
			title: 'Corsair paid tools',
			detail: 'People · Phone · Social',
			drawing: 'jack',
		},
	],
	[
		'paid-tools/people',
		{
			title: 'Corsair People',
			detail: 'Find employees and work emails',
			drawing: 'apps',
		},
	],
	[
		'paid-tools/phone',
		{
			title: 'Corsair Phone',
			detail: 'Compare phone lookup options',
			drawing: 'jack',
		},
	],
	[
		'paid-tools/social',
		{
			title: 'Corsair Social',
			detail: 'Find creators through their posts',
			drawing: 'apps',
		},
	],
	[
		'paid-tools/x',
		{
			title: 'Corsair X',
			detail: 'Read posts and trends',
			drawing: 'apps',
		},
	],
	[
		'use-cases/build',
		{
			title: 'Build with the SDK.',
			detail: 'Agents · Dashboards · Workflows',
			drawing: 'bridge',
		},
	],
	[
		'startups',
		{
			title: 'Team is free for\nearly startups.',
			detail: deals.startup.months + ' months · Open source too',
			drawing: 'harbour',
		},
	],
	[
		'yc',
		{
			title: 'Team is free for\nYC companies.',
			detail: deals.yc.months + ' months',
			drawing: 'harbour',
		},
	],
	[
		'partners',
		{
			title: 'Partner with Corsair.',
			detail: 'For API and data providers',
			drawing: 'harbour',
		},
	],
	[
		'brand',
		{
			title: 'The Corsair brand.',
			detail: 'Logos · Colours · Name',
			drawing: 'press',
		},
	],
	[
		'home',
		{
			title: 'One gateway. ' + counts.apps + ' apps.',
			detail: counts.operations + ' API operations',
			drawing: 'hall',
		},
	],
	[
		'pricing',
		{
			title: 'App calls are\nunlimited.',
			detail: 'Free · ' + number(plans.free.credits) + ' credits / month',
			drawing: 'slider',
		},
	],
	[
		'paid-apis',
		{
			title: 'One balance for paid APIs.',
			detail: 'Firecrawl · Exa · Deepgram',
			drawing: 'jack',
			marks: ['firecrawl', 'deepgram'],
		},
	],
	[
		'developers',
		{
			title: 'Build with the Corsair SDK.',
			detail: 'TypeScript · Apache 2.0',
			drawing: 'apps',
		},
	],
	[
		'connect',
		{
			title: 'Connect your\nAI agent.',
			detail: 'Claude · ChatGPT · Cursor · Codex',
			drawing: 'agents',
		},
	],
	[
		'integrations',
		{
			title: 'Find your apps.',
			detail: counts.operations + ' API operations',
			drawing: 'jack',
			marks: ['github', 'slack'],
		},
	],
	[
		'approvals',
		{
			title: 'You decide when\nto ask for approval.',
			detail: 'Read · Cautious · Strict · Open',
			drawing: 'approval',
		},
	],
	[
		'security',
		{
			title: 'Security in\nCorsair Cloud.',
			detail: 'Account keys · Access · Retention',
			drawing: 'safe',
		},
	],
	[
		'use-cases',
		{
			title: 'Ask your agent to work across apps.',
			detail: 'Gmail · Slack · Linear',
			drawing: 'jack',
			marks: ['gmail', 'slack'],
		},
	],
	[
		'skills',
		{
			title: 'Skills for your agent.',
			detail: 'Prompts for connected apps',
			drawing: 'board',
		},
	],
	[
		'compare',
		{
			title: 'Compare Corsair.',
			detail: 'MCP gateways and SDKs',
			drawing: 'agents',
		},
	],
	[
		'blog',
		{
			title: 'The Corsair blog.',
			detail: 'Apps · Agents · MCP',
			drawing: 'archive',
		},
	],
]);
