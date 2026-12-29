export const avomaAccountFields = ['webhook_signature'] as const;

export type AvomaAuthOptions = { webhookSecret?: string };
export type AvomaStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveAvomaTarget(ctx: { key: string }, host?: string) {
	const base = 'https://api.avoma.com';
	if (host && host !== new URL(base).hostname)
		throw new Error('Unknown Avoma API host');
	return {
		base,
		headers: { Authorization: 'Bearer ' + ctx.key },
		query: {},
		secrets: [],
	};
}
