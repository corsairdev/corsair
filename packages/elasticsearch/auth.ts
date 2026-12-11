import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const elasticsearchAccountFields = ['instance_url'] as const;
export type ElasticsearchAuthOptions = { instanceUrl?: string };
export type ElasticsearchStoredKeys = {
	get_instance_url?: () => Promise<string | null | undefined>;
};

function baseUrl(value: string): string {
	const url = URL.parse(value);
	const local =
		url && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		!url ||
		!(url.protocol === 'https:' || (local && url.protocol === 'http:')) ||
		url.username ||
		url.password ||
		url.search ||
		url.hash
	) {
		throw new AuthMissingError(
			'elasticsearch',
			'api_key',
			'Set an HTTPS cluster URL or a local HTTP endpoint.',
		);
	}
	return url.origin + url.pathname.replace(/\/+$/, '');
}

async function storedUrl(keys?: ElasticsearchStoredKeys) {
	return keys?.get_instance_url
		? tryGetStoredKey(keys.get_instance_url)
		: undefined;
}

export async function resolveElasticsearchTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: ElasticsearchAuthOptions;
		keys?: ElasticsearchStoredKeys;
	},
	_host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const configured = options.instanceUrl ?? (await storedUrl(ctx.keys));
	if (!configured)
		throw new AuthMissingError(
			'elasticsearch',
			'api_key',
			'Set the Elasticsearch cluster URL.',
		);
	return {
		base: baseUrl(configured),
		headers: { Authorization: `ApiKey ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkElasticsearchStoredPairing(
	options: ElasticsearchAuthOptions,
	keys?: ElasticsearchStoredKeys,
) {
	if (!options.instanceUrl) return;
	const stored = await storedUrl(keys);
	if (!stored || baseUrl(options.instanceUrl) !== baseUrl(stored)) {
		throw new AuthMissingError(
			'elasticsearch',
			'api_key',
			'The stored key belongs to a different Elasticsearch cluster.',
		);
	}
}
