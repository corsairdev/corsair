import type { Crumb } from '../shell/trail';

// What comes with every workspace besides the four products. The homepage
// lists them, and each has its own page.
export const features: {
	name: string;
	path: string;
	line: string;
	// A 24 px line drawing.
	icon: string;
}[] = [
	{
		name: 'Approvals',
		path: '/approvals',
		line: 'Review a refund before it goes through.',
		icon: 'M12 3l8 3v6c0 5-3.5 7.7-8 9c-4.500-1.300-8-4-8-9V6ZM8.600 12l2.500 2.500l4.500-5',
	},
	{
		name: 'One-click sign-in',
		path: '/sign-in',
		line: 'Sign in on the provider’s page for supported apps.',
		icon: 'M8 14.500a4.500 4.500 0 1 0 0-9a4.500 4.500 0 0 0 0 9M12 10.500l8 0M17 10.500v4M20 10.500v3',
	},
	{
		name: 'Search',
		path: '/search',
		line: 'One question across mail, chat, issues and files.',
		icon: 'M10.500 17a6.500 6.500 0 1 0 0-13a6.500 6.500 0 0 0 0 13M15.500 15.500L20 20',
	},
	{
		name: 'Files',
		path: '/files',
		line: 'Move a file from one app into another.',
		icon: 'M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5',
	},
	{
		name: 'Call history',
		path: '/history',
		line: 'Trace a change back to an agent’s call.',
		icon: 'M12 21a9 9 0 1 0-8.500-6M3 9.500V15h5.500M12 7.500V12l3.500 2',
	},
	{
		name: 'Reminders',
		path: '/reminders',
		line: 'Plan a one-time or recurring reminder.',
		icon: 'M4 6h16v14H4ZM4 10h16M8 3v5M16 3v5M9 15l2 2l4-4',
	},
	{
		name: 'Webhooks',
		path: '/webhooks',
		line: 'Run your code when an app sends an event.',
		icon: 'M13 3L5 14h6l-1 7l8-11h-6Z',
	},
	{
		name: 'Skills',
		path: '/skills',
		line: 'Reuse a prompt for a recurring task.',
		icon: 'M5 4h11l3 3v13H5ZM9 9h6M9 13h6M9 17h3',
	},
];
export const featureTrail: Crumb[] = features.map(({ name, path }) => [
	name,
	path,
]);
export const productTrail: Crumb[] = [
	['Integrations', '/integrations'],
	['Agents', '/agents'],
	['Team', '/team'],
	['Board', '/board'],
	['Approvals', '/approvals'],
	['Paid APIs', '/paid-apis'],
];
