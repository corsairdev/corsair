import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { FinlightContext } from './index';
import { cleanFinlightError } from './privacy';

export const FINLIGHT_API_BASE = 'https://api.finlight.me';
const MAX_RETRY_WAIT = 60_000;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export type FinlightRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
	headers: Record<string, string>;
};

function retryAfterMs(header: string | null): number | undefined {
	if (!header?.trim()) return undefined;
	const seconds = Number(header);
	if (Number.isFinite(seconds))
		return seconds >= 0 ? seconds * 1000 : undefined;
	const date = Date.parse(header);
	return Number.isFinite(date) ? Math.max(0, date - Date.now()) : undefined;
}

async function readBody(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

export async function makeFinlightRequest(
	ctx: FinlightContext,
	options: FinlightRequest,
	sent: ReadonlySet<string>,
	inputSecrets: ReadonlySet<string>,
): Promise<{ status: number; body: unknown; secrets: string[] }> {
	if (!ctx.key) throw new AuthMissingError('finlight', 'api_key');
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = options.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Finlight path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(FINLIGHT_API_BASE + path);
	for (const [field, value] of Object.entries(options.query)) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value !== null && value !== undefined) {
			url.searchParams.set(field, String(value));
		}
	}
	const headers = {
		Accept: 'application/json',
		...(options.headers['If-None-Match'] && { 'Cache-Control': 'max-age=0' }),
		'X-API-KEY': ctx.key,
		...options.headers,
		...(options.method !== 'GET' &&
			options.method !== 'DELETE' && { 'Content-Type': 'application/json' }),
	};
	const secrets = [ctx.key, ...inputSecrets];

	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: options.method,
				headers,
				body:
					options.body === undefined ? undefined : JSON.stringify(options.body),
				redirect: 'error',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error('Finlight request could not reach the API.');
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		let body: unknown;
		try {
			body = await readBody(response);
		} catch {
			if (response.ok) throw new Error('Finlight response could not be read.');
		}
		const problem =
			body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
		const isBurst = problem.limitType === 'burst';
		// Only the burst quota is replayable. The monthly and unknown limits are final.
		if (
			response.status === 429 &&
			attempt === 0 &&
			isBurst &&
			(retryAfter ?? 1000) <= MAX_RETRY_WAIT
		) {
			await new Promise((resolve) => setTimeout(resolve, retryAfter ?? 1000));
			continue;
		}
		const cache = {
			etag: response.headers.get('ETag') ?? undefined,
			cacheControl: response.headers.get('Cache-Control') ?? undefined,
		};
		if (response.status === 304 && options.headers['If-None-Match']) {
			return {
				status: response.status,
				body: { notModified: true, ...cache },
				secrets,
			};
		}
		if (response.ok) {
			return {
				status: response.status,
				secrets,
				body:
					[
						'/v3/companies/{companyId}',
						'/v3/companies',
						'/v3/sources',
					].includes(options.path) &&
					body &&
					typeof body === 'object' &&
					!Array.isArray(body)
						? { ...body, ...cache }
						: body,
			};
		}

		const reason = cleanFinlightError(
			body,
			response.statusText,
			sent,
			secrets,
			undefined,
		);
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: FINLIGHT_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: reason,
			},
			`Finlight ${response.status}: ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
			{ retryAfter },
		);
	}
}
