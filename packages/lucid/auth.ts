export const lucidAccountFields = [] as const;
export type LucidAuthOptions = Record<never, never>;
export type LucidStoredKeys = Record<never, never>;

export function resolveLucidTarget(ctx: { key: string }, _host?: string) {
	if (!/^[\x21-\x7e]+$/.test(ctx.key))
		throw new Error('Lucid API key contains invalid header characters');
	return {
		base: 'https://api.lucid.co',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
