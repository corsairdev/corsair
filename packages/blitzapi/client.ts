import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.blitz-api.ai';
const MAX_RETRY_WAIT_MS = 60_000;
const PUBLIC_ROUTE = '/changelog';
const INDUSTRY_FIELD = /^(?:company\.)?industry\.(?:include|exclude)\[\d+\]$/;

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
		const retry = [429, 500, 502, 503, 504].includes(response.status);
		if (read && retry && attempt < 3 && wait <= MAX_RETRY_WAIT_MS) {
			await response.body?.cancel().catch(() => undefined);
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
		const company = asErrorRecord(input.company);
		const redactTaxonomyHint = redactProviderText(key, {
			...input,
			company: { ...company, industry: undefined },
		});
		const redactReason = (reason: string, industry: boolean) => {
			const hintStart = industry ? reason.indexOf('Did you mean "') : -1;
			return hintStart < 0
				? redact(reason)
				: redact(reason.slice(0, hintStart)) +
						redactTaxonomyHint(reason.slice(hintStart));
		};
		const message =
			typeof failure.message === 'string'
				? redactReason(
						failure.message,
						/^Invalid request body\. (?:company\.)?industry\.(?:include|exclude)\[\d+\]: /.test(
							failure.message,
						),
					)
				: undefined;
		const usage = asErrorRecord(failure.fair_usage);
		const safeUsage = Object.fromEntries(
			Object.entries(usage).flatMap<[string, unknown]>(([name, value]) => {
				if (name === 'records_used' && typeof value === 'number')
					return [[name, value]];
				if (
					name === 'records_remaining' &&
					(typeof value === 'number' || value === 'unlimited')
				)
					return [[name, value]];
				if (
					(name === 'next_reset_at' || name === 'request_id') &&
					typeof value === 'string'
				)
					return [[name, redact(value)]];
				if (name === 'rate_limit') {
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
						typeof error.field === 'string' ? error.field : undefined;
					if (typeof error.message !== 'string') return { field };
					return {
						field,
						message: redactReason(
							error.message,
							INDUSTRY_FIELD.test(field ?? ''),
						),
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
			`BlitzAPI HTTP ${response.status}${message ? `: ${message}` : ''}`,
			{ retryAfter },
		);
	}
}
