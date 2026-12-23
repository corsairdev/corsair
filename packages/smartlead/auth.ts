const bases = {
	'server.smartlead.ai': 'https://server.smartlead.ai/api/v1',
	'prospect-api.smartlead.ai': 'https://prospect-api.smartlead.ai/api/v1',
} as const;

export const smartleadAccountFields = ['webhook_signature'] as const;
export type SmartleadAuthOptions = Record<never, never>;
export type SmartleadStoredKeys = {
	get_webhook_signature?: () => Promise<string | null | undefined>;
};

export function resolveSmartleadTarget(
	ctx: { key: string },
	host = 'server.smartlead.ai',
) {
	if (!Object.hasOwn(bases, host))
		throw new Error('Unknown Smartlead API host');
	return {
		base: bases[host as keyof typeof bases],
		headers: { 'X-API-Key': ctx.key },
		query: {},
		secrets: [],
	};
}
