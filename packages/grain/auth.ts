export const grainAccountFields = [] as const;

export type GrainAuthOptions = Record<never, never>;
export type GrainStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveGrainTarget(ctx: { key: string }, host?: string) {
	const base = 'https://api.grain.com';
	if (host && host !== new URL(base).hostname)
		throw new Error('Unknown Grain API host');
	return {
		base,
		headers: {
			Authorization: 'Bearer ' + ctx.key,
			'Public-Api-Version': '2026-10-01',
		},
		query: {},
		secrets: [],
	};
}
