export const products = {
	apps: {
		name: 'Integrations',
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
// The apps live in the directory, so there is one place to find them.
export const productPath = (id: Product) =>
	id === 'apps' ? '/integrations' : '/' + id;
export const prompt = 'Set me up with Corsair using corsair.dev/skill.md';
