import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.sumble.com';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

function retryAfterMs(header: string | null) {
	if (!header) return undefined;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const timestamp = Date.parse(header);
	return Number.isFinite(timestamp)
		? Math.max(0, timestamp - Date.now())
		: undefined;
}

function safeConversationDownload(value: unknown): string | null {
	const url = typeof value === 'string' ? URL.parse(value) : null;
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		!(url.hostname === 'sumble.com' || url.hostname.endsWith('.sumble.com'))
	)
		return null;
	for (const name of [...url.searchParams.keys()]) {
		if (/^(?:access_key|token|signature|x-amz-.*)$/i.test(name)) return null;
	}
	return url.href;
}

function sanitizeResponse(value: unknown, conversation = false): unknown {
	if (Array.isArray(value))
		return value.map((item) => sanitizeResponse(item, conversation));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap<[string, unknown]>(([key, item]) => {
			if (key === 'files' && conversation && Array.isArray(item)) {
				return [
					[
						key,
						item.map((file: unknown) => {
							const { file_id, filename, download_url } = asErrorRecord(file);
							return {
								file_id,
								filename,
								download_url: safeConversationDownload(download_url),
							};
						}),
					],
				];
			}
			if (['file', 'files', 'download_url'].includes(key)) return [];
			return [[key, sanitizeResponse(item, conversation)]];
		}),
	);
}

function errorDetails(
	data: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const provider = asErrorRecord(data);
	const scrub = redactProviderText(key, input, 'sumble.com');
	const redact = (value: unknown) =>
		typeof value === 'string' ? scrub(value) : undefined;
	const nested = asErrorRecord(provider.detail);
	const detail = Array.isArray(provider.detail)
		? provider.detail.map((value: unknown) => {
				const error = asErrorRecord(value);
				return {
					loc: Array.isArray(error.loc)
						? error.loc.flatMap<string | number>((part: unknown) =>
								typeof part === 'string'
									? [part]
									: typeof part === 'number'
										? [part]
										: [],
							)
						: undefined,
					type: redact(error.type),
					msg: redact(error.msg),
				};
			})
		: (redact(provider.detail ?? provider.message) ?? redact(nested.message));
	const type = redact(provider.type ?? nested.type);
	const reason =
		typeof detail === 'string'
			? detail
			: detail
					?.map((error) =>
						[error.loc?.join('.'), error.msg].filter(Boolean).join(': '),
					)
					.join('; ');
	return {
		body: { detail, type },
		reason: [reason, type && !reason?.includes(type) ? `(${type})` : undefined]
			.filter(Boolean)
			.join(' '),
	};
}

export async function sendSumble(
	key: string,
	method: 'GET' | 'POST',
	route: string,
	path: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	input: Record<string, unknown>,
	retryTimedOut: boolean,
): Promise<{ data: unknown; status: number; landed?: true }> {
	if (!key) throw new AuthMissingError('sumble', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Sumble API key contains invalid characters');

	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	if (body) headers.set('Content-Type', 'application/json');
	let retryWaitRemaining = 60_000;
	for (let attempt = 0; ; attempt++) {
		const signal = AbortSignal.timeout(65_000);
		const response = await fetch(url, {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			signal,
		});
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			(response.status === 429 || (response.status === 504 && retryTimedOut)) &&
			attempt < 2 &&
			wait <= retryWaitRemaining
		) {
			await response.body?.cancel().catch(() => undefined);
			retryWaitRemaining -= wait;
			await delay(wait);
			continue;
		}
		const text = await response.text().catch(() => '');
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			// A write Sumble accepted has landed: report it instead of an error
			// that invites a second send. Links are masked like a parsed
			// answer's download links (Y90/Y110).
			if (response.ok && method !== 'GET' && !signal.aborted)
				return {
					status: response.status,
					data: text.slice(0, 2000).replace(/\bhttps?:\/\/\S+/gi, '[REDACTED]'),
					landed: true,
				};
			if (response.ok)
				throw new Error(
					signal.aborted
						? 'Sumble response timed out'
						: 'Sumble returned invalid JSON',
				);
		}
		if (response.ok) {
			const cleaned = sanitizeResponse(
				data,
				route === '/v9/conversations/{conversation_id}',
			);
			return {
				status: response.status,
				data:
					response.status === 202 && retryAfter !== undefined
						? {
								...asErrorRecord(cleaned),
								retryAfterSeconds: retryAfter / 1000,
							}
						: cleaned,
			};
		}
		const details = errorDetails(data, key, input);
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: details.body,
			},
			`Sumble HTTP ${response.status}${details.reason ? `: ${details.reason}` : ''}`,
			{ retryAfter },
		);
	}
}
