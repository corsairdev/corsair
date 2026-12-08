export const jobberAccountFields = ['jobber_account_id'] as const;
export type JobberAuthOptions = Record<never, never>;
export type JobberStoredKeys = Record<never, never>;

export function resolveJobberTarget(ctx: { key: string }, _host?: string) {
	if (!/^[\x21-\x7e]+$/.test(ctx.key))
		throw new Error('Jobber OAuth token contains invalid header characters');
	return {
		base: 'https://api.getjobber.com/api',
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'X-JOBBER-GRAPHQL-VERSION': '2025-04-16',
		},
		query: {},
		secrets: [ctx.key],
	};
}
