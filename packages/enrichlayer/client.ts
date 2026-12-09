import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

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
	if (typeof body !== 'object' || body === null) return undefined;
	const record = body as Record<string, unknown>;
	const detail =
		record.message ??
		record.detail ??
		(typeof record.error === 'string' ? record.error : undefined);
	if (Array.isArray(detail)) {
		// FastAPI's validation errors wrap untrusted request values under input and ctx.
		return 'Request validation failed (see the operation input schema)';
	}
	if (typeof detail !== 'string') return undefined;
	const values = new Set<string>([key]);
	function add(value: unknown) {
		if (typeof value === 'string' || typeof value === 'number') {
			const str = String(value);
			if (str) {
				values.add(str);
				values.add(encodeURIComponent(str.toWellFormed()));
			}
		} else if (Array.isArray(value)) {
			value.forEach(add);
		} else if (typeof value === 'object' && value !== null) {
			for (const [name, inner] of Object.entries(value)) {
				add(name);
				add(inner);
			}
		}
	}
	Object.values(sent).forEach(add);
	let cleaned = detail.split(key).join('[REDACTED]');
	for (const value of [...values].sort((a, b) => b.length - a.length)) {
		if (value.length < 6) {
			const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			cleaned = cleaned.replace(
				new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'gu'),
				'[REDACTED]',
			);
		} else {
			cleaned = cleaned.split(value).join('[REDACTED]');
		}
	}
	return cleaned
		.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[REDACTED]')
		.replace(
			/(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)|\d{3})[-. ]?\d{3}[-. ]?\d{4}\b/g,
			'[REDACTED]',
		);
}

export async function getEnrichLayer(
	key: string,
	path: string,
	query: URLSearchParams,
	input: Record<string, unknown>,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('enrichlayer', 'api_key');
	const v3 = path.startsWith('/v3/');
	const base = v3 ? 'https://api.enrichlayer.com' : 'https://enrichlayer.com';
	const url = new URL(path, base);
	url.search = query.toString();
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: 'GET',
			headers: { Accept: 'application/json', Authorization: `Bearer ${key}` },
			redirect: 'manual',
			signal: AbortSignal.timeout(v3 ? 300_000 : 90_000),
		});
		if (response.ok) {
			try {
				return await response.json();
			} catch {
				throw new Error('Enrich Layer returned invalid JSON');
			}
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (response.status === 429 && attempt < 3 && wait <= MAX_RETRY_WAIT_MS) {
			await response.body?.cancel();
			await delay(wait);
			continue;
		}
		const body: unknown = await response.json().catch(() => undefined);
		const detail = safeDetail(body, key, input);
		throw new ApiError(
			{ method: 'GET', url: path },
			{
				url: base + path,
				ok: false,
				status: response.status,
				statusText: '',
				body: detail ? { detail } : undefined,
			},
			`Enrich Layer HTTP ${response.status}${detail ? `: ${detail}` : ''}`,
			{ retryAfter },
		);
	}
}
