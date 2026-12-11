import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { errorRedactor, maskAimtellOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
const base = 'https://api.aimtell.com';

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

export async function requestAimtell(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	sent: Record<string, unknown>,
	replayable: boolean,
) {
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid Aimtell API key.');
	const url = new URL(base + path);
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					'X-Authorization-Api-Key': key,
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (!replayable || attempt >= 3)
				throw new Error('Aimtell connection failed.');
			const wait = 1000 * 2 ** attempt;
			if (waited + wait > 60_000) throw new Error('Aimtell connection failed.');
			await delay(wait);
			waited += wait;
			continue;
		}

		const raw = await response.text().catch(() => undefined);
		const data = raw === undefined ? undefined : decode(raw);
		const info = record(data);
		const rejected = info.result === 'error';
		if (response.ok && !rejected) {
			if (raw === undefined && method === 'GET')
				throw new Error('Could not read the Aimtell response.');
			return {
				status: response.status,
				value: maskAimtellOutput(data, [key]),
			};
		}

		const retryAfter =
			response.status === 429
				? seconds(response.headers.get('Retry-After'))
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

		const scrub = errorRedactor([key], sent);
		const code =
			typeof info.error_code === 'number'
				? String(info.error_code)
				: typeof info.error_code === 'string'
					? scrub(info.error_code.slice(0, 256))
					: undefined;
		const status = response.ok && rejected ? 400 : response.status;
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
			{ method, url: 'Aimtell API' },
			{
				status,
				statusText: '',
				ok: false,
				url: base,
				body: { code, message, data: { errors } },
			},
			`Aimtell HTTP ${status}${reason ? `: ${reason}` : ''}`,
			{
				retryAfter: retryAfter === undefined ? undefined : retryAfter * 1000,
			},
		);
	}
}
