export const callrailAccountFields = ['webhook_signature'] as const;

export type CallRailAuthOptions = { webhookSecret?: string };
export type CallRailStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveCallRailTarget(ctx: { key: string }, host?: string) {
	const base = 'https://api.callrail.com';
	if (host && host !== new URL(base).hostname)
		throw new Error('Unknown CallRail API host');
	return {
		base,
		headers: { Authorization: `Token token="${ctx.key}"` },
		query: {},
		secrets: [],
	};
}
