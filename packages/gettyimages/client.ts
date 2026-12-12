import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import { apiCredentials } from './auth';
import { cleanGettyImagesOutput, errorRedactor } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
const origin = 'https://api.gettyimages.com';

function record(input: unknown): Record<string, unknown> {
	return input && typeof input === 'object' && !Array.isArray(input)
		? (input as Record<string, unknown>)
		: {};
}
function retryAfterMs(value: string | null) {
	if (!value) return;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const stamp = Date.parse(value);
	if (Number.isFinite(stamp)) return Math.max(0, stamp - Date.now());
}

export async function requestGettyImages(
	method: Method,
	path: string,
	query: URLSearchParams,
	key: string,
	headers: Record<string, string>,
	body: unknown,
	sent: Record<string, unknown>,
	download: boolean,
	requiresUser: boolean,
) {
	const { apiKey, token, user } = apiCredentials.parse(JSON.parse(key));
	if (requiresUser && !user)
		throw new AuthMissingError('gettyimages', 'oauth_2');
	const url = new URL(path, origin);
	url.search = query.toString();
	const credentials = [apiKey, token];
	const scrub = errorRedactor(credentials, sent);
	let response: Response;
	let totalWait = 0;
	for (let attempt = 0; ; attempt++) {
		const backoff = 1000 * 2 ** attempt;
		try {
			response = await fetch(url, {
				method,
				headers: {
					'Api-Key': apiKey,
					Authorization: `Bearer ${token}`,
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
					...headers,
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (method !== 'GET' || attempt >= 3 || totalWait + backoff > 60_000)
				throw new Error('Getty Images request failed.');
			totalWait += backoff;
			await delay(backoff);
			continue;
		}
		const retry = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retry ?? backoff;
		if (
			attempt < 3 &&
			totalWait + wait <= 60_000 &&
			(response.status === 429 || (response.status >= 500 && method === 'GET'))
		) {
			totalWait += wait;
			await response.body?.cancel().catch(() => undefined);
			await delay(wait);
			continue;
		}
		break;
	}

	const raw = await response.text().catch(() => {
		if (response.ok && method === 'GET' && !download)
			throw new Error('Unable to read the Getty Images response.');
		return undefined;
	});
	let data: unknown;
	if (raw?.trim()) {
		try {
			data = JSON.parse(raw);
		} catch {
			data = raw;
		}
	}
	if (download && (response.ok || response.status === 303)) {
		const metadata = record(data);
		const link =
			response.headers.get('Location') ?? metadata.uri ?? metadata.url;
		if (typeof link === 'string') {
			try {
				const fileUrl = new URL(link);
				if (fileUrl.protocol !== 'https:')
					throw new Error('Getty Images returned a non-HTTPS download link.');
				const file = await downloadPublicFile(fileUrl.href);
				return {
					status: response.status,
					data: toFileOutput(file.bytes, file.contentType, {
						filename: file.filename,
						maxBytes: Math.max(1, file.bytes.byteLength),
						text: false,
					}),
				};
			} catch (error) {
				const detail =
					error instanceof Error
						? scrub(error.message.replace(/https?:\/\/[^\s"']+/g, '[REDACTED]'))
						: 'File fetch failed.';
				return { status: response.status, data: { downloadError: detail } };
			}
		}
		if (response.status === 303)
			return {
				status: response.status,
				data: { downloadError: 'Getty Images did not return a download link.' },
			};
		return {
			status: response.status,
			data:
				data === undefined
					? undefined
					: cleanGettyImagesOutput(data, credentials),
		};
	}
	if (response.ok)
		return {
			status: response.status,
			data: cleanGettyImagesOutput(data, credentials),
		};
	const info = record(data);
	const text = [
		info.message,
		info.Message,
		info.detail,
		info.title,
		typeof data === 'string' ? data : undefined,
	].find((value): value is string => typeof value === 'string');
	const code = [info.errorCode, info.error_code, info.code].find(
		(value): value is string => typeof value === 'string',
	);
	const message = text && scrub(text).slice(0, 4096);
	const errorCode = code && scrub(code);
	throw new ApiError(
		{ method, url: 'Getty Images API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: origin,
			body: { message, errorCode },
		},
		`Getty Images HTTP ${response.status}${errorCode ? ` (${errorCode})` : ''}${message ? `: ${message}` : ''}`,
		{ retryAfter: retryAfterMs(response.headers.get('Retry-After')) },
	);
}
