import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const plaidAccountFields = ['environment'] as const;
export type PlaidAuthOptions = {
	environment?: 'sandbox' | 'production';
};
export type PlaidStoredKeys = {
	get_environment?: () => Promise<string | null | undefined>;
};

async function storedEnvironment(keys?: PlaidStoredKeys) {
	return tryGetStoredKey(async () => keys?.get_environment?.());
}

export function environmentOf(value?: string) {
	if (value === undefined || value === 'sandbox') return 'sandbox';
	if (value === 'production') return 'production';
	throw new AuthMissingError(
		'plaid',
		'api_key',
		'Choose Sandbox or Production. Plaid retired Development.',
	);
}

export async function checkPlaidStoredPairing(
	options: PlaidAuthOptions,
	keys?: PlaidStoredKeys,
) {
	if (
		options.environment &&
		options.environment !== environmentOf(await storedEnvironment(keys))
	) {
		throw new AuthMissingError(
			'plaid',
			'api_key',
			'The stored Plaid credential belongs to a different environment.',
		);
	}
}

export async function resolvePlaidTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: PlaidAuthOptions;
		keys?: PlaidStoredKeys;
	},
	_host?: string,
) {
	const options = (ctx.tenantId ?? 'default') === 'default' ? ctx.options : {};
	const environment = environmentOf(
		options.environment ?? (await storedEnvironment(ctx.keys)),
	);
	const [client, secret, extra] = ctx.key.split(':');
	if (!client || !secret || extra !== undefined || /\s/.test(ctx.key)) {
		throw new AuthMissingError(
			'plaid',
			'api_key',
			'Use the Plaid client ID and secret separated by a colon.',
		);
	}
	return {
		base: `https://${environment}.plaid.com`,
		headers: {
			'PLAID-CLIENT-ID': client,
			'PLAID-SECRET': secret,
			'Plaid-Version': '2020-09-14',
		},
		query: {},
		secrets: [ctx.key, secret],
	};
}
