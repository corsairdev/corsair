import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { downloadAmplifyAsset, maskAmplifyMediaLinks } from './assets';
import { errorRedactor, maskOrdinalOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
const base = 'https://app.tryordinal.com/api/v1';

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

function retrySeconds(headers: Headers, message: unknown) {
	const header = headers.get('Retry-After');
	const seconds =
		header && /^\d+$/.test(header)
			? Number(header)
			: typeof message === 'string'
				? Number(/quota resets in (\d+) seconds?/i.exec(message)?.[1])
				: Number.NaN;
	return Number.isSafeInteger(seconds) ? seconds : undefined;
}

export async function requestOrdinal(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	sent: Record<string, unknown>,
	replayable: boolean,
	assetId?: string,
) {
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid Ordinal API key.');
	const url = new URL(base + path);
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					Authorization: `Bearer ${key}`,
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (!replayable || attempt >= 3)
				throw new Error('Ordinal connection failed.');
			const wait = 1000 * 2 ** attempt;
			if (waited + wait > 60_000) throw new Error('Ordinal connection failed.');
			await delay(wait);
			waited += wait;
			continue;
		}

		const raw = await response.text().catch(() => undefined);
		const data = raw === undefined ? undefined : decode(raw);
		if (response.ok) {
			if (raw === undefined && replayable)
				throw new Error('Could not read the Ordinal response.');
			const isAmplifyLink = /^\/amplify-links\/[^/]+$/.test(path);
			return {
				status: response.status,
				value: assetId
					? await downloadAmplifyAsset(data, assetId)
					: maskOrdinalOutput(
							isAmplifyLink ? maskAmplifyMediaLinks(data) : data,
							[key],
						),
			};
		}

		const info = record(data);
		const retryAfter =
			response.status === 429
				? retrySeconds(response.headers, info.message)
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
			typeof info.code === 'string'
				? scrub(info.code).slice(0, 256)
				: undefined;
		const message =
			typeof info.message === 'string'
				? scrub(info.message).slice(0, 4096)
				: undefined;
		const errors = Object.fromEntries(
			Object.entries(record(record(info.data).errors))
				.slice(0, 20)
				.map(([field, reasons]) => [
					scrub(field).slice(0, 100),
					(Array.isArray(reasons) ? reasons : [reasons])
						.slice(0, 10)
						.filter((detail): detail is string => typeof detail === 'string')
						.map((detail) => scrub(detail).slice(0, 1024)),
				]),
		);
		const issues = Object.entries(errors).flatMap(([field, reasons]) =>
			reasons.map((reason) => `${field}: ${reason}`),
		);
		const reason = [message, code && `(${code})`, ...issues]
			.filter(Boolean)
			.join(' ');
		throw new ApiError(
			{ method, url: 'Ordinal API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: { code, message, data: { errors } },
			},
			`Ordinal HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
			retryAfter === undefined ? undefined : { retryAfter: retryAfter * 1000 },
		);
	}
}
