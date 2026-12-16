export const fullstoryAccountFields = [] as const;
export type FullstoryAuthOptions = Record<never, never>;
export type FullstoryStoredKeys = Record<never, never>;

export async function checkFullstoryStoredPairing() {
	// The key determines which data center Fullstory uses.
}

export async function resolveFullstoryTarget(
	ctx: {
		key: string;
		options: FullstoryAuthOptions;
		keys?: FullstoryStoredKeys;
	},
	host?: string,
) {
	return {
		base:
			host === 'export.fullstory.com'
				? 'https://export.fullstory.com'
				: 'https://api.fullstory.com',
		headers: { Authorization: `Basic ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
