import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { vendorError } from './privacy';

export const HUMAANS_API_BASE = 'https://app.humaans.io';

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
		throw new Error('Invalid Humaans path segment.');
	}
	return encodeURIComponent(value);
}

export type HumaansRequest = {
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

function numericHeader(response: Response, field: string) {
	const value = response.headers.get(field);
	return value && /^\d+$/.test(value) ? Number(value) : undefined;
}

export async function makeHumaansRequest(
	key: string,
	id: string,
	request: HumaansRequest,
) {
	if (!key) throw new AuthMissingError('humaans', 'api_key');
	const base = request.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		pathSegment(request.pathParameters[field] ?? ''),
	);
	const url = new URL(base, HUMAANS_API_BASE);
	const append = (field: string, value: unknown) => {
		if (Array.isArray(value)) {
			value.forEach((item, index) =>
				append(
					item !== null && typeof item === 'object'
						? `${field}[${index}]`
						: field,
					item,
				),
			);
		} else if (value !== null && typeof value === 'object') {
			for (const [child, item] of Object.entries(value))
				append(`${field}[${child}]`, item);
		} else if (value !== undefined) {
			url.searchParams.append(field, String(value));
		}
	};
	for (const [field, value] of Object.entries(request.query))
		append(field, value);
	const writeHint =
		request.method === 'GET' ? '' : ' The write may already have applied.';
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: request.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${key}`,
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
			throw new Error('Could not reach Humaans.');
		}
		let text: string | undefined;
		try {
			text = await response.text();
		} catch {
			if (response.ok) {
				throw new Error(
					`Could not read Humaans ${id} response (HTTP ${response.status}).${writeHint}`,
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
						`Humaans ${id} returned an invalid JSON response (HTTP ${response.status}).${writeHint}`,
					);
				body = text;
			}
		}
		if (response.ok) return { status: response.status, body };
		const headerDelay = retryDelay(response.headers.get('Retry-After'));
		const retryAfter = Number.isNaN(headerDelay) ? undefined : headerDelay;
		const delay = retryAfter ?? 150 * 2 ** attempt;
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
				url: HUMAANS_API_BASE + request.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: fields,
			},
			`Humaans ${response.status}: ${message}`,
			{
				retryAfter,
				rateLimitLimit: numericHeader(response, 'X-RateLimit-Limit'),
				rateLimitRemaining: numericHeader(response, 'X-RateLimit-Remaining'),
			},
		);
	}
}
