export const elasticemailAccountFields = [
	'webhook_signature',
	'webhook_request_target',
] as const;

export type ElasticEmailAuthOptions = {
	webhookSecret?: string;
	webhookRequestTarget?: string;
};

export type ElasticEmailStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

export function resolveElasticEmailTarget(
	ctx: { key: string },
	host = 'api.elasticemail.com/v5',
) {
	if (
		host !== 'api.elasticemail.com/v5' &&
		host !== 'api.elasticemail.com/v4'
	) {
		throw new Error('Unknown Elastic Email API host');
	}
	const authHeader = host.endsWith('/v4')
		? 'X-ElasticEmail-ApiKey'
		: 'X-Auth-Token';
	return {
		base: `https://${host}`,
		headers: { [authHeader]: ctx.key },
		query: {},
		secrets: [],
	};
}
