import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const honeycombAccountFields = [
	'region',
	'configuration_key',
	'management_key',
] as const;

export type HoneycombAuthOptions = {
	region?: 'us' | 'eu';
	configurationKey?: string;
	managementKey?: string;
};

export type HoneycombStoredKeys = {
	[K in (typeof honeycombAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

async function storedRegion(keys?: HoneycombStoredKeys) {
	return keys?.get_region ? tryGetStoredKey(keys.get_region) : undefined;
}

export async function resolveHoneycombTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: HoneycombAuthOptions;
		keys?: HoneycombStoredKeys;
	},
	path?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const region = options.region ?? (await storedRegion(ctx.keys)) ?? 'us';
	if (region !== 'us' && region !== 'eu')
		throw new AuthMissingError(
			'honeycomb',
			'api_key',
			'Set region to us or eu.',
		);
	const management = path?.startsWith('/2/') ?? false;
	const headers: Record<string, string> = management
		? { Authorization: `Bearer ${ctx.key}`, Accept: 'application/vnd.api+json' }
		: { 'X-Honeycomb-Team': ctx.key };
	return {
		base:
			region === 'eu'
				? 'https://api.eu1.honeycomb.io'
				: 'https://api.honeycomb.io',
		headers,
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkHoneycombStoredPairing(
	options: HoneycombAuthOptions,
	keys?: HoneycombStoredKeys,
) {
	if (
		options.region &&
		options.region !== ((await storedRegion(keys)) ?? 'us')
	) {
		throw new AuthMissingError(
			'honeycomb',
			'api_key',
			'The stored key belongs to a different region.',
		);
	}
}
