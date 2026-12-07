import { AuthMissingError } from 'corsair/core';

export const egnyteAccountFields = [
	'domain',
	'webhook_id',
	'webhook_signature',
] as const;

export type EgnyteAuthOptions = {
	/** The organization label from the Egnyte hostname. */
	domain?: string;
	webhookSecret?: string;
};

export type EgnyteStoredKeys = {
	get_domain?: () => Promise<string | null | undefined>;
};

export function egnyteOrigin(domain: string): string {
	const value = domain.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(value)) {
		throw new Error('Enter the organization label from your Egnyte hostname');
	}
	return `https://${value}.egnyte.com`;
}

async function storedDomain(
	keys?: EgnyteStoredKeys,
): Promise<string | undefined> {
	try {
		return (await keys?.get_domain?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export async function domainFor(
	options: EgnyteAuthOptions,
	keys?: EgnyteStoredKeys,
): Promise<string | undefined> {
	return options.domain ?? (await storedDomain(keys));
}

export async function resolveEgnyteTarget(
	ctx: {
		key: string;
		options: EgnyteAuthOptions;
		keys?: EgnyteStoredKeys;
	},
	_host?: string,
) {
	const domain = await domainFor(ctx.options, ctx.keys);
	if (!domain) throw new AuthMissingError('egnyte', 'api_key');
	return {
		base: egnyteOrigin(domain),
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkEgnyteStoredPairing(
	options: EgnyteAuthOptions,
	keys?: EgnyteStoredKeys,
): Promise<void> {
	if (!options.domain) return;
	const saved = await storedDomain(keys);
	if (saved && egnyteOrigin(saved) !== egnyteOrigin(options.domain)) {
		throw new Error(
			'The stored Egnyte credentials belong to a different domain',
		);
	}
}
