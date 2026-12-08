import { AuthMissingError } from 'corsair/core';

export const ahaAccountFields = ['domain'] as const;
export type AhaAuthOptions = { domain?: string };
export type AhaStoredKeys = {
	get_domain?: () => Promise<string | null | undefined>;
};

function origin(domain: string): string {
	const label = domain.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) {
		throw new Error('Enter the company label from your Aha! hostname');
	}
	return `https://${label}.aha.io`;
}

async function storedDomain(keys?: AhaStoredKeys) {
	try {
		return (await keys?.get_domain?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export async function resolveAhaTarget(
	ctx: {
		key: string;
		options: AhaAuthOptions;
		keys?: AhaStoredKeys;
	},
	_host?: string,
) {
	const domain = ctx.options.domain ?? (await storedDomain(ctx.keys));
	if (!domain) throw new AuthMissingError('aha', 'api_key');
	return {
		base: origin(domain),
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'User-Agent': 'Corsair SDK (https://corsair.dev)',
		},
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkAhaStoredPairing(
	options: AhaAuthOptions,
	keys?: AhaStoredKeys,
) {
	if (!options.domain) return;
	const saved = await storedDomain(keys);
	if (saved && origin(saved) !== origin(options.domain)) {
		throw new Error('The stored Aha! API key belongs to a different domain');
	}
}
