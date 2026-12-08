import { AuthMissingError } from 'corsair/core';

export const crispAccountFields = [
	'tier',
	'website_id',
	'webhook_signature',
] as const;

export type CrispAuthOptions = {
	tier?: 'website' | 'plugin';
	webhookSecret?: string;
};

export type CrispStoredKeys = {
	get_tier?: () => Promise<string | null | undefined>;
};

export async function resolveCrispTarget(
	ctx: {
		key: string;
		options: CrispAuthOptions;
		keys?: CrispStoredKeys;
		tenantId?: string;
	},
	_host?: string,
) {
	const separator = ctx.key.indexOf(':');
	if (separator < 1 || separator === ctx.key.length - 1) {
		throw new AuthMissingError('crisp', 'api_key');
	}
	const encoded = Buffer.from(ctx.key).toString('base64');
	const configuredTier =
		ctx.tenantId && ctx.tenantId !== 'default' ? undefined : ctx.options.tier;
	const tier = configuredTier ?? (await storedTier(ctx.keys)) ?? 'website';
	if (tier !== 'website' && tier !== 'plugin') {
		throw new Error('Crisp tier must be website or plugin');
	}
	return {
		base: 'https://api.crisp.chat',
		headers: {
			Authorization: `Basic ${encoded}`,
			'X-Crisp-Tier': tier,
		},
		query: {},
		secrets: [
			ctx.key,
			encoded,
			ctx.key.slice(0, separator),
			ctx.key.slice(separator + 1),
		],
	};
}

async function storedTier(keys?: CrispStoredKeys) {
	try {
		return await keys?.get_tier?.();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}
