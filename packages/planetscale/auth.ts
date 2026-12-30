import { AuthMissingError } from 'corsair/core';

export const planetscaleAccountFields = [] as const;
export type PlanetScaleAuthOptions = Record<never, never>;
export type PlanetScaleStoredKeys = Record<never, never>;

export async function resolvePlanetScaleTarget(
	ctx: {
		key: string;
		options: PlanetScaleAuthOptions;
		keys?: PlanetScaleStoredKeys;
	},
	_host?: string,
) {
	if (!/^[^:\s]+:[^:\s]+$/.test(ctx.key)) {
		throw new AuthMissingError(
			'planetscale',
			'api_key',
			'Use the service token ID and secret separated by a colon.',
		);
	}
	const [id, token] = ctx.key.split(':');
	return {
		base: 'https://api.planetscale.com/v1',
		headers: { Authorization: ctx.key },
		query: {},
		secrets: [ctx.key, id ?? '', token ?? ''],
	};
}
