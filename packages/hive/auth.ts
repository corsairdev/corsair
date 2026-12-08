export const hiveAccountFields = [] as const;
export type HiveAuthOptions = Record<never, never>;
export type HiveStoredKeys = Record<never, never>;

export function resolveHiveTarget(ctx: { key: string }, _host?: string) {
	if (!/^[\x21-\x7e]+$/.test(ctx.key)) {
		throw new Error('Hive API key contains invalid header characters');
	}
	return {
		base: 'https://app.hive.com/api/v2',
		headers: { api_key: ctx.key },
		query: {},
		secrets: [ctx.key],
	};
}
