import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { vendorError } from './privacy';

export const JAZZHR_API_BASE = 'https://api.resumatorapi.com';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function pathSegment(value: string): string {
	if (!value || value === '.' || value === '..' || value.includes('/')) {
		throw new Error('Invalid JazzHR path segment.');
	}
	return encodeURIComponent(value);
}

export type JazzhrRequest = {
	method: 'GET' | 'POST';
	path: string;
	pathParameters: Record<string, string>;
	filters: Record<string, string>;
	body?: Record<string, unknown>;
};

const MAX_RATE_LIMIT_WAIT_MS = 60_000;

function retryDelay(value: string | null) {
	if (!value) return undefined;
	return /^\d+$/.test(value)
		? Number(value) * 1000
		: Math.max(0, Date.parse(value) - Date.now());
}

export async function makeJazzhrRequest(
	key: string,
	id: string,
	request: JazzhrRequest,
) {
	if (!key) throw new AuthMissingError('jazzhr', 'api_key');
	const base = request.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		pathSegment(request.pathParameters[field] ?? ''),
	);
	// JazzHR Swagger UI, lib/swagger.js, appends filters and paging as /name/value.
	const suffix = Object.entries(request.filters)
		.map(([name, value]) => `/${name}/${pathSegment(value)}`)
		.join('');
	const url = new URL(base + suffix, JAZZHR_API_BASE);
	url.searchParams.set('apikey', key);
	const writeHint =
		request.method === 'POST' ? ' The write may already have applied.' : '';
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: request.method,
				headers: request.body
					? { Accept: 'application/json', 'Content-Type': 'application/json' }
					: { Accept: 'application/json' },
				body: request.body ? JSON.stringify(request.body) : undefined,
				// The query carries the API key. A redirect must never forward it.
				redirect: 'manual',
				signal: AbortSignal.timeout(request.body ? 60_000 : 30_000),
			});
		} catch {
			throw new Error('Could not reach JazzHR.');
		}
		let text: string | undefined;
		try {
			text = await response.text();
		} catch {
			if (response.ok) {
				throw new Error(
					`Could not read JazzHR ${id} response (HTTP ${response.status}).${writeHint}`,
				);
			}
		}
		let body: unknown;
		if (text?.trim()) {
			try {
				body = JSON.parse(text);
			} catch {
				if (response.ok)
					throw new Error(
						`JazzHR ${id} returned an invalid JSON response (HTTP ${response.status}).${writeHint}`,
					);
				body = text;
			}
		}
		if (response.ok) return { status: response.status, body };
		const headerDelay = retryDelay(response.headers.get('Retry-After'));
		const retryAfter = Number.isNaN(headerDelay) ? undefined : headerDelay;
		const delay = retryAfter ?? 1000 * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= MAX_RATE_LIMIT_WAIT_MS
		) {
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
			continue;
		}
		const { message, fields } = vendorError(
			body,
			key,
			id,
			request,
			response.status,
		);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: JAZZHR_API_BASE + request.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: fields,
			},
			`JazzHR ${response.status}: ${message}`,
			{ retryAfter },
		);
	}
}
