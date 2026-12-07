import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const auth0AccountFields = ['instance_url'] as const;

export type Auth0AuthOptions = {
	/** HTTPS origin of the tenant that issued the Management API token. */
	instanceUrl?: string;
};

export type Auth0StoredKeys = {
	get_instance_url?: () => Promise<string | null | undefined>;
};

function baseUrl(input: string): string {
	const url = URL.parse(input);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		!['/', '/api/v2', '/api/v2/'].includes(url.pathname)
	) {
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'Use the HTTPS origin of the Auth0 tenant.',
		);
	}
	return `${url.origin}/api/v2`;
}

async function storedInstance(keys?: Auth0StoredKeys) {
	return keys?.get_instance_url
		? (await tryGetStoredKey(keys.get_instance_url))?.trim()
		: undefined;
}

export async function resolveAuth0Target(
	ctx: { key: string; options: Auth0AuthOptions; keys?: Auth0StoredKeys },
	_host?: string,
) {
	const host =
		ctx.options.instanceUrl?.trim() || (await storedInstance(ctx.keys));
	if (!host) {
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'Connect the Management API token with its tenant origin.',
		);
	}
	return {
		base: baseUrl(host),
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}

export async function checkAuth0StoredPairing(
	options: Auth0AuthOptions,
	keys?: Auth0StoredKeys,
) {
	const override = options.instanceUrl?.trim();
	if (!override) return;
	const stored = await storedInstance(keys);
	if (!stored || baseUrl(stored) !== baseUrl(override)) {
		throw new AuthMissingError(
			'auth0',
			'api_key',
			'The stored token belongs to a different Auth0 tenant.',
		);
	}
}
