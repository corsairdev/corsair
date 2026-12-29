import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

const cloudDefault = 'https://cloud.langfuse.com';

export const langfuseAccountFields = ['instance_url'] as const;
export type LangfuseAuthOptions = { instanceUrl?: string };
export type LangfuseStoredKeys = {
	get_instance_url?: () => Promise<string | null | undefined>;
};

function baseUrl(value: string): string {
	const url = URL.parse(value);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash
	) {
		throw new AuthMissingError(
			'langfuse',
			'api_key',
			'Set an HTTPS Langfuse instance URL.',
		);
	}
	return url.origin + url.pathname.replace(/\/+$/, '');
}

async function storedUrl(keys?: LangfuseStoredKeys) {
	return keys?.get_instance_url
		? tryGetStoredKey(keys.get_instance_url)
		: undefined;
}

export async function resolveLangfuseTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: LangfuseAuthOptions;
		keys?: LangfuseStoredKeys;
	},
	path?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const divider = ctx.key.indexOf(':');
	if (divider < 1 || divider === ctx.key.length - 1) {
		throw new AuthMissingError(
			'langfuse',
			'api_key',
			'Join the Langfuse public and secret keys with a colon.',
		);
	}
	const encoded = Buffer.from(ctx.key).toString('base64');
	return {
		base: baseUrl(
			options.instanceUrl ?? (await storedUrl(ctx.keys)) ?? cloudDefault,
		),
		headers: {
			Authorization: `Basic ${encoded}`,
			...(path === '/api/public/otel/v1/traces'
				? { 'X-Langfuse-Ingestion-Version': '4' }
				: {}),
		},
		query: {},
		secrets: [
			ctx.key,
			encoded,
			ctx.key.slice(0, divider),
			ctx.key.slice(divider + 1),
		],
	};
}

export async function checkLangfuseStoredPairing(
	options: LangfuseAuthOptions,
	keys?: LangfuseStoredKeys,
) {
	if (
		options.instanceUrl &&
		baseUrl(options.instanceUrl) !==
			baseUrl((await storedUrl(keys)) ?? cloudDefault)
	) {
		throw new AuthMissingError(
			'langfuse',
			'api_key',
			'The stored key belongs to a different Langfuse instance.',
		);
	}
}
