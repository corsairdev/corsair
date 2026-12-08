import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const judgemeAccountFields = ['shop_domain'] as const;

export type JudgeMeAuthOptions = {
	shopDomain?: string;
};

export type JudgeMeStoredKeys = {
	get_shop_domain?: () => Promise<string | null | undefined>;
};

function checkedStore(value: string | undefined): string {
	if (!value || !/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(value)) {
		throw new AuthMissingError('judgeme', 'api_key');
	}
	return value.toLowerCase();
}

async function storedStore(keys?: JudgeMeStoredKeys) {
	return keys?.get_shop_domain
		? tryGetStoredKey(
				() => keys.get_shop_domain?.() ?? Promise.resolve(undefined),
			)
		: undefined;
}

export async function checkJudgeMeStoredPairing(
	options: JudgeMeAuthOptions,
	keys?: JudgeMeStoredKeys,
) {
	const store = checkedStore(await storedStore(keys));
	if (
		options.shopDomain !== undefined &&
		checkedStore(options.shopDomain) !== store
	) {
		throw new AuthMissingError('judgeme', 'api_key');
	}
}

export async function resolveJudgeMeTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: JudgeMeAuthOptions;
		keys?: JudgeMeStoredKeys;
	},
	host?: string,
) {
	const store = checkedStore(
		((ctx.tenantId ?? 'default') === 'default'
			? ctx.options.shopDomain
			: undefined) ?? (await storedStore(ctx.keys)),
	);
	return {
		store,
		base:
			host === 'judge.me' ? 'https://judge.me' : 'https://api.judge.me/api/v1',
		headers: { 'X-Api-Token': ctx.key },
		query: host === 'judge.me' ? {} : { shop_domain: store },
		secrets: [store],
	};
}
