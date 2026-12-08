export const wiseAccountFields = ['subscription_id', 'api_domain'] as const;
export type WiseAuthOptions = { sandbox?: boolean };

const tenantOrigins: Readonly<Partial<Record<string, WiseAuthOptions>>> = {
	'https://api.wise.com': { sandbox: false },
	'https://api.wise-sandbox.com': { sandbox: true },
};

export type WiseStoredKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

type WiseConnection = {
	tenantId?: string;
	options: WiseAuthOptions;
	keys?: WiseStoredKeys;
};

export async function resolveWiseConnection(
	ctx: WiseConnection,
): Promise<WiseAuthOptions> {
	if ((ctx.tenantId ?? 'default') === 'default') return ctx.options;
	const stored = await ctx.keys?.get_api_domain?.().catch((error: unknown) => {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	});
	const origin = stored?.trim().replace(/\/+$/, '');
	if (!origin) return {};
	const connection = tenantOrigins[origin];
	if (!Object.hasOwn(tenantOrigins, origin) || !connection)
		throw new Error('Use a documented Wise API origin');
	return connection;
}

export async function resolveWiseTarget(
	ctx: WiseConnection & { key: string },
	_host?: string,
) {
	const options = await resolveWiseConnection(ctx);
	const domain = options.sandbox ? 'api.wise-sandbox.com' : 'api.wise.com';
	return {
		base: `https://${domain}/2026Q4`,
		headers: { ...(ctx.key ? { Authorization: `Bearer ${ctx.key}` } : {}) },
		query: {},
		secrets: [],
	};
}
