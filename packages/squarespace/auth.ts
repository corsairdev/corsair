export const squarespaceAccountFields = ['subscription_id'] as const;

export type SquarespaceAuthOptions = {
	webhookSecret?: string;
};
export type SquarespaceStoredKeys = object;

export function resolveSquarespaceTarget(ctx: { key: string }, _host?: string) {
	return {
		base: 'https://api.squarespace.com',
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'User-Agent': 'Corsair Squarespace Integration',
		},
		query: {},
		secrets: [],
	};
}
