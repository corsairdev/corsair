import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { ZodType } from 'zod';

const apiOrigin = 'https://api.desearch.ai';
const messages: Readonly<Partial<Record<number, string>>> = {
	401: 'Desearch rejected the API key',
	402: 'Desearch has insufficient credits for this request',
	403: 'Desearch denied access',
	429: 'Desearch rate limit exceeded',
};

type Query = Record<string, string | number | boolean | undefined>;
type Request =
	| { method: 'GET'; path: '/web' | '/web/extract' | '/twitter'; query: Query }
	| { method: 'POST'; path: '/search'; body: Record<string, unknown> };

function retryAfterMs(headers: Headers): number | undefined {
	const standard = headers.get('retry-after');
	const seconds = standard ?? headers.get('x-ratelimit-reset');
	if (!seconds) return undefined;

	const delay = Number(seconds) * 1000;
	if (Number.isFinite(delay) && delay >= 0) return delay;
	if (!standard) return undefined;

	const date = Date.parse(standard);
	return Number.isFinite(date) ? Math.max(0, date - Date.now()) : undefined;
}

export async function requestDesearch(
	key: string,
	request: Request,
): Promise<Response> {
	if (!key) throw new AuthMissingError('desearch', 'api_key');

	const route = new URL(request.path, apiOrigin);
	const url = new URL(route);
	const headers = new Headers();
	const options: RequestInit = {
		method: request.method,
		headers,
		redirect: 'error',
		signal: AbortSignal.timeout(60_000),
	};

	let response: Response;
	try {
		headers.set('Authorization', key);
		if (request.method === 'POST') {
			headers.set('Content-Type', 'application/json');
			options.body = JSON.stringify(request.body);
		} else {
			for (const [name, value] of Object.entries(request.query)) {
				if (value !== undefined) url.searchParams.set(name, String(value));
			}
		}
		response = await fetch(url, options);
	} catch {
		throw new Error(
			`Desearch request failed (${request.method} ${request.path})`,
		);
	}

	if (!response.ok) {
		const retryAfter =
			response.status === 429 ? retryAfterMs(response.headers) : undefined;
		await response.body?.cancel().catch(() => {});
		throw new ApiError(
			{ method: request.method, url: route.href },
			{
				url: route.href,
				ok: false,
				status: response.status,
				statusText: '',
				body: undefined,
			},
			messages[response.status] ?? `Desearch returned HTTP ${response.status}`,
			{ retryAfter },
		);
	}
	return response;
}

export async function readDesearchBody<T>(
	response: Response,
	format: 'json' | 'text',
	schema: ZodType<T>,
): Promise<T> {
	try {
		const body: unknown = await response[format]();
		const parsed = schema.safeParse(body);
		if (parsed.success) return parsed.data;
	} catch {
		// The underlying parser error may include part of the response.
	}
	throw new Error('Desearch returned an invalid response');
}
