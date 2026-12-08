export const mercuryAccountFields = ['webhook_endpoint_id'] as const;
export type MercuryAuthOptions = { sandbox?: boolean; webhookSecret?: string };
export type MercuryStoredKeys = object;

export function resolveMercuryTarget(
	ctx: { key: string; options: MercuryAuthOptions },
	host?: string,
) {
	if (host === 'vault-api.mercury.com' && ctx.options.sandbox) {
		throw new Error(
			'Mercury Vault card reveal requires a production connection',
		);
	}
	return {
		base:
			host === 'vault-api.mercury.com'
				? 'https://vault-api.mercury.com'
				: ctx.options.sandbox
					? 'https://api-sandbox.mercury.com'
					: 'https://api.mercury.com',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}
