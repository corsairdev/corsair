import type { AuthTypes } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const JUDGEME_AUTH_URL = 'https://app.judge.me/oauth/authorize';
export const JUDGEME_TOKEN_URL = 'https://judge.me/oauth/token';

export const judgemeAccountFields = ['shop_domain'] as const;

export type JudgeMeAuthOptions = {
	authType?: AuthTypes;
	/** The store a private token belongs to. A sign-in already names its store. */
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
	const base =
		host === 'judge.me' ? 'https://judge.me' : 'https://api.judge.me/api/v1';
	// Judge.me reads the store from an OAuth token, and refuses that token in
	// X-Api-Token.
	if ((ctx.options.authType ?? 'api_key') !== 'api_key') {
		// The judge.me host takes a private token and its store in the body.
		if (host === 'judge.me') {
			throw new Error(
				"Judge.me's manual review requests need the store's private API token. Connect with authType 'api_key' to send them.",
			);
		}
		const headers: Record<string, string> = {
			Authorization: `Bearer ${ctx.key}`,
		};
		const secrets: string[] = [];
		return { base, headers, query: {}, secrets };
	}
	const store = checkedStore(
		((ctx.tenantId ?? 'default') === 'default'
			? ctx.options.shopDomain
			: undefined) ?? (await storedStore(ctx.keys)),
	);
	return {
		store,
		base,
		headers: { 'X-Api-Token': ctx.key },
		query: host === 'judge.me' ? {} : { shop_domain: store },
		secrets: [store],
	};
}
