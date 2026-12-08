import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

export const adyenAccountFields = [
	'environment',
	'checkout_live_prefix',
] as const;
export type AdyenAuthOptions = {
	environment?: 'test' | 'live';
	checkoutLivePrefix?: string;
};
type Getter = () => Promise<string | null | undefined>;
export type AdyenStoredKeys = {
	get_environment?: Getter;
	get_checkout_live_prefix?: Getter;
};
const read = (get?: Getter) => tryGetStoredKey(async () => get?.());

function environmentOf(value?: string) {
	if (value === undefined || value === 'test') return 'test';
	if (value === 'live') return 'live';
	throw new AuthMissingError('adyen', 'api_key', 'Select Test or Live.');
}

export async function checkAdyenStoredPairing(
	options: AdyenAuthOptions,
	keys?: AdyenStoredKeys,
) {
	if (
		options.environment &&
		options.environment !== environmentOf(await read(keys?.get_environment))
	) {
		throw new AuthMissingError(
			'adyen',
			'api_key',
			'The stored API key belongs to a different Adyen environment.',
		);
	}
	if (
		options.checkoutLivePrefix &&
		options.checkoutLivePrefix !== (await read(keys?.get_checkout_live_prefix))
	) {
		throw new AuthMissingError(
			'adyen',
			'api_key',
			'Use the Checkout prefix associated with the stored API key.',
		);
	}
}

export async function resolveAdyenTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: AdyenAuthOptions;
		keys?: AdyenStoredKeys;
	},
	host?: string,
) {
	const options = (ctx.tenantId ?? 'default') === 'default' ? ctx.options : {};
	const environment = environmentOf(
		options.environment ?? (await read(ctx.keys?.get_environment)),
	);
	const checkout = host === 'checkout-test.adyen.com';
	let base = checkout
		? 'https://checkout-test.adyen.com'
		: 'https://management-test.adyen.com';
	if (environment === 'live') {
		base = 'https://management-live.adyen.com';
		if (checkout) {
			const prefix =
				options.checkoutLivePrefix ??
				(await read(ctx.keys?.get_checkout_live_prefix));
			if (!prefix || !/^[A-Za-z0-9][A-Za-z0-9-]{0,39}$/.test(prefix)) {
				throw new AuthMissingError(
					'adyen',
					'api_key',
					'Set the company Checkout URL prefix from the Live Customer Area.',
				);
			}
			base = `https://${prefix}-checkout-live.adyenpayments.com/checkout`;
		}
	}
	return {
		base,
		headers: { 'X-API-Key': ctx.key },
		query: {},
		secrets: [ctx.key],
	};
}
