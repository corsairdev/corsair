import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { cleanDribbbleOutput, errorRedactor } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
const origin = 'https://api.dribbble.com';

/** Dribbble answers "Not found." for a public shot of someone else, and for an own upload it is still processing. */
const NOT_YOUR_SHOT =
	"Dribbble's API only works with shots the connected account owns, and a new upload answers this until Dribbble has processed it. To find other people's shots, search the web for pages on dribbble.com.";

function num(value: string | null) {
	if (!value || !/^\d+$/.test(value)) return;
	const n = Number(value);
	if (Number.isSafeInteger(n)) return n;
}

function fromLink(headers: Headers, rel: string) {
	const found = [
		...(headers.get('Link')?.matchAll(/<([^<>]+)>;\s*rel="(next|prev)"/g) ??
			[]),
	].find((entry) => entry[2] === rel)?.[1];
	if (!found || !URL.canParse(found, origin)) return;
	const url = new URL(found, origin);
	if (url.origin === origin) return num(url.searchParams.get('page'));
}

function safeLocation(value: string | null) {
	if (!value || !URL.canParse(value, origin)) return;
	const url = new URL(value, origin);
	if (
		url.origin !== origin ||
		url.username ||
		url.password ||
		!/^\/v2\/shots\/\d+$/.test(url.pathname)
	)
		return;
	return {
		location: origin + url.pathname,
		shotId: Number(url.pathname.split('/').at(-1)),
	};
}

export async function requestDribbble(
	method: Method,
	path: string,
	query: URLSearchParams,
	token: string,
	body: FormData | Record<string, unknown> | undefined,
	sent: Record<string, unknown>,
) {
	if (!/^[\x21-\x7e]+$/.test(token))
		throw new Error('Invalid Dribbble access token.');
	const url = new URL(`/v2${path}`, origin);
	url.search = query.toString();
	const wireBody =
		body instanceof FormData || body === undefined
			? body
			: JSON.stringify(body);
	let response: Response;
	let totalWait = 0;
	let retryAfter: number | undefined;
	for (let attempt = 0; ; attempt++) {
		const backoff = 1000 * 2 ** attempt;
		try {
			response = await fetch(url, {
				method,
				headers: {
					Authorization: `Bearer ${token}`,
					Accept: 'application/json',
					// The v2 request guide specifies a JSON body with this media type.
					...(body !== undefined && !(body instanceof FormData)
						? { 'Content-Type': 'application/x-www-form-urlencoded' }
						: {}),
				},
				body: wireBody,
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (attempt >= 3 || method !== 'GET' || totalWait + backoff > 60_000)
				throw new Error('Dribbble connection failed.');
			totalWait += backoff;
			await delay(backoff);
			continue;
		}
		const reset = num(response.headers.get('X-RateLimit-Reset'));
		retryAfter =
			reset === undefined ? undefined : Math.max(0, reset * 1000 - Date.now());
		const clearlyMinuteLimited =
			response.status === 429 &&
			num(response.headers.get('X-RateLimit-Remaining')) === 0 &&
			retryAfter !== undefined &&
			retryAfter > 0 &&
			retryAfter <= 60_000;
		const wait = clearlyMinuteLimited ? (retryAfter ?? backoff) : backoff;
		if (
			attempt < 3 &&
			totalWait + wait <= 60_000 &&
			(clearlyMinuteLimited || (method === 'GET' && response.status >= 500))
		) {
			totalWait += wait;
			await response.body?.cancel().catch(() => undefined);
			await delay(wait);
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
	if (response.ok) {
		const acknowledged =
			response.status === 202
				? safeLocation(response.headers.get('Location'))
				: undefined;
		return {
			status: response.status,
			data: acknowledged ?? cleanDribbbleOutput(data, [token]),
			pagination: {
				nextPage: fromLink(response.headers, 'next'),
				previousPage: fromLink(response.headers, 'prev'),
			},
		};
	}
	const scrub = errorRedactor([token], sent);
	const record =
		data && typeof data === 'object' ? (data as Record<string, unknown>) : {};
	const said =
		typeof record.message === 'string'
			? scrub(record.message.slice(0, 4096))
			: undefined;
	const message =
		response.status === 404 && /^\/shots\/\d+$/.test(path)
			? [said, NOT_YOUR_SHOT].filter(Boolean).join(' ')
			: said;
	const errors = (Array.isArray(record.errors) ? record.errors : [])
		.slice(0, 20)
		.map((item: unknown) => {
			const value =
				item && typeof item === 'object'
					? (item as Record<string, unknown>)
					: {};
			return {
				attribute:
					typeof value.attribute === 'string'
						? scrub(value.attribute)
						: undefined,
				message:
					typeof value.message === 'string'
						? scrub(value.message.slice(0, 4096))
						: undefined,
			};
		});
	const reason = [
		message,
		...errors.map((x) => [x.attribute, x.message].filter(Boolean).join(': ')),
	]
		.filter(Boolean)
		.join(' ');
	throw new ApiError(
		{ method, url: 'Dribbble v2 API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: origin,
			body: { message, errors },
		},
		`Dribbble HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{ retryAfter },
	);
}
