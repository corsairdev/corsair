export const floatAccountFields = [] as const;

export type FloatAuthOptions = Record<never, never>;
export type FloatStoredKeys = Record<never, never>;

export function resolveFloatTarget(ctx: { key: string }, _host?: string) {
	if (!/^[\x21-\x7e]+$/.test(ctx.key)) {
		throw new Error('Float API token contains invalid header characters');
	}
	return {
		base: 'https://api.float.com/v3',
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'User-Agent': 'Corsair SDK (support@corsair.dev)',
		},
		query: {},
		secrets: [ctx.key],
	};
}
