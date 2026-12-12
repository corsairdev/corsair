import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { vendorError } from './privacy';

export const SEVENSHIFTS_API_BASE = 'https://api.7shifts.com';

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
	if (!value || value === '.' || value === '..') {
		throw new Error('Invalid 7shifts path segment.');
	}
	return encodeURIComponent(value);
}

export type SevenshiftsRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
};

const MAX_RATE_LIMIT_WAIT_MS = 60_000;

function retryDelay(value: string | null) {
	if (!value) return undefined;
	return /^\d+$/.test(value)
		? Number(value) * 1000
		: Math.max(0, Date.parse(value) - Date.now());
}

function decode(body: string) {
	if (!body.trim()) return undefined;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return body;
	}
}

export async function makeSevenshiftsRequest(
	key: string,
	id: string,
	request: SevenshiftsRequest,
) {
	if (!key) throw new AuthMissingError('sevenshifts', 'api_key');
	const base = request.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		pathSegment(request.pathParameters[field] ?? ''),
	);
	const url = new URL(base, SEVENSHIFTS_API_BASE);
	for (const [field, value] of Object.entries(request.query)) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value !== undefined && value !== null) {
			url.searchParams.set(field, String(value));
		}
	}
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: request.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${key}`,
					'x-api-version': '2026-01-01',
					...(request.body === undefined
						? {}
						: { 'Content-Type': 'application/json' }),
				},
				body:
					request.body === undefined ? undefined : JSON.stringify(request.body),
				redirect: 'error',
				signal: AbortSignal.timeout(request.body ? 60_000 : 30_000),
			});
		} catch {
			throw new Error('Could not reach 7shifts.');
		}
		let body: unknown;
		try {
			body = decode(await response.text());
		} catch {
			if (response.ok) {
				const consequence =
					request.method === 'GET'
						? ''
						: ' The write may already have applied.';
				throw new Error(
					`Could not read the 7shifts response (HTTP ${response.status}).${consequence}`,
				);
			}
		}
		if (response.ok) return { status: response.status, body };
		const headerDelay = retryDelay(response.headers.get('Retry-After'));
		const retryAfter = Number.isNaN(headerDelay) ? undefined : headerDelay;
		const delay = retryAfter ?? MAX_RATE_LIMIT_WAIT_MS;
		if (
			response.status === 429 &&
			attempt < 1 &&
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
				url: SEVENSHIFTS_API_BASE + request.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: fields,
			},
			`7shifts ${response.status}: ${message}`,
			{ retryAfter },
		);
	}
}
