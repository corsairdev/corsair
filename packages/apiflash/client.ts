import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const apiFlashBase = 'https://api.apiflash.com';

export async function storedApiKey(
	get: () => Promise<string | null | undefined>,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function redact(message: string, secrets: readonly string[]): string {
	const terms = [
		...new Set(
			secrets
				.filter(Boolean)
				.flatMap((value) => [
					value,
					encodeURIComponent(value),
					new URLSearchParams({ value }).toString().slice(6),
				]),
		),
	].sort((a, b) => b.length - a.length);
	for (const value of terms) {
		const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		const pattern =
			value.length < 4 ? `(?<![\\w])${escaped}(?![\\w])` : escaped;
		message = message.replace(new RegExp(pattern, 'g'), '[REDACTED]');
	}
	return message
		.replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, '[REDACTED]')
		.replace(/\+?\d[\d .()-]{7,}\d/g, '[REDACTED]');
}

function providerReason(body: unknown, fallback: string) {
	if (typeof body === 'string')
		return body.replace(/<[^>]+>/g, ' ').trim() || fallback;
	if (body && typeof body === 'object') {
		const json = body as Record<string, unknown>;
		const reason = json.error_message ?? json.message ?? json.error;
		if (typeof reason === 'string') return reason;
		const validation = Object.entries(json).flatMap(([field, values]) =>
			Array.isArray(values) &&
			values.every((value) => typeof value === 'string')
				? [`${field}: ${values.join(', ')}`]
				: [],
		);
		if (validation.length) return validation.join('; ');
	}
	return fallback;
}

export async function apiFlashRequest<T>(
	key: string,
	options: ApiRequestOptions,
	values: readonly string[] = [],
): Promise<T> {
	if (!key) throw new AuthMissingError('apiflash', 'api_key');
	try {
		return await request<T>(
			{
				BASE: apiFlashBase,
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TIMEOUT: 60_000,
				ENCODE_PATH: encodeURIComponent,
			},
			options,
			{
				rateLimitConfig: {
					enabled: true,
					maxRetries: 0,
					initialRetryDelay: 1000,
					backoffMultiplier: 2,
					headerNames: {
						retryAfter: 'Retry-After',
						limit: 'X-Quota-Limit',
						remaining: 'X-Quota-Remaining',
					},
				},
			},
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		const secrets = [key, ...values];
		const reason = redact(providerReason(error.body, error.message), secrets);
		const fields =
			error.body && typeof error.body === 'object'
				? (error.body as Record<string, unknown>)
				: {};
		const type =
			typeof fields.error_type === 'string'
				? redact(fields.error_type, secrets)
				: undefined;
		const requestId =
			typeof fields.request_id === 'string'
				? redact(fields.request_id, secrets)
				: undefined;

		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: apiFlashBase + options.url,
				ok: false,
				status: error.status,
				statusText: redact(error.statusText, secrets),
				body: {
					...(type ? { error_type: type } : {}),
					error_message: reason,
					...(requestId ? { request_id: requestId } : {}),
					...(typeof fields.status_code === 'number'
						? { status_code: fields.status_code }
						: {}),
				},
			},
			reason,
			{
				retryAfter: error.retryAfter,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
}
