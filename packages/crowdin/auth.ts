import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const crowdinAccountFields = ['organization'] as const;
export type CrowdinAuthOptions = { organization?: string };
export type CrowdinStoredKeys = {
	get_organization?: () => Promise<string | null | undefined>;
};

async function storedOrganization(keys?: CrowdinStoredKeys) {
	return keys?.get_organization
		? tryGetStoredKey(keys.get_organization)
		: undefined;
}

export async function resolveCrowdinTarget(
	ctx: { key: string; options: CrowdinAuthOptions; keys?: CrowdinStoredKeys },
	_host?: string,
) {
	const organization =
		ctx.options.organization ?? (await storedOrganization(ctx.keys));
	if (
		organization &&
		!/^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(organization)
	) {
		throw new AuthMissingError(
			'crowdin',
			'api_key',
			'Use the Crowdin organization subdomain.',
		);
	}
	return {
		base: organization
			? `https://${organization}.api.crowdin.com/api/v2`
			: 'https://api.crowdin.com/api/v2',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkCrowdinStoredPairing(
	options: CrowdinAuthOptions,
	keys?: CrowdinStoredKeys,
) {
	if (
		options.organization !== undefined &&
		options.organization !== ((await storedOrganization(keys)) ?? '')
	) {
		throw new AuthMissingError(
			'crowdin',
			'api_key',
			'The stored token belongs to a different Crowdin organization.',
		);
	}
}
