import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const lightspeedRetailCallStore = Symbol('lightspeedRetailCallStore');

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

export async function storedStore(keys?: LightspeedRetailStoredKeys) {
	return keys?.get_store
		? tryGetStoredKey(() => keys.get_store?.() ?? Promise.resolve(undefined))
		: undefined;
}

export function checkLightspeedRetailStoredPairing(
	options: LightspeedRetailAuthOptions,
	stored: string | undefined,
) {
	const store = checkedStore(stored);
	if (options.store !== undefined && options.store !== store) {
		throw new AuthMissingError('lightspeedretail', 'api_key');
	}
	return store;
}

export async function resolveLightspeedRetailTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: LightspeedRetailAuthOptions;
		keys?: LightspeedRetailStoredKeys;
		[lightspeedRetailCallStore]?: string;
	},
	_host?: string,
) {
	const store = checkedStore(
		ctx[lightspeedRetailCallStore] ??
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.store
				: undefined) ??
			(await storedStore(ctx.keys)),
	);
	return {
		base: `https://${store}.retail.lightspeed.app`,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [store],
	};
}
