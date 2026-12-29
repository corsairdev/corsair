export const birdAccountFields = ['webhook_signature'] as const;
export type BirdAuthOptions = { webhookSecret?: string };
export type BirdStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveBirdTarget(ctx: { key: string }, host?: string) {
	const region = /^bk_(us1|eu1)_/.exec(ctx.key)?.[1];
	if (!region || host)
		throw new Error(
			'Use a Bird platform API key with a supported region prefix',
		);
	return {
		base: `https://${region}.platform.bird.com`,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}
