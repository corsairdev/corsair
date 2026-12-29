/**
 * Values a connected account stores beside its API key. webhook_signature is
 * the secret its Streams and Webhooks deliveries are signed with: the plugin
 * sends it as their security token and verifies deliveries against it.
 */
export const quicknodeAccountFields = ['webhook_signature'] as const;

/** QuickNode has one API host and no per-account options. */
export type QuickNodeAuthOptions = Record<never, never>;

export type QuickNodeStoredKeys = {
	[K in (typeof quicknodeAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const BASE_URL = 'https://api.quicknode.com';

/** The base URL and API key header for one QuickNode call (every API shares the host). */
export async function resolveQuickNodeTarget(
	ctx: {
		key: string;
		options: QuickNodeAuthOptions;
		keys?: QuickNodeStoredKeys;
	},
	_host?: string,
) {
	return {
		base: BASE_URL,
		headers: { 'x-api-key': ctx.key },
		query: {},
		secrets: [ctx.key],
	};
}
