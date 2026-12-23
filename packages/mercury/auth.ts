export const mercuryAccountFields = [
	'webhook_endpoint_id',
	'api_domain',
] as const;
export type MercuryAuthOptions = { sandbox?: boolean; webhookSecret?: string };
export type MercuryStoredKeys = {
	get_api_domain?: () => Promise<string | null>;
};

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * Reads a stored value. `ctx.keys.get_*()` throws, rather than returning
 * null, when the account has no DEK at all: a valid state for an account that
 * passes the key in plugin options. Anything else thrown is a real failure
 * and propagates.
 */
export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		const value = await getter();
		return value ?? undefined;
	} catch (error) {
		if (error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export async function resolveMercuryTarget(
	ctx: {
		key: string;
		options: MercuryAuthOptions;
		tenantId?: string;
		keys?: MercuryStoredKeys;
	},
	host?: string,
) {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	const domain =
		isDefaultTenant && ctx.options.sandbox !== undefined
			? undefined
			: await tryGetStoredKey(async () => ctx.keys?.get_api_domain?.());
	const origin = domain?.trim().replace(/\/+$/, '');
	if (
		origin &&
		origin !== 'https://api.mercury.com' &&
		origin !== 'https://api-sandbox.mercury.com'
	) {
		throw new Error('Use the Mercury production or sandbox API origin');
	}
	const sandbox =
		isDefaultTenant && ctx.options.sandbox !== undefined
			? ctx.options.sandbox
			: origin === 'https://api-sandbox.mercury.com';
	if (host === 'vault-api.mercury.com' && sandbox) {
		throw new Error(
			'Mercury Vault card reveal requires a production connection',
		);
	}
	return {
		base:
			host === 'vault-api.mercury.com'
				? 'https://vault-api.mercury.com'
				: sandbox
					? 'https://api-sandbox.mercury.com'
					: 'https://api.mercury.com',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}
