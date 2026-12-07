export const mercuryAccountFields = ['webhook_endpoint_id'] as const;
export type MercuryAuthOptions = { sandbox?: boolean; webhookSecret?: string };
export type MercuryStoredKeys = object;

export function resolveMercuryTarget(
	ctx: { key: string; options: MercuryAuthOptions },
	_host?: string,
) {
	return {
		base: ctx.options.sandbox
			? 'https://api-sandbox.mercury.com'
			: 'https://api.mercury.com',
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}
