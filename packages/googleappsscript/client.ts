import {
	AuthMissingError,
	OAuthRefreshError,
	ReconnectRequiredError,
} from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

const rateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
} as const;

// Standard OAuth codes are safe to keep. Some providers echo arbitrary values in the error field.
const oauthErrorCodes = new Set([
	'invalid_client',
	'unauthorized_client',
	'incorrect_client_credentials',
	'invalid_request',
	'unsupported_grant_type',
	'invalid_scope',
	'invalid_grant',
	'server_error',
	'temporarily_unavailable',
]);

export type RequestContext = {
	key?: string;
	_refreshAuth?: () => Promise<string>;
};

async function send(
	base: string,
	key: string,
	options: ApiRequestOptions,
	timeout?: number,
) {
	if (/[^\x21-\x7e]/.test(key) || !key)
		throw new AuthMissingError('googleappsscript', 'oauth_2');
	for (let attempt = 0; ; attempt++) {
		try {
			return await request<unknown>(
				{
					BASE: base,
					VERSION: '',
					WITH_CREDENTIALS: false,
					CREDENTIALS: 'omit',
					HEADERS: { Authorization: `Bearer ${key}` },
					TIMEOUT: timeout,
				},
				options,
				{ rateLimitConfig },
			);
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				error.status !== 429 ||
				attempt === 3 ||
				exhaustedQuota(error)
			)
				throw error;
			await new Promise((resolve) =>
				setTimeout(resolve, error.retryAfter ?? 1000 * 2 ** attempt),
			);
		}
	}
}

function record(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null
		? (value as Record<string, unknown>)
		: {};
}

function reasonCode(value: unknown): string | undefined {
	// Google's status and ErrorInfo reason are symbolic codes.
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

function exhaustedQuota(error: ApiError) {
	const provider = record(record(error.body).error);
	const reason = googleErrorReason(provider) ?? '';
	if (
		/dailyLimitExceeded|monthlyLimitExceeded|DAILY_QUOTA_EXCEEDED|MONTHLY_QUOTA_EXCEEDED/i.test(
			reason,
		)
	)
		return true;
	const details = Array.isArray(provider.details) ? provider.details : [];
	return details.some((entry) => {
		const metadata = record(record(entry).metadata);
		const limit = [
			metadata.quota_limit,
			metadata.quota_unit,
			metadata.quotaLimit,
			metadata.quotaUnit,
		];
		return limit.some(
			(value) => typeof value === 'string' && /(?:day|month)/i.test(value),
		);
	});
}

export function isGoogleQuotaError(error: ApiError) {
	return (
		error.status === 429 ||
		(error.status === 403 &&
			/(?:^|: )(?:dailyLimitExceeded(?:Unreg)?|userRateLimitExceeded|rateLimitExceeded|quotaExceeded|RESOURCE_EXHAUSTED)(?=$|: | \()/i.test(
				error.message.replace(/^Google API request failed with HTTP 403: /, ''),
			))
	);
}

function diagnosticMessage(value: unknown, sent: unknown[]) {
	const message = record(value).message;
	if (typeof message !== 'string') return undefined;
	const messageLength = message.length;
	if (messageLength > 8192) return '[redacted]';

	const echoes = new Set<string>();
	function collect(input: unknown) {
		if (
			typeof input === 'string' &&
			input.length > 1 &&
			input.length <= messageLength
		) {
			echoes.add(input);
			echoes.add(JSON.stringify(input).slice(1, -1));
			echoes.add(encodeURIComponent(input.toWellFormed()));
		} else if (Array.isArray(input)) {
			input.forEach(collect);
		} else if (input && Object.getPrototypeOf(input) === Object.prototype) {
			Object.values(input).forEach(collect);
		}
	}
	sent.forEach(collect);

	const escaped = [...echoes]
		.filter((echo) => echo.length <= messageLength)
		.sort((a, b) => b.length - a.length)
		.map((echo) => echo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
	const spans: Array<{ start: number; end: number }> = [];
	for (const pattern of [
		/(?<![\w.%+-])[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}/gi,
		/\bBearer\s+[\w.~+/-]+=*/gi,
	]) {
		for (const match of message.matchAll(pattern)) {
			spans.push({ start: match.index, end: match.index + match[0].length });
		}
	}
	if (escaped.length > 0) {
		// The lookahead finds overlapping echoes at distinct positions.
		try {
			const pattern = new RegExp(`(?=(${escaped.join('|')}))`, 'gi');
			for (const match of message.matchAll(pattern)) {
				spans.push({
					start: match.index,
					end: match.index + (match[1]?.length ?? 0),
				});
			}
		} catch {
			return '[redacted]';
		}
	}
	spans.sort((a, b) => a.start - b.start);
	let offset = 0;
	let redacted = '';
	for (const { start, end } of spans) {
		if (start >= offset)
			redacted += message.slice(offset, start) + '[redacted]';
		offset = Math.max(offset, end);
	}
	return (
		(redacted + message.slice(offset))
			.replace(/[\u0000-\u001f\u007f]/g, ' ')
			.trim()
			.slice(0, 500) || undefined
	);
}

export function googleErrorDescription(
	value: unknown,
	sent: unknown[],
	httpStatus?: number,
) {
	const code = record(value).code;
	return [
		typeof code === 'number' && code !== httpStatus ? String(code) : undefined,
		googleErrorReason(value),
		diagnosticMessage(value, sent),
	]
		.filter(Boolean)
		.join(': ');
}

function sanitize(
	error: unknown,
	key: string,
	options: ApiRequestOptions,
	sentArgs?: unknown,
) {
	if (!(error instanceof ApiError)) return error;
	const providerError = record(record(error.body).error);
	// The provider can quote only part of a source file in a compilation error.
	const updatesSource =
		options.method === 'PUT' &&
		/^\/?v1\/projects\/[^/]+\/content$/.test(options.url);
	const reason = googleErrorDescription(
		updatesSource ? { ...providerError, message: undefined } : providerError,
		[
			key,
			options.url,
			sentArgs,
			options.path,
			options.query,
			options.headers,
			options.body,
		],
		error.status,
	);
	const requestInfo = { method: error.request.method, url: '/' };
	const window = exhaustedQuota(error)
		? ' (daily or monthly quota exhausted)'
		: '';
	return new ApiError(
		requestInfo,
		{
			url: '/',
			ok: false,
			status: error.status,
			statusText: '',
			body: undefined,
		},
		`Google API request failed with HTTP ${error.status}${reason ? `: ${reason}` : ''}${window}`,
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
	timeout?: number,
	sentArgs?: unknown,
): Promise<unknown> {
	if (!ctx.key) throw new AuthMissingError('googleappsscript', 'oauth_2');
	try {
		return await send(base, ctx.key, options, timeout);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth
		) {
			throw sanitize(error, ctx.key, options, sentArgs);
		}
		try {
			ctx.key = await ctx._refreshAuth();
		} catch (refreshError) {
			if (
				refreshError instanceof AuthMissingError ||
				refreshError instanceof ReconnectRequiredError
			)
				throw refreshError;
			if (refreshError instanceof OAuthRefreshError) {
				const code = refreshError.errorCode;
				throw new OAuthRefreshError(
					refreshError.status,
					code && oauthErrorCodes.has(code) ? code : undefined,
				);
			}
			throw new Error('Google OAuth token refresh failed');
		}
		try {
			return await send(base, ctx.key, options, timeout);
		} catch (retryError) {
			throw sanitize(retryError, ctx.key, options, sentArgs);
		}
	}
}
