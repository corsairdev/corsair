import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { errorRedactor, maskFairingOutput } from './privacy';

export type Method = 'GET' | 'POST';
const base = 'https://app.fairing.co/api';

function record(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function decode(text: string): unknown {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function seconds(value: string | null) {
	if (!value || !/^\d+$/.test(value)) return;
	const result = Number(value);
	return Number.isSafeInteger(result) ? result : undefined;
}

export async function requestFairing(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	sent: Record<string, unknown>,
) {
	if (!/^(?:Bearer )?[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid Fairing API key.');
	const token = key.startsWith('Bearer ') ? key.slice(7) : key;
	const url = new URL(base + path);
	url.search = query.toString();
	const replayable = method === 'GET';
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					Authorization: key,
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (!replayable || attempt >= 3)
				throw new Error('Fairing connection failed.');
			const wait = 1000 * 2 ** attempt;
			if (waited + wait > 60_000) throw new Error('Fairing connection failed.');
			await delay(wait);
			waited += wait;
			continue;
		}

		const raw = await response.text().catch(() => undefined);
		const data = raw === undefined ? undefined : decode(raw);
		if (response.ok) {
			if (raw === undefined)
				throw new Error('Could not read the Fairing response.');
			return {
				status: response.status,
				value: maskFairingOutput(data, [key, token]),
			};
		}

		const info = record(data);
		const retryAfter =
			response.status === 429
				? (seconds(response.headers.get('Retry-After')) ??
					seconds(response.headers.get('x-ratelimit-reset')))
				: undefined;
		const wait =
			retryAfter === undefined
				? response.status >= 500 && replayable
					? 1000 * 2 ** attempt
					: undefined
				: retryAfter * 1000;
		if (wait !== undefined && attempt < 3 && waited + wait <= 60_000) {
			await delay(wait);
			waited += wait;
			continue;
		}

		const scrub = errorRedactor([key, token], sent);
		const code =
			typeof info.error === 'string'
				? scrub(info.error.slice(0, 256))
				: undefined;
		const message =
			typeof info.message === 'string'
				? scrub(info.message.slice(0, 4096))
				: undefined;
		const errors = Object.fromEntries(
			Object.entries(record(info.errors))
				.slice(0, 20)
				.map(([field, reasons]) => [
					/^[a-zA-Z_][\w.[\]-]{0,100}$/.test(field)
						? field
						: scrub(field).slice(0, 100),
					(Array.isArray(reasons) ? reasons : [reasons])
						.slice(0, 10)
						.filter((detail): detail is string => typeof detail === 'string')
						.map((detail) => scrub(detail.slice(0, 1024))),
				]),
		);
		const issues = Object.entries(errors).flatMap(([field, reasons]) =>
			reasons.map((reason) => `${field}: ${reason}`),
		);
		const reason = [message, code && `(${code})`, ...issues]
			.filter(Boolean)
			.join(' ');
		throw new ApiError(
			{ method, url: 'Fairing API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: { code, message, data: { errors } },
			},
			`Fairing HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
			{
				retryAfter: retryAfter === undefined ? undefined : retryAfter * 1000,
				rateLimitReset: seconds(response.headers.get('x-ratelimit-reset')),
				rateLimitRemaining: seconds(
					response.headers.get('x-ratelimit-remaining'),
				),
				rateLimitLimit: seconds(response.headers.get('x-ratelimit-limit')),
			},
		);
	}
}
