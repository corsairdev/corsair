import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export type RequestContext = {
	key?: string;
	_refreshAuth?: () => Promise<string>;
};

function send(base: string, key: string, options: ApiRequestOptions) {
	return request<unknown>(
		{
			BASE: base,
			VERSION: '',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			HEADERS: { Authorization: `Bearer ${key}` },
		},
		options,
	);
}

function sanitize(error: unknown) {
	if (!(error instanceof ApiError)) return error;
	const requestInfo = { method: error.request.method, url: '/' };
	return new ApiError(
		requestInfo,
		{
			url: '/',
			ok: false,
			status: error.status,
			statusText: '',
			body: undefined,
		},
		`Google API request failed with HTTP ${error.status}`,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

export async function sendRequest(
	base: string,
	ctx: RequestContext,
	options: ApiRequestOptions,
): Promise<unknown> {
	if (!ctx.key) throw new AuthMissingError('googledriveactivity', 'oauth_2');
	try {
		return await send(base, ctx.key, options);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth
		) {
			throw sanitize(error);
		}
		const token = await ctx._refreshAuth();
		try {
			return await send(base, token, options);
		} catch (retryError) {
			throw sanitize(retryError);
		}
	}
}
