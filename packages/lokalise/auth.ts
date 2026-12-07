export const lokaliseAccountFields = [] as const;

export type LokaliseAuthOptions = Record<never, never>;
export type LokaliseStoredKeys = Record<never, never>;

export function resolveLokaliseTarget(
	ctx: { key: string; options: LokaliseAuthOptions; keys?: LokaliseStoredKeys },
	path?: string,
) {
	return {
		base: path?.startsWith('/v1/')
			? 'https://api.lokalise.com'
			: 'https://api.lokalise.com/api2',
		headers: { 'X-Api-Token': ctx.key },
		query: {},
		secrets: [ctx.key],
	};
}

export function checkLokaliseStoredPairing(
	_options: LokaliseAuthOptions,
	_keys?: LokaliseStoredKeys,
) {}
