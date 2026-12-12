import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { scrubFeatheryError } from './privacy';

export const FEATHERY_API_BASE = 'https://api.feathery.io';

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

export type FeatheryRequest = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: URLSearchParams;
	body?: unknown;
	echoes: unknown[];
	base: string;
};

type FeatheryCallContext = {
	key: string;
	_unauthorized?: () => void;
};

export function encodeFeatheryPathValue(value: string): string {
	if (value === '' || value === '.' || value === '..') {
		throw new Error('Invalid Feathery path value');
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
	let reason = Array.isArray(body)
		? body
				.slice(0, 5)
				.map((item) => {
					if (typeof item !== 'object' || item === null)
						return typeof item === 'string' ? item : '';
					const value = item as Record<string, unknown>;
					return [value.message, value.code]
						.filter((part) => typeof part === 'string')
						.join(' ');
				})
				.filter(Boolean)
				.join(' / ')
		: undefined;
	reason ??=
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
		if (!reason && typeof details.detail === 'string') reason = details.detail;
		if (!code && typeof details.code === 'string') code = details.code;
	}
	const suffix = code ? ` (${code.slice(0, 80)})` : '';
	return `Feathery ${status}: ${(reason || 'request failed').slice(0, 360)}${suffix}`;
}

export async function makeFeatheryRequest(
	ctx: FeatheryCallContext,
	options: FeatheryRequest,
): Promise<{ body: unknown; status: number; retryAfter?: number }> {
	if (!ctx.key) throw new AuthMissingError('feathery', 'api_key');
	const path = options.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeFeatheryPathValue(options.pathParameters[name] ?? ''),
	);
	const url = new URL(options.base + path);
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

	let waited = 0;
	let retries = 0;
	for (;;) {
		headers.set('Authorization', ctx.key);
		const response = await fetch(url, {
			method: options.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		const rate = throttling(response);
		if (response.status === 429 && retries < 3) {
			const delay = rate.retryAfter ?? 1000 * 2 ** retries;
			if (waited + delay <= 60_000) {
				await response.body?.cancel().catch(() => {});
				waited += delay;
				retries++;
				await new Promise((resolve) => setTimeout(resolve, delay));
				continue;
			}
		}
		if (response.status === 401) ctx._unauthorized?.();
		const raw = decode(
			await response.text().catch((error: unknown) => {
				if (response.ok && options.method === 'GET') throw error;
				return '';
			}),
		);
		if (response.ok)
			return {
				status: response.status,
				body: raw,
				retryAfter: rate.retryAfter,
			};

		const safeBody = scrubFeatheryError(
			raw,
			[ctx.key, ctx.key.replace(/^(?:Token|Bearer) /, '')],
			options.echoes,
		);
		const request: ApiRequestOptions = {
			method: options.method,
			url: options.path,
		};
		throw new ApiError(
			request,
			{
				url: FEATHERY_API_BASE + options.path,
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
