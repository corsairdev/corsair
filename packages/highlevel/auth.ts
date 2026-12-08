export const highlevelAccountFields = [] as const;

export type HighLevelAuthOptions = Record<never, never>;
export type HighLevelStoredKeys = Record<never, never>;

export function resolveHighLevelTarget(ctx: { key: string }, _host?: string) {
	return {
		base: 'https://services.leadconnectorhq.com',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
