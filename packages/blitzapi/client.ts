import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.blitz-api.ai';
const MAX_RETRY_WAIT_MS = 60_000;
const PUBLIC_ROUTE = '/changelog';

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

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function cleanResponse(value: unknown, key: string): unknown {
	if (key && value === key) return undefined;
	if (Array.isArray(value))
		return value.map((item) => cleanResponse(item, key));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!/^(?:api_?key|authorization|access_?token|password|secret)$/i.test(
						name,
					),
			)
			.map(([name, item]) => [name, cleanResponse(item, key)]),
	);
}

export async function sendBlitzApi(
	key: string,
	method: 'GET' | 'POST',
	route: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	input: Record<string, unknown>,
	read: boolean,
): Promise<unknown> {
	if (route !== PUBLIC_ROUTE && !key)
		throw new AuthMissingError('blitzapi', 'api_key');
	const url = new URL(route, BASE_URL);
	url.search = query.toString();
	const headers: Record<string, string> = { Accept: 'application/json' };
	if (route !== PUBLIC_ROUTE) headers['x-api-key'] = key;
	if (body) headers['Content-Type'] = 'application/json';

	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				body: body ? JSON.stringify(body) : undefined,
				redirect: 'manual',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error('BlitzAPI request failed before receiving a response');
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		// A metered POST can consume records before a 5xx. Only retry it on rate rejection.
		const retry =
			response.status === 429 || (method === 'GET' && response.status >= 500);
		if (read && retry && attempt < 3 && wait <= MAX_RETRY_WAIT_MS) {
			await response.body?.cancel();
			await delay(wait);
			continue;
		}
		const data: unknown = await response.json().catch(() => undefined);
		if (response.ok) {
			if (data === undefined) throw new Error('BlitzAPI returned invalid JSON');
			return cleanResponse(data, key);
		}
		const failure = asErrorRecord(data);
		const redact = redactProviderText(key, input);
		const message =
			typeof failure.message === 'string' ? redact(failure.message) : undefined;
		const usage = asErrorRecord(failure.fair_usage);
		const safeUsage = Object.fromEntries(
			Object.entries(usage).filter(
				([name, value]) =>
					['records_remaining', 'records_consumed', 'records_used'].includes(
						name,
					) && typeof value === 'number',
			),
		);
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: {
					message,
					...(Object.keys(safeUsage).length ? { fair_usage: safeUsage } : {}),
				},
			},
			`BlitzAPI HTTP ${response.status}${message ? `: ${message}` : ''}`,
			{ retryAfter },
		);
	}
}
