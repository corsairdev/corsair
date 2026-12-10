export const statsigAccountFields = [] as const;

export type StatsigAuthOptions = Record<never, never>;
export type StatsigStoredKeys = Record<never, never>;

export function resolveStatsigTarget(
	ctx: { key: string; options: StatsigAuthOptions; keys?: StatsigStoredKeys },
	_host?: string,
) {
	return {
		base: 'https://statsigapi.net',
		headers: { 'STATSIG-API-KEY': ctx.key, 'STATSIG-API-VERSION': '20240601' },
		query: {},
		secrets: [ctx.key],
	};
}

export function checkStatsigStoredPairing(
	_options: StatsigAuthOptions,
	_keys?: StatsigStoredKeys,
) {}
