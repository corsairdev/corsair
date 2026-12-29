export const workosAccountFields = [] as const;

export type WorkOSAuthOptions = Record<never, never>;
export type WorkOSStoredKeys = Record<never, never>;

export function resolveWorkOSTarget(
	ctx: { key: string; options: WorkOSAuthOptions; keys?: WorkOSStoredKeys },
	_host?: string,
) {
	return {
		base: 'https://api.workos.com',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export function checkWorkOSStoredPairing(
	_options: WorkOSAuthOptions,
	_keys?: WorkOSStoredKeys,
) {}
