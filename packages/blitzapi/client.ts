import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.blitz-api.ai';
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

/** Routes BlitzAPI documents as costing 0 records (schema.test.ts pins this to the catalog). */
export const FREE_ROUTES = [
	'/v2/account/key-info',
	'/changelog',
	'/v2/feedback',
	'/v2/privacy/opt-outs',
	'/v2/utils/current-date',
];

export async function sendBlitzApi(
	key: string,
	method: 'GET' | 'POST',
	route: string,
	query: URLSearchParams,
	body: Record<string, unknown> | undefined,
	input: Record<string, unknown>,
	retryable: boolean,
	write = false,
	/** Managed pricing: leave Corsair's record balance and reset date out of errors. */
	hideAccountUsage = false,
): Promise<{ status: number; data: unknown; landed?: true }> {
	if (route !== PUBLIC_ROUTE && !key)
		throw new AuthMissingError('blitzapi', 'api_key');
	const url = new URL(route, BASE_URL);
	url.search = query.toString();
	const headers: Record<string, string> = { Accept: 'application/json' };
	if (route !== PUBLIC_ROUTE) headers['x-api-key'] = key;
	if (body) headers['Content-Type'] = 'application/json';

	let retryWaitRemaining = 60_000;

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
			const free = FREE_ROUTES.includes(route);
			throw new Error(
				'BlitzAPI request failed before receiving a response.' +
					(free
						? ''
						: ' The provider may have counted the request against the record quota.'),
			);
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		const retry = [429, 500, 502, 503, 504].includes(response.status);
		if (retryable && retry && attempt < 3 && wait <= retryWaitRemaining) {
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
			data = undefined;
		}
		if (response.ok) {
			if (data === undefined) {
				// The feedback has landed: report it instead of an error that
				// invites a second send (Y90).
				if (write)
					return {
						status: response.status,
						data: key
							? text.slice(0, 2000).replaceAll(key, '[REDACTED]')
							: text.slice(0, 2000),
						landed: true,
					};
				throw new Error('BlitzAPI returned invalid JSON');
			}
			return { status: response.status, data: cleanResponse(data, key) };
		}
		const failure = asErrorRecord(data);
		const redact = redactProviderText(key, input, 'blitz-api.ai');
		const message =
			typeof failure.message === 'string' ? redact(failure.message) : undefined;
		const usage = asErrorRecord(failure.fair_usage);
		const safeUsage = Object.fromEntries(
			Object.entries(usage).flatMap<[string, unknown]>(([name, value]) => {
				if (name === 'records_used' && typeof value === 'number')
					return [[name, value]];
				if (
					!hideAccountUsage &&
					name === 'records_remaining' &&
					(typeof value === 'number' || value === 'unlimited')
				)
					return [[name, value]];
				if (
					(name === 'request_id' ||
						(!hideAccountUsage && name === 'next_reset_at')) &&
					typeof value === 'string'
				)
					return [[name, redact(value)]];
				if (!hideAccountUsage && name === 'rate_limit') {
					const rate = asErrorRecord(value);
					return [
						[
							name,
							Object.fromEntries(
								Object.entries(rate).filter(
									([field, count]) =>
										['requests_per_second', 'remaining_this_second'].includes(
											field,
										) && typeof count === 'number',
								),
							),
						],
					];
				}
				return [];
			}),
		);
		const errors = Array.isArray(failure.errors)
			? failure.errors.slice(0, 20).map((value: unknown) => {
					const error = asErrorRecord(value);
					const field =
						typeof error.field === 'string' &&
						/^[A-Za-z_][\w.]*(?:\[\d+\][\w.]*)*$/.test(error.field)
							? error.field
							: undefined;
					if (typeof error.message !== 'string') return { field };
					return {
						field,
						message: redact(error.message),
					};
				})
			: undefined;

		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: {
					message,
					...(errors ? { errors } : {}),
					...(typeof failure.blocked === 'boolean'
						? { blocked: failure.blocked }
						: {}),
					...(Object.keys(safeUsage).length ? { fair_usage: safeUsage } : {}),
				},
			},
			`BlitzAPI HTTP ${response.status}${message ? `: ${message}` : ''}${typeof safeUsage.next_reset_at === 'string' ? ` (resets at ${safeUsage.next_reset_at})` : ''}${failure.blocked === true ? ' (account locked)' : ''}${
				errors?.length
					? ` ${errors
							.slice(message ? 3 : 0)
							.map(({ field, message }) =>
								[field, message].filter(Boolean).join(': '),
							)
							.join('; ')}`.trimEnd()
					: ''
			}`,
			{ retryAfter },
		);
	}
}
