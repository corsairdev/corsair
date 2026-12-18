import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/**
 * Corsair Social runs on Corsair's social-data provider (ScrapeCreators). The plugin is Corsair's own product: the
 * provider's name, host and account balance stay out of what callers see, results and errors alike.
 */
const BASE_URL = 'https://api.scrapecreators.com';

const PROVIDER_NAME = /scrape[\s-]?creators(?:\.com)?/gi;

/** Fields that describe Corsair's provider account rather than the data asked for. */
const ACCOUNT_FIELDS = new Set([
	'credits_remaining',
	'credits_charged',
	'credit_cost',
]);

/** Provider text with the provider's name, and anything that echoes the key, replaced. */
export function brandText(text: string, key: string): string {
	const keyless = key ? text.replaceAll(key, '[REDACTED]') : text;
	return keyless.replace(PROVIDER_NAME, 'Corsair Social');
}

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(date - Date.now(), 0) : undefined;
}

/** A top-level response without the account fields. */
export function withoutAccountFields(
	data: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(data).filter(([name]) => !ACCOUNT_FIELDS.has(name)),
	);
}

/**
 * Provider credits a call used, from its `credits_charged` (1 when it doesn't say). Hub bills by this, as
 * `usage.units`, so a lookup the provider charges more for (a contact scan) costs more.
 */
export function providerUnits(data: unknown): number {
	const charged =
		typeof data === 'object' && data !== null && !Array.isArray(data)
			? (data as Record<string, unknown>).credits_charged
			: undefined;
	return typeof charged === 'number' && Number.isFinite(charged) && charged >= 0
		? charged
		: 1;
}

/**
 * GETs a route. Every route here is a read, so a 429 or a 5xx is retried (up to three times, within a minute,
 * honouring Retry-After) before it is raised. Returns the body without the account fields, and the units used.
 */
export async function getCorsairSocial(
	key: string,
	route: string,
	params: Record<string, string | number | boolean | undefined>,
): Promise<{ body: Record<string, unknown>; units: number }> {
	if (!key) throw new AuthMissingError('corsairsocial', 'managed_pricing');
	const url = new URL(route, BASE_URL);
	for (const [name, value] of Object.entries(params)) {
		if (value !== undefined) url.searchParams.set(name, String(value));
	}
	let waitLeft = 60_000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: 'GET',
				headers: { Accept: 'application/json', 'x-api-key': key },
				redirect: 'manual',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error(
				'Corsair Social request failed before receiving a response.',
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
			if (typeof data !== 'object' || data === null)
				throw new Error('Corsair Social returned an invalid response.');
			// A list route can answer with a bare array; keep it under `items`.
			return {
				body: Array.isArray(data)
					? { items: data }
					: withoutAccountFields(data as Record<string, unknown>),
				units: providerUnits(data),
			};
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
		const message = raw ? brandText(raw, key).slice(0, 500) : undefined;
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		throw new ApiError(
			{ method: 'GET', url: route },
			{
				url: route,
				ok: false,
				status: response.status,
				statusText: '',
				body: message ? { message } : {},
			},
			`Corsair Social HTTP ${response.status}${message ? `: ${message}` : ''}`,
			// Milliseconds, as core's own request() reports it.
			retryAfter !== undefined ? { retryAfter } : undefined,
		);
	}
}
