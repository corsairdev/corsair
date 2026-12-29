export const heyreachAccountFields = [] as const;

export type HeyReachAuthOptions = Record<never, never>;
export type HeyReachStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveHeyReachTarget(ctx: { key: string }, host?: string) {
	const base = 'https://api.heyreach.io';
	if (host && host !== new URL(base).hostname)
		throw new Error('Unknown HeyReach API host');
	return {
		base,
		headers: { 'X-API-KEY': '' + ctx.key },
		query: {},
		secrets: [],
	};
}
