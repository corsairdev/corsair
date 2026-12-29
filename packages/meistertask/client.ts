import { ApiError } from 'corsair/http';
import type {
	MeisterTaskHttpMethod,
	MeisterTaskRequest,
} from './endpoints/operations';
import { safeOutput, vendorError } from './privacy';

export const MEISTERTASK_API_BASE = 'https://www.meistertask.com/api';
const REQUEST_TIMEOUT_MS = 60_000;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

function retryAfter(headers: Headers): number | undefined {
	const header = headers.get('Retry-After')?.trim();
	if (!header) return undefined;
	const value = /^\d+(?:\.\d+)?$/.test(header)
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(value) ? Math.max(0, value) : undefined;
}

async function responseBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function positive(value: string | null): number | null {
	if (value === null || !/^\d+$/.test(value)) return null;
	const number = Number(value);
	return Number.isSafeInteger(number) && number > 0 ? number : null;
}

function pageInfo(headers: Headers, url: URL, key: string) {
	const link = headers.get('Link');
	const target = link?.match(/<([^>]+)>\s*;\s*rel="?next"?(?:[\s;,]|$)/i)?.[1];
	let nextPage: number | null = null;
	if (target) {
		try {
			const candidate = target.startsWith(`${url.host}/`)
				? `https://${target}`
				: target;
			const next = new URL(candidate, url);
			if (next.origin === url.origin && next.pathname === url.pathname) {
				nextPage = positive(next.searchParams.get('page'));
			}
		} catch {
			// The next page remains unavailable if MeisterTask sends an invalid link.
		}
	}
	return {
		link: typeof link === 'string' ? safeOutput(link, key) : null,
		currentPage: positive(headers.get('Current-Page')),
		pageItems: positive(headers.get('Page-Items')),
		nextPage,
	};
}

/** The Pagination guide defines Link, Current-Page and Page-Items on the same response. */
export async function makeMeisterTaskRequest(
	key: string,
	method: MeisterTaskHttpMethod,
	route: string,
	request: MeisterTaskRequest,
	paged: boolean,
): Promise<{ body: unknown; status: number }> {
	const path = route.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = request.path[name];
		if (
			value === undefined ||
			value === '' ||
			value === '.' ||
			value === '..'
		) {
			throw new Error('Invalid MeisterTask path parameter');
		}
		return encodeURIComponent(value);
	});
	const url = new URL(MEISTERTASK_API_BASE + path);
	for (const [name, value] of Object.entries(request.query)) {
		if (value != null) url.searchParams.set(name, String(value));
	}
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	// MeisterTask blocks a rate-limited client for 180 seconds.
	const response = await fetch(url, {
		method,
		headers,
		body,
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		redirect: 'manual',
	});
	const retry =
		retryAfter(response.headers) ??
		(response.status === 429 ? 180_000 : undefined);
	if (!response.ok) {
		const { detail, message, statusText } = vendorError(
			response.status,
			response.statusText,
			await responseBody(response).catch(() => undefined),
			key,
			request.echoes,
		);
		throw new ApiError(
			{ method, url: route },
			{
				url: MEISTERTASK_API_BASE + route,
				ok: false,
				status: response.status,
				statusText,
				body: detail,
			},
			message,
			{ retryAfter: retry },
		);
	}
	let result: unknown;
	try {
		result = safeOutput(await responseBody(response), key);
	} catch (error) {
		// A successful write may have landed even if its body was interrupted.
		if (method === 'GET') throw error;
	}
	return {
		body:
			paged && Array.isArray(result)
				? { items: result, ...pageInfo(response.headers, url, key) }
				: result,
		status: response.status,
	};
}
