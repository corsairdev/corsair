import { setTimeout as delay } from 'node:timers/promises';
import { ApiError, toFileOutput } from 'corsair/http';
import { errorRedactor, maskAdtractionOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT';
const origin = 'https://api.adtraction.net';
const downloadLimit = 25 * 1024 * 1024;

function readJson(text: string): unknown {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function numeric(value: string | null) {
	if (!value || !/^-?\d+(?:\.\d+)?$/.test(value)) return;
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : undefined;
}

function quotaReset(headers: Headers) {
	const raw = numeric(headers.get('X-RateLimit-Reset'));
	// The reference describes epoch seconds but publishes a millisecond example.
	return raw === undefined
		? undefined
		: raw >= 1_000_000_000_000
			? raw
			: raw * 1000;
}

async function readFile(
	response: Response,
	spec: { filename: string; contentType: string },
) {
	const stream = response.body?.getReader();
	const chunks: Uint8Array[] = [];
	let length = 0;
	if (stream) {
		try {
			for (;;) {
				const chunk = await stream.read();
				if (chunk.done) break;
				length += chunk.value.byteLength;
				if (length > downloadLimit) {
					await stream.cancel().catch(() => undefined);
					throw new Error('Adtraction download exceeds 25 MiB.');
				}
				chunks.push(chunk.value);
			}
		} finally {
			stream.releaseLock();
		}
	}
	const received = response.headers
		.get('content-type')
		?.split(';')[0]
		?.trim()
		.toLowerCase();
	if (
		received &&
		received !== spec.contentType &&
		received !== 'application/octet-stream' &&
		!(spec.contentType === 'text/csv' && received === 'application/csv')
	) {
		throw new Error('Adtraction returned an unexpected download media type.');
	}
	return toFileOutput(Buffer.concat(chunks, length), spec.contentType, {
		filename: spec.filename,
		maxBytes: downloadLimit,
	});
}

export async function requestAdtraction(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	sent: Record<string, unknown>,
	replayable: boolean,
	metadata?: readonly string[],
	file?: { filename: string; contentType: string },
	preserveGroupKeys = false,
) {
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid Adtraction API token.');
	const url = new URL(origin + path);
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					'X-Token': key,
					Accept: file?.contentType ?? 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (!replayable || attempt >= 3 || waited + wait > 60_000)
				throw new Error('Adtraction connection failed.');
			await delay(wait);
			waited += wait;
			continue;
		}

		if (response.ok && file && response.status !== 204)
			return { status: response.status, value: await readFile(response, file) };
		const raw = await response.text().catch(() => undefined);
		const data = raw === undefined ? undefined : readJson(raw);
		if (response.ok) {
			if (raw === undefined)
				throw new Error('Could not read the Adtraction response.');
			const cleaned =
				preserveGroupKeys &&
				data &&
				typeof data === 'object' &&
				!Array.isArray(data)
					? Object.fromEntries(
							Object.entries(data).map(([name, group]) => [
								String(maskAdtractionOutput(name, [key])),
								maskAdtractionOutput(group, [key]),
							]),
						)
					: maskAdtractionOutput(data, [key]);
			const headers = metadata?.map((name) => {
				const value = response.headers.get(name);
				return [
					name,
					name === 'feed_lastupdated' ? (value ?? undefined) : numeric(value),
				] as const;
			});
			return {
				status: response.status,
				value:
					headers && cleaned !== undefined
						? {
								data: cleaned,
								...Object.fromEntries(
									headers.filter(([, value]) => value !== undefined),
								),
							}
						: cleaned,
			};
		}

		const reset = quotaReset(response.headers);
		const hint = response.headers.get('Retry-After');
		const seconds = numeric(hint);
		const date = hint && seconds === undefined ? Date.parse(hint) : Number.NaN;
		const retryAfter =
			response.status !== 429
				? undefined
				: seconds !== undefined
					? Math.max(0, seconds * 1000)
					: Number.isFinite(date)
						? Math.max(0, date - Date.now())
						: reset === undefined
							? undefined
							: Math.max(0, reset - Date.now());
		const wait =
			retryAfter ??
			(response.status === 429 || response.status >= 500
				? 1000 * 2 ** attempt
				: undefined);
		if (
			replayable &&
			wait !== undefined &&
			attempt < 3 &&
			waited + wait <= 60_000
		) {
			await delay(wait);
			waited += wait;
			continue;
		}

		const scrub = errorRedactor([key], sent);
		const details = (value: unknown): string[] => {
			if (typeof value === 'string') return [scrub(value).slice(0, 1500)];
			if (Array.isArray(value)) return value.slice(0, 10).flatMap(details);
			if (!value || typeof value !== 'object') return [];
			const item = value as Record<string, unknown>;
			return [item.message, item.error, item.errors, item.reason].flatMap(
				details,
			);
		};
		const reasons = [...new Set(details(data))].slice(0, 10);
		throw new ApiError(
			{ method, url: 'Adtraction API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: origin,
				body: { messages: reasons },
			},
			`Adtraction HTTP ${response.status}${reasons.length ? `: ${reasons.join('; ')}` : ''}`,
			{
				retryAfter,
				rateLimitReset: reset,
				rateLimitLimit: numeric(response.headers.get('X-RateLimit-Limit')),
				rateLimitRemaining: numeric(
					response.headers.get('X-RateLimit-Remaining'),
				),
			},
		);
	}
}
