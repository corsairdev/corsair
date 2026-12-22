export const dailyAccountFields = ['webhook_signature'] as const;

export type DailyAuthOptions = { webhookSecret?: string };
export type DailyStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveDailyTarget(ctx: { key: string }, host?: string) {
	const base = 'https://api.daily.co/v1';
	if (host && host !== new URL(base).hostname)
		throw new Error('Unknown Daily API host');
	return {
		base,
		headers: { Authorization: 'Bearer ' + ctx.key },
		query: {},
		secrets: [],
	};
}
