import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const MAX_RETRY_WAIT_MS = 60_000;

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

function safeDetail(
	body: unknown,
	key: string,
	sent: Record<string, unknown>,
): string | undefined {
	const detail = asErrorRecord(body).message;
	return typeof detail === 'string'
		? redactProviderText(key, sent)(detail)
		: undefined;
}

function rpcCode(body: unknown): number | undefined {
	if (
		typeof body !== 'object' ||
		body === null ||
		!('code' in body) ||
		!('message' in body) ||
		typeof body.message !== 'string'
	)
		return undefined;
	return typeof body.code === 'number' && body.code > 0 ? body.code : undefined;
}

const rpcStatuses: Partial<Record<number, number>> = {
	3: 400,
	5: 404,
	7: 403,
	8: 429,
	14: 503,
	16: 401,
};

function stripCredentials(value: unknown, apiKey: string): unknown {
	if (value === apiKey) return undefined;
	if (Array.isArray(value))
		return value.map((item) => stripCredentials(item, apiKey));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!/^(?:api_?(?:id|key|token)|authorization|access_?token|password|secret)$/i.test(
						name,
					),
			)
			.map(([name, item]) => [name, stripCredentials(item, apiKey)]),
	);
}

export async function getDatagma(
	key: string,
	path: string,
	query: URLSearchParams,
	input: Record<string, unknown>,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('datagma', 'api_key');
	const base = 'https://gateway.datagma.net';
	const url = new URL(path, base);
	url.searchParams.set('apiId', key);
	for (const [name, value] of query) url.searchParams.append(name, value);
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: 'GET',
				headers: { Accept: 'application/json' },
				redirect: 'manual',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			// The transport URL contains both the API key and lookup parameters.
			throw new Error('Datagma request failed before receiving a response');
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const data: unknown = await response.json().catch(() => undefined);
		const code = rpcCode(data);
		if (response.ok && code === undefined) {
			if (data === undefined) throw new Error('Datagma returned invalid JSON');
			return stripCredentials(data, key);
		}
		const status = response.ok
			? (rpcStatuses[code ?? 0] ?? 400)
			: response.status;
		const detail = asErrorRecord(data).message;
		const quotaExhausted =
			typeof detail === 'string' &&
			/\b(?:daily|monthly|credit balance|insufficient credits)\b/i.test(detail);
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			status === 429 &&
			!quotaExhausted &&
			attempt < 3 &&
			wait <= MAX_RETRY_WAIT_MS
		) {
			await delay(wait);
			continue;
		}
		const message = safeDetail(data, key, input);
		throw new ApiError(
			{ method: 'GET', url: path },
			{
				url: base + path,
				ok: false,
				status,
				statusText: '',
				body: {
					...(code !== undefined ? { code } : {}),
					...(message ? { message } : {}),
				},
			},
			`Datagma HTTP ${status}${message ? `: ${message}` : ''}`,
			{ retryAfter },
		);
	}
}
