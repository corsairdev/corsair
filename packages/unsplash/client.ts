import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { cleanUnsplashOutput, errorRedactor } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
const origin = 'https://api.unsplash.com';

function int(value: string | null) {
	if (!value || !/^\d+$/.test(value)) return;
	const number = Number(value);
	if (Number.isSafeInteger(number)) return number;
}

function pageDetails(headers: Headers) {
	const links = headers.get('Link');
	const total = int(headers.get('X-Total'));
	const perPage = int(headers.get('X-Per-Page'));
	let nextPage: number | undefined;
	let lastPage: number | undefined;
	for (const match of links?.matchAll(/<([^<>]+)>;\s*rel="(next|last)"/g) ??
		[]) {
		const [, url, rel] = match;
		if (!url) continue;
		try {
			const address = new URL(url, origin);
			if (address.origin !== origin) continue;
			const page = int(address.searchParams.get('page'));
			if (rel === 'next') nextPage = page;
			else lastPage = page;
		} catch {
			continue;
		}
	}
	return { nextPage, lastPage, total, perPage };
}

export async function requestUnsplash(
	method: Method,
	path: string,
	query: URLSearchParams,
	key: string,
	body: unknown,
	sent: Record<string, unknown>,
	replayable: boolean,
) {
	const token = key.slice(key.indexOf(' ') + 1);
	if (!/^(?:Bearer|Client-ID) [\x21-\x7e]+$/.test(key))
		throw new Error('Invalid Unsplash credential.');
	const url = new URL(path, origin);
	url.search = query.toString();
	let response: Response;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers: {
					Authorization: key,
					Accept: 'application/json',
					'Accept-Version': 'v1',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (!replayable || attempt >= 3)
				throw new Error('Unsplash connection failed.');
			await delay(1000 * 2 ** attempt);
			continue;
		}
		// The vendor's quota is hourly. Do not retry a quota-exhausted 429.
		if (response.status >= 500 && replayable && attempt < 3) {
			await response.body?.cancel().catch(() => undefined);
			await delay(1000 * 2 ** attempt);
			continue;
		}
		break;
	}

	const raw = await response.text().catch(() => undefined);
	let data: unknown;
	if (raw?.trim()) {
		try {
			data = JSON.parse(raw);
		} catch {
			data = raw;
		}
	}
	const rateLimit = {
		limit: int(response.headers.get('X-Ratelimit-Limit')),
		remaining: int(response.headers.get('X-Ratelimit-Remaining')),
	};
	if (response.ok)
		return {
			data: cleanUnsplashOutput(data, [token]),
			status: response.status,
			rateLimit,
			pagination: pageDetails(response.headers),
		};
	const scrub = errorRedactor([token], sent);
	const value =
		data && typeof data === 'object' && 'errors' in data ? data.errors : data;
	const errors = (Array.isArray(value) ? value : [value])
		.filter((text): text is string => typeof text === 'string')
		.slice(0, 20)
		.map((text) => scrub(text.slice(0, 4096)));
	throw new ApiError(
		{ method, url: 'Unsplash API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: origin,
			body: { errors, rateLimit },
		},
		`Unsplash HTTP ${response.status}${errors.length ? `: ${errors.join(', ')}` : ''}`,
	);
}
