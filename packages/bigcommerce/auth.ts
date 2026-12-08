import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const bigcommerceAccountFields = ['store_hash'] as const;

export type BigCommerceAuthOptions = {
	storeHash?: string;
	webhookSecret?: string;
};

export type BigCommerceStoredKeys = {
	get_store_hash?: () => Promise<string | null | undefined>;
};

function validHash(hash: string | undefined): string {
	if (!hash || !/^[a-zA-Z0-9]+$/.test(hash)) {
		throw new AuthMissingError('bigcommerce', 'api_key');
	}
	return hash;
}

async function storedHash(keys?: BigCommerceStoredKeys) {
	return keys?.get_store_hash
		? tryGetStoredKey(keys.get_store_hash)
		: undefined;
}

export async function checkBigCommerceStoredPairing(
	options: BigCommerceAuthOptions,
	keys?: BigCommerceStoredKeys,
) {
	const hash = validHash(await storedHash(keys));
	if (options.storeHash !== undefined && options.storeHash !== hash) {
		throw new AuthMissingError('bigcommerce', 'api_key');
	}
}

export async function resolveBigCommerceTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: BigCommerceAuthOptions;
		keys?: BigCommerceStoredKeys;
	},
	_host?: string,
) {
	const inlineHash =
		(ctx.tenantId ?? 'default') === 'default'
			? ctx.options.storeHash
			: undefined;
	const hash = validHash(inlineHash ?? (await storedHash(ctx.keys)));
	return {
		base: `https://api.bigcommerce.com/stores/${hash}`,
		headers: { 'X-Auth-Token': ctx.key },
		query: {},
		secrets: [hash],
	};
}
