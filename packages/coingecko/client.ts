import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { CoinGeckoContext } from './index';

export const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

/** A path parameter is one segment, including when a provider ID contains a slash. */
function encodeSegment(value: string): string {
	if (!value || value === '.' || value === '..')
		throw new Error('Invalid CoinGecko path parameter');
	return encodeURIComponent(value);
}

// The response stays unknown until the endpoint validates its provider schema.
export async function sendRequest(
	ctx: CoinGeckoContext,
	options: ApiRequestOptions,
): Promise<unknown> {
	try {
		return await request<unknown>(
			{
				BASE: COINGECKO_API_BASE,
				VERSION: '1',
				CREDENTIALS: 'omit',
				WITH_CREDENTIALS: false,
				ENCODE_PATH: encodeSegment,
				TIMEOUT: 60_000,
				HEADERS: {
					Accept: 'application/json',
					...(ctx.key ? { 'x-cg-demo-api-key': ctx.key } : {}),
				},
			},
			options,
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		// The provider can echo query terms, post content or credentials in errors.
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: options.url,
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body: undefined,
			},
			`CoinGecko ${error.status} on ${options.method} ${options.url}`,
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
}
