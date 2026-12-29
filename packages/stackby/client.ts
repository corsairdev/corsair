import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { maskStackbyOutput, scrubStackbyError } from './privacy';

export const STACKBY_API_BASE = 'https://stackby.com/api/v1';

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

export type StackbyRequest = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: URLSearchParams;
	body?: unknown;
	echoes: unknown[];
};

type StackbyCallContext = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

export function encodeStackbyPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Stackby path value');
	}
	return encodeURIComponent(value);
}

function numericHeader(headers: Headers, name: string): number | undefined {
	const value = headers.get(name);
	if (!value || !/^\d+$/.test(value)) return undefined;
	const number = Number(value);
	return Number.isSafeInteger(number) ? number : undefined;
}

function throttling(response: Response) {
	const seconds = numericHeader(response.headers, 'Retry-After');
	const reset = numericHeader(response.headers, 'X-RateLimit-Reset');
	const rateLimitReset = reset === undefined ? undefined : reset * 1000;
	return {
		retryAfter:
			seconds === undefined
				? rateLimitReset === undefined
					? undefined
					: Math.max(0, rateLimitReset - Date.now())
				: seconds * 1000,
		rateLimitReset,
		rateLimitRemaining: numericHeader(
			response.headers,
			'X-RateLimit-Remaining',
		),
		rateLimitLimit: numericHeader(response.headers, 'X-RateLimit-Limit'),
	};
}

function decode(text: string): unknown {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function errorReason(status: number, body: unknown): string {
	let reason =
		typeof body === 'string' && !body.startsWith('<') ? body : undefined;
	let code: string | undefined;
	if (typeof body === 'object' && body !== null) {
		const details = body as Record<string, unknown>;
		const error = details.error;
		if (typeof error === 'object' && error !== null) {
			const fields = error as Record<string, unknown>;
			if (typeof fields.code === 'string') code = fields.code;
			if (typeof fields.message === 'string') reason = fields.message;
		}
		if (typeof error === 'string') reason = error;
		if (typeof details.error_description === 'string')
			reason = details.error_description;
		if (typeof details.message === 'string') reason = details.message;
		if (!code && typeof details.code === 'string') code = details.code;
	}
	const suffix = code ? ` (${code.slice(0, 80)})` : '';
	return `Stackby ${status}: ${(reason || 'request failed').slice(0, 360)}${suffix}`;
}

export async function makeStackbyRequest(
	ctx: StackbyCallContext,
	options: StackbyRequest,
): Promise<{ body: unknown; status: number }> {
	if (!ctx.key) throw new AuthMissingError('stackby', 'api_key');
	const path = options.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeStackbyPathValue(options.pathParameters[name] ?? ''),
	);
	const url = new URL(STACKBY_API_BASE + path);
	url.search = options.query.toString();
	const body =
		options.body instanceof FormData
			? options.body
			: options.body === undefined
				? undefined
				: JSON.stringify(options.body);
	const headers = new Headers({ Accept: 'application/json' });
	if (!(body instanceof FormData))
		headers.set('Content-Type', 'application/json');
	let key = ctx.key;
	let refreshed = false;
	let waited = 0;
	let retries = 0;
	for (;;) {
		headers.set('api-key', key);
		const response = await fetch(url, {
			method: options.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		const rate = throttling(response);
		if (response.status === 429 && retries < 3) {
			// Older v1 responses can omit Retry-After. Stackby documents a 30 second cooldown.
			const delay = rate.retryAfter ?? 30_000;
			if (waited + delay <= 60_000) {
				await response.body?.cancel().catch(() => {});
				waited += delay;
				retries++;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
		}
		if (
			response.status === 401 &&
			options.method !== 'GET' &&
			ctx._refreshAuth &&
			!refreshed
		) {
			// This client sends a single request at a time, so the rejected write can be replayed.
			await response.body?.cancel().catch(() => {});
			refreshed = true;
			key = await ctx._refreshAuth();
			continue;
		}
		const raw = decode(
			await response.text().catch((error: unknown) => {
				if (response.ok && options.method === 'GET') throw error;
				return '';
			}),
		);
		if (response.ok)
			return { status: response.status, body: maskStackbyOutput(raw, key) };

		const safeBody = scrubStackbyError(raw, [ctx.key, key], options.echoes);
		const request: ApiRequestOptions = {
			method: options.method,
			url: options.path,
		};
		throw new ApiError(
			request,
			{
				url: STACKBY_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: safeBody,
			},
			errorReason(response.status, safeBody),
			rate,
		);
	}
}
