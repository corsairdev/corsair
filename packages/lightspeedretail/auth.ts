import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const lightspeedretailAccountFields = ['store', 'retailer_id'] as const;

export type LightspeedRetailAuthOptions = {
	store?: string;
	webhookSecret?: string;
	retailerId?: string;
};

export type LightspeedRetailStoredKeys = {
	get_store?: () => Promise<string | null | undefined>;
};

function checkedStore(value: string | undefined): string {
	if (!value || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(value)) {
		throw new AuthMissingError('lightspeedretail', 'api_key');
	}
	return value;
}

async function storedStore(keys?: LightspeedRetailStoredKeys) {
	return keys?.get_store
		? tryGetStoredKey(() => keys.get_store?.() ?? Promise.resolve(undefined))
		: undefined;
}

export async function checkLightspeedRetailStoredPairing(
	options: LightspeedRetailAuthOptions,
	keys?: LightspeedRetailStoredKeys,
) {
	const store = checkedStore(await storedStore(keys));
	if (options.store !== undefined && options.store !== store) {
		throw new AuthMissingError('lightspeedretail', 'api_key');
	}
}

export async function resolveLightspeedRetailTarget(
	ctx: {
		key: string;
		options: LightspeedRetailAuthOptions;
		keys?: LightspeedRetailStoredKeys;
	},
	_host?: string,
) {
	const store = checkedStore(
		ctx.options.store ?? (await storedStore(ctx.keys)),
	);
	return {
		base: `https://${store}.retail.lightspeed.app`,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [store],
	};
}
