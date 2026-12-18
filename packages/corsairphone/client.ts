import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/**
 * Corsair Phone looks a number up in two places: Corsair's people-data provider first (BlitzAPI, cheap, most
 * hits), then a deeper phone provider (MillionPhones) when the first has none. The plugin is Corsair's own
 * product: neither provider's name, host or account usage reaches callers.
 */
export const PRIMARY = {
	base: 'https://api.blitz-api.ai',
	route: '/v2/enrichment/phone',
} as const;
export const FALLBACK = {
	base: 'https://millionphones.com',
	route: '/v1/phone',
} as const;

const PROVIDER_NAMES =
	/blitz[\s-]?api(?:\.ai)?|blitz|million[\s-]?phones(?:\.com)?/gi;

/**
 * The key Hub mints for corsairphone holds both providers' keys, as JSON: `{"primary":"…","fallback":"…"}`
 * (Hub's provider credential for corsairphone is saved that way). Without a fallback key, lookups stop at the
 * first provider.
 */
export function parsePhoneKeys(key: string): {
	primary: string;
	fallback: string | null;
} {
	if (!key) throw new AuthMissingError('corsairphone', 'managed_pricing');
	let parsed: unknown;
	try {
		parsed = JSON.parse(key);
	} catch {
		throw new Error(
			"corsairphone: Corsair's phone credential is not set up correctly.",
		);
	}
	const record =
		typeof parsed === 'object' && parsed !== null
			? (parsed as Record<string, unknown>)
			: {};
	if (typeof record.primary !== 'string' || !record.primary) {
		throw new Error(
			"corsairphone: Corsair's phone credential is not set up correctly.",
		);
	}
	return {
		primary: record.primary,
		fallback:
			typeof record.fallback === 'string' && record.fallback
				? record.fallback
				: null,
	};
}

/** Provider text with the providers' names, and anything that echoes a key, replaced. */
export function brandText(text: string, keys: string[]): string {
	let out = text;
	for (const key of keys) if (key) out = out.replaceAll(key, '[REDACTED]');
	return out.replace(PROVIDER_NAMES, 'Corsair Phone');
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

/**
 * Sends one lookup. Both are reads that charge only for a number found, so a 429 or a 5xx is retried (up to
 * three times, within a minute, honouring Retry-After) before it is raised. A 404 is "no number", not an error.
 */
export async function lookup(
	url: URL,
	init: { method: 'GET' | 'POST'; key: string; body?: Record<string, unknown> },
	keys: string[],
): Promise<Record<string, unknown> | null> {
	let waitLeft = 60_000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: init.method,
				headers: {
					Accept: 'application/json',
					'x-api-key': init.key,
					...(init.body ? { 'Content-Type': 'application/json' } : {}),
				},
				body: init.body ? JSON.stringify(init.body) : undefined,
				redirect: 'manual',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error(
				'Corsair Phone request failed before receiving a response.',
			);
		}
		const wait =
			retryAfterMs(response.headers.get('Retry-After')) ?? 1000 * 2 ** attempt;
		if (
			[429, 500, 502, 503, 504].includes(response.status) &&
			attempt < 3 &&
			wait <= waitLeft
		) {
			await response.body?.cancel().catch(() => undefined);
			waitLeft -= wait;
			await delay(wait);
			continue;
		}
		if (response.status === 404) {
			await response.body?.cancel().catch(() => undefined);
			return null;
		}
		const text = await response.text().catch(() => '');
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			data = undefined;
		}
		if (response.ok) {
			if (typeof data !== 'object' || data === null || Array.isArray(data))
				throw new Error('Corsair Phone returned an invalid response.');
			return data as Record<string, unknown>;
		}
		const failure =
			typeof data === 'object' && data !== null
				? (data as Record<string, unknown>)
				: {};
		const raw =
			typeof failure.message === 'string'
				? failure.message
				: typeof failure.error === 'string'
					? failure.error
					: undefined;
		const message = raw ? brandText(raw, keys).slice(0, 500) : undefined;
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		throw new ApiError(
			{ method: init.method, url: 'phones.find' },
			{
				url: 'phones.find',
				ok: false,
				status: response.status,
				statusText: '',
				body: message ? { message } : {},
			},
			`Corsair Phone HTTP ${response.status}${message ? `: ${message}` : ''}`,
			// Milliseconds, as core's own request() reports it.
			retryAfter !== undefined ? { retryAfter } : undefined,
		);
	}
}
