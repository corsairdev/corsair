import { setTimeout as sleep } from 'node:timers/promises';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError } from 'corsair/http';

function queryPairs(values: Record<string, unknown>): string[] {
	const pairs: string[] = [];
	function add(name: string, value: unknown) {
		if (value === null || value === undefined) return;
		if (Array.isArray(value)) {
			for (const entry of value) add(name, entry);
		} else if (typeof value === 'object') {
			for (const [key, entry] of Object.entries(value))
				add(`${name}[${key}]`, entry);
		} else {
			pairs.push(
				`${encodeURIComponent(name)}=${encodeURIComponent(String(value))}`,
			);
		}
	}
	for (const [name, value] of Object.entries(values)) add(name, value);
	return pairs;
}

function retryDelay(value: string | null): number | undefined {
	if (value === null) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isFinite(date) ? Math.max(0, date - Date.now()) : undefined;
}

const redirectStatuses = new Set([301, 302, 303, 307, 308]);

async function fetchSameOrigin(
	initial: string,
	options: RequestInit,
): Promise<Response> {
	const origin = new URL(initial).origin;
	let url = initial;
	let init = options;
	for (let redirects = 0; ; redirects++) {
		const response = await fetch(url, { ...init, redirect: 'manual' });
		const location = response.headers.get('location');
		if (!redirectStatuses.has(response.status) || !location) return response;
		await response.body?.cancel();
		const next = URL.parse(location, url);
		if (
			!next ||
			next.origin !== origin ||
			next.username ||
			next.password ||
			redirects >= 5
		) {
			throw new Error('Tableau returned an unsafe or repeated redirect');
		}
		if (
			(response.status === 303 && init.method !== 'GET') ||
			((response.status === 301 || response.status === 302) &&
				init.method === 'POST')
		) {
			const headers = new Headers(init.headers);
			headers.delete('Content-Type');
			init = { ...init, method: 'GET', body: undefined, headers };
		}
		url = next.href;
	}
}

/** Tableau uses a custom credentials header, so fetch must check every redirect. */
export async function tableauRequest(
	config: OpenAPIConfig,
	call: ApiRequestOptions,
	retries: number,
) {
	const encode = config.ENCODE_PATH ?? encodeURIComponent;
	const path = call.url.replace(/\{(\w+)\}/g, (_, name: string) =>
		encode(String(call.path?.[name])),
	);
	const query = queryPairs(call.query ?? {});
	const url = `${config.BASE}${path}${query.length ? `?${query.join('&')}` : ''}`;
	const headers = new Headers(
		typeof config.HEADERS === 'function'
			? await config.HEADERS(call)
			: config.HEADERS,
	);
	for (const [name, value] of Object.entries(call.headers ?? {}))
		headers.set(name, String(value));
	const value: unknown = call.body;
	const raw =
		typeof value === 'string' ||
		value instanceof Blob ||
		value instanceof FormData;
	const body = raw ? value : JSON.stringify(value);
	if (body !== undefined && !(body instanceof FormData)) {
		headers.set(
			'Content-Type',
			call.mediaType ?? (body instanceof Blob ? body.type : 'application/json'),
		);
	}
	for (let attempt = 0; ; attempt++) {
		const response = await fetchSameOrigin(url, {
			method: call.method,
			headers,
			body,
			credentials: 'omit',
			signal: AbortSignal.timeout(config.TIMEOUT ?? 60_000),
		});
		const retryAfter = retryDelay(response.headers.get('Retry-After'));
		if (response.status === 429 && attempt < retries) {
			await response.body?.cancel();
			await sleep(retryAfter ?? 1000 * 2 ** attempt);
			continue;
		}
		if (response.ok && call.responseType === 'binary') {
			return {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType: response.headers.get('Content-Type'),
			};
		}
		if (response.ok)
			return response.status === 204 ? undefined : await response.text();
		const text = await response.text().catch(() => undefined);
		throw new ApiError(
			call,
			{
				url,
				ok: false,
				status: response.status,
				statusText: response.statusText,
				body: text,
			},
			response.statusText,
			{ retryAfter },
		);
	}
}
