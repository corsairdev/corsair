export const wiseAccountFields = ['subscription_id'] as const;
export type WiseAuthOptions = { sandbox?: boolean };
export type WiseStoredKeys = object;

export function resolveWiseTarget(
	ctx: { key: string; options: WiseAuthOptions },
	_host?: string,
) {
	const domain = ctx.options.sandbox ? 'api.wise-sandbox.com' : 'api.wise.com';
	return {
		base: `https://${domain}/2026Q4`,
		headers: { ...(ctx.key ? { Authorization: `Bearer ${ctx.key}` } : {}) },
		query: {},
		secrets: [],
	};
}
