import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const rateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
} as const;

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
		{ rateLimitConfig },
	);
}

function record(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null
		? (value as Record<string, unknown>)
		: {};
}

function reasonCode(value: unknown): string | undefined {
	// Google's status and ErrorInfo reason are symbolic codes. Free-form messages and metadata can echo request data.
	return typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_]{1,79}$/.test(value)
		? value
		: undefined;
}

export function googleErrorReason(value: unknown): string | undefined {
	const error = record(value);
	const reasons = [reasonCode(error.status)];
	for (const entries of [error.errors, error.details]) {
		if (!Array.isArray(entries)) continue;
		for (const entry of entries) reasons.push(reasonCode(record(entry).reason));
	}
	return [...new Set(reasons.filter(Boolean))].join(': ') || undefined;
}

function sanitize(error: unknown) {
	if (!(error instanceof ApiError)) return error;
	const reason = googleErrorReason(record(error.body).error);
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
		`Google API request failed with HTTP ${error.status}${reason ? `: ${reason}` : ''}`,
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
	if (!ctx.key) throw new AuthMissingError('googlesiteverification', 'oauth_2');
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
