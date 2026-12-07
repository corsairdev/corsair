import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { CompaniesHouseContext } from './index';

export const COMPANIESHOUSE_API_BASE =
	'https://api.company-information.service.gov.uk';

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
		throw new Error('Invalid CompaniesHouse path parameter');
	return encodeURIComponent(value);
}

// The response stays unknown until the endpoint validates its provider schema.
export async function sendRequest(
	ctx: CompaniesHouseContext,
	options: ApiRequestOptions,
): Promise<unknown> {
	if (!ctx.key) throw new AuthMissingError('companieshouse', 'api_key');
	try {
		return await request<unknown>(
			{
				BASE: ctx.options.sandbox
					? 'https://api-sandbox.company-information.service.gov.uk'
					: COMPANIESHOUSE_API_BASE,
				VERSION: '1',
				CREDENTIALS: 'omit',
				WITH_CREDENTIALS: false,
				ENCODE_PATH: encodeSegment,
				TIMEOUT: 60_000,
				HEADERS: {
					Accept: 'application/json',
					Authorization: `Basic ${Buffer.from(ctx.key + ':', 'utf8').toString('base64')}`,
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
			`CompaniesHouse ${error.status} on ${options.method} ${options.url}`,
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
}
