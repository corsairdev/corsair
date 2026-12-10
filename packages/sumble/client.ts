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

function sanitizeResponse(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(sanitizeResponse);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !['file', 'files', 'download_url'].includes(key))
			.map(([key, item]) => [key, sanitizeResponse(item)]),
	);
}

function errorDetails(
	data: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const provider = asErrorRecord(data);
	const scrub = redactProviderText(key, input);
	const redact = (value: unknown) =>
		typeof value === 'string' ? scrub(value) : undefined;
	const detail = Array.isArray(provider.detail)
		? provider.detail.map((value: unknown) => {
				const error = asErrorRecord(value);
				return {
					loc: Array.isArray(error.loc)
						? error.loc.flatMap<string | number>((part: unknown) =>
								typeof part === 'string'
									? [scrub(part)]
									: typeof part === 'number'
										? [part]
										: [],
							)
						: undefined,
					type: redact(error.type),
					msg: redact(error.msg),
				};
			})
		: redact(provider.detail);
	const type = redact(provider.type);
	const reason =
		typeof detail === 'string'
			? detail
			: detail
					?.map((error) =>
						[error.loc?.join('.'), error.msg].filter(Boolean).join(': '),
					)
					.join('; ');
	return { body: { detail, type }, reason };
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
): Promise<{ data: unknown; status: number }> {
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
			wait <= 60_000
		) {
			await response.body?.cancel().catch(() => undefined);
			await delay(wait);
			continue;
		}
		let data: unknown;
		try {
			data = await response.json();
		} catch {
			if (response.ok)
				throw new Error(
					signal.aborted
						? 'Sumble response timed out'
						: 'Sumble returned invalid JSON',
				);
		}
		if (response.ok) {
			const cleaned = sanitizeResponse(data);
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
