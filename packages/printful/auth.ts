export const printfulAccountFields = ['webhook_public_key'] as const;

export type PrintfulAuthOptions = {
	webhookSecret?: string;
};
export type PrintfulStoredKeys = object;

export function resolvePrintfulTarget(ctx: { key: string }, _host?: string) {
	return {
		base: 'https://api.printful.com',
		headers: {
			Authorization: `Bearer ${ctx.key}`,
		},
		query: {},
		secrets: [],
	};
}
