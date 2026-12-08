export const lucidAccountFields = [] as const;
export type LucidAuthOptions = Record<never, never>;
export type LucidStoredKeys = Record<never, never>;

export function resolveLucidTarget(ctx: { key: string }, _host?: string) {
	return {
		base: 'https://api.lucid.co',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
