import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const crowdinCallOrganization = Symbol('crowdinCallOrganization');

export const crowdinAccountFields = ['organization'] as const;
export type CrowdinAuthOptions = { organization?: string };
export type CrowdinStoredKeys = {
	get_organization?: () => Promise<string | null | undefined>;
};

export async function storedOrganization(keys?: CrowdinStoredKeys) {
	return keys?.get_organization
		? tryGetStoredKey(keys.get_organization)
		: undefined;
}

export async function resolveCrowdinTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: CrowdinAuthOptions;
		keys?: CrowdinStoredKeys;
		[crowdinCallOrganization]?: string;
	},
	_host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const organization =
		ctx[crowdinCallOrganization] ??
		options.organization ??
		(await storedOrganization(ctx.keys));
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

export function checkCrowdinStoredPairing(
	options: CrowdinAuthOptions,
	organization: string,
) {
	if (
		options.organization !== undefined &&
		options.organization !== organization
	) {
		throw new AuthMissingError(
			'crowdin',
			'api_key',
			'The stored token belongs to a different Crowdin organization.',
		);
	}
}
