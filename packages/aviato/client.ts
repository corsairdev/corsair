import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://data.api.aviato.co';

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

export async function sendAviato(
	key: string,
	method: 'GET' | 'POST',
	route: string,
	path: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	input: Record<string, unknown>,
	retryAdmission: boolean,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('aviato', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Aviato API key contains invalid characters');
	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	if (body) headers.set('Content-Type', 'application/json');

	for (let attempt = 0; ; attempt++) {
		const signal = AbortSignal.timeout(60_000);
		const response = await fetch(url, {
			method,
			headers,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			signal,
		});
		const header = response.headers.get('Retry-After');
		const timestamp = header ? Date.parse(header) : NaN;
		const retryAfter =
			header && /^\d+$/.test(header)
				? Number(header) * 1000
				: Number.isFinite(timestamp)
					? Math.max(0, timestamp - Date.now())
					: undefined;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			(response.status === 429 ||
				(response.status === 503 && retryAdmission)) &&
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
			if (response.ok) {
				throw new Error(
					signal.aborted
						? 'Aviato response timed out'
						: 'Aviato returned invalid JSON',
				);
			}
		}
		if (response.ok) return data;
		const vendor = asErrorRecord(data);
		const redact = redactProviderText(key, input);
		const detail =
			typeof vendor.message === 'string' ? redact(vendor.message) : undefined;
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: detail ? { message: detail } : undefined,
			},
			`Aviato HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
			{ retryAfter },
		);
	}
}
