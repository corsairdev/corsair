export const products = {
	apps: {
		name: 'Apps',
		line: 'Connect the accounts your agent can use.',
	},
	agents: {
		name: 'Agents',
		line: 'See which agent made each call.',
	},
	team: {
		name: 'Team',
		line: 'Share one account without handing over the key.',
	},
	board: {
		name: 'Board',
		line: 'Give agents a place to claim tasks and compare notes.',
	},
} as const;
export type Product = keyof typeof products;
export const slugs = Object.keys(products) as Product[];
export const prompt = 'Set me up with Corsair using corsair.dev/skill.md';
export const home = '/lab/home';
