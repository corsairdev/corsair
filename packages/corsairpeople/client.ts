import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/**
 * Corsair People runs on Corsair's people-data provider (BlitzAPI). The plugin is Corsair's own product: the
 * provider's name, host, account usage and request ids stay out of what callers see, results and errors alike.
 */
const BASE_URL = 'https://api.blitz-api.ai';

const PROVIDER_NAME = /blitz[\s-]?api(?:\.ai)?|blitz/gi;

/** Provider text with the provider's name, and anything that echoes the key, replaced. */
export function brandText(text: string, key: string): string {
	const keyless = key ? text.replaceAll(key, '[REDACTED]') : text;
	return keyless.replace(PROVIDER_NAME, 'Corsair People');
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

function asRecord(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

/** Records the call used, from the provider's `fair_usage.records_used`; what Hub meters the call by. */
export function recordsUsed(data: unknown): number {
	const used = asRecord(asRecord(data).fair_usage).records_used;
	return typeof used === 'number' && Number.isFinite(used) && used >= 0
		? used
		: 0;
}

/**
 * POSTs a lookup. Every route here is a read that charges only for records it returns, so a 429 or a 5xx is
 * retried (up to three times, within a minute, honouring Retry-After) before it is raised.
 */
export async function postCorsairPeople(
	key: string,
	route: string,
	body: Record<string, unknown>,
): Promise<Record<string, unknown>> {
	if (!key) throw new AuthMissingError('corsairpeople', 'managed_pricing');
	let waitLeft = 60_000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(new URL(route, BASE_URL), {
				method: 'POST',
				headers: {
					Accept: 'application/json',
					'Content-Type': 'application/json',
					'x-api-key': key,
				},
				body: JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error(
				'Corsair People request failed before receiving a response.',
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
		const text = await response.text().catch(() => '');
		let data: unknown;
		try {
			data = JSON.parse(text);
		} catch {
			data = undefined;
		}
		if (response.ok) {
			if (data === undefined || typeof data !== 'object' || data === null)
				throw new Error('Corsair People returned an invalid response.');
			return data as Record<string, unknown>;
		}
		const failure = asRecord(data);
		const message =
			typeof failure.message === 'string'
				? brandText(failure.message, key).slice(0, 500)
				: undefined;
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		throw new ApiError(
			{ method: 'POST', url: route },
			{
				url: route,
				ok: false,
				status: response.status,
				statusText: '',
				body: message ? { message } : {},
			},
			`Corsair People HTTP ${response.status}${message ? `: ${message}` : ''}`,
			// Milliseconds, as core's own request() reports it.
			retryAfter !== undefined ? { retryAfter } : undefined,
		);
	}
}
