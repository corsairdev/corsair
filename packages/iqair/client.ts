import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const IQAIR_API_BASE = 'https://api.airvisual.com';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

const vendorEnvelope = z.object({
	status: z.string(),
	data: z.unknown().optional(),
});
const failureDetail = z
	.object({
		message: z.string().optional(),
	})
	.passthrough();

const knownStatus: Record<string, number> = {
	api_key_expired: 401,
	incorrect_api_key: 401,
	feature_not_available: 403,
	ip_location_failed: 404,
	no_nearest_station: 404,
	call_limit_reached: 429,
	too_many_requests: 429,
};

const EMAIL = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,}/g;
const PHONE =
	/\+\d[\d ().-]{5,18}\d|(?<![\w])\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w])/g;

export function cleanIqairError(
	text: string,
	key: string,
	echoes: readonly string[],
): string {
	const bounded = text.slice(0, 4_096);
	const withoutCredential = key ? bounded.split(key) : [bounded];
	return withoutCredential
		.map((part) => {
			let result = part
				.replace(EMAIL, '[REDACTED]')
				.replace(PHONE, '[REDACTED]');
			for (const value of echoes) {
				if (value.length < 3 || !/[\p{L}\p{N}]/u.test(value)) continue;
				for (const encoded of new Set([
					value,
					encodeURIComponent(value.toWellFormed()),
				])) {
					result = result.replaceAll(encoded, '[REDACTED]');
				}
			}
			return result;
		})
		.join('[REDACTED]')
		.slice(0, 480);
}

function readRetryAfter(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1_000;
	const timestamp = Date.parse(value);
	return Number.isFinite(timestamp)
		? Math.max(0, timestamp - Date.now())
		: undefined;
}

export async function makeIqairRequest(
	key: string,
	path: string,
	query: Record<string, string | number>,
	ip?: string,
): Promise<unknown> {
	if (!key) throw new AuthMissingError('iqair', 'api_key');
	const address = new URL(path, IQAIR_API_BASE);
	for (const [name, value] of Object.entries(query))
		address.searchParams.set(name, String(value));
	address.searchParams.set('key', key);

	for (let attempt = 0, waited = 0; ; attempt++) {
		let response: Response;
		let raw: string;
		const signal = AbortSignal.timeout(20_000);
		try {
			response = await fetch(address.href, {
				method: 'GET',
				headers: {
					Accept: 'application/json',
					...(ip ? { 'x-forwarded-for': ip } : {}),
				},
				redirect: 'error',
				signal,
			});
			raw = await response.text();
		} catch {
			throw new Error(
				signal.aborted
					? 'AirVisual request timed out'
					: 'Could not reach AirVisual',
			);
		}
		let payload: unknown;
		try {
			payload = JSON.parse(raw);
		} catch {
			payload = undefined;
		}
		const envelope = vendorEnvelope.safeParse(payload).data;
		if (response.ok && !envelope)
			throw new Error('AirVisual answered without a valid JSON data envelope');
		if (response.ok && envelope?.status === 'success') {
			if (envelope.data === undefined || envelope.data === null) {
				throw new Error('AirVisual answered without data');
			}
			return payload;
		}

		const detail = failureDetail.safeParse(envelope?.data).data?.message;
		const statusName = envelope?.status;
		const code = [detail, statusName].find(
			(value) => value && Object.hasOwn(knownStatus, value),
		);
		const status = response.ok
			? (knownStatus[code ?? ''] ?? 502)
			: response.status;
		const echoes = Object.entries(query)
			.filter(([name]) => name !== 'sort')
			.map(([, value]) => String(value));
		if (ip) echoes.push(ip, ip.toLowerCase(), ip.toUpperCase());
		const reason = cleanIqairError(
			detail ?? statusName ?? response.statusText,
			key,
			echoes,
		);
		const retryAfter = readRetryAfter(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1_000;
		if (
			status === 429 &&
			code === 'too_many_requests' &&
			attempt < 3 &&
			waited + wait <= 60_000
		) {
			waited += wait;
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		throw new ApiError(
			{ method: 'GET', url: path },
			{
				url: IQAIR_API_BASE + path,
				status,
				statusText: '',
				ok: false,
				body: code && code !== key ? { code } : undefined,
			},
			`AirVisual ${status}: ${reason || 'request failed'}`,
			{ retryAfter },
		);
	}
}

export function protectIqairOutput(
	value: unknown,
	key: string,
	depth = 0,
): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		return key && (value === key || key.length >= 12)
			? value.replaceAll(key, '[REDACTED]')
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => protectIqairOutput(item, key, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					name !== key &&
					!/^(?:api[_-]?key|authorization|token|secret)$/i.test(name),
			)
			.map(([name, item]) => [name, protectIqairOutput(item, key, depth + 1)]),
	);
}
