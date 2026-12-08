export const triggerdevAccountFields = ['webhook_signature'] as const;

export type TriggerDevAuthOptions = { webhookSecret?: string };
export type TriggerDevStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveTriggerDevTarget(ctx: { key: string }, host?: string) {
	const base = 'https://api.trigger.dev';
	if (host && host !== new URL(base).hostname)
		throw new Error('Unknown Trigger.dev API host');
	return {
		base,
		headers: { Authorization: 'Bearer ' + ctx.key },
		query: {},
		secrets: [],
	};
}
