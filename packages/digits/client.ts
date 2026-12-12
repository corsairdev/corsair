import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { credentialsOf, getToken, invalidateToken } from './auth';
import type { DigitsContext } from './index';
import { cleanDigitsError } from './privacy';

export const DIGITS_API_BASE = 'https://connect.digits.com';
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

export type DigitsRequest = {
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

export async function makeDigitsRequest(
	ctx: DigitsContext,
	options: DigitsRequest,
	sent: ReadonlySet<string>,
	inputSecrets: ReadonlySet<string>,
): Promise<{ status: number; body: unknown; secrets: string[] }> {
	if (!ctx.key) throw new AuthMissingError('digits', 'api_key');
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = options.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Digits path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(DIGITS_API_BASE + path);
	for (const [field, value] of Object.entries(options.query)) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value !== null && value !== undefined) {
			url.searchParams.set(field, String(value));
		}
	}
	const { bearer, credentials } = credentialsOf(ctx.key);
	const cacheKey = credentials
		? await ctx.$getAccountId().catch(() => ctx.tenantId ?? 'default')
		: '';
	let token = credentials
		? await getToken(cacheKey, credentials)
		: (bearer ?? '');
	const form = options.body instanceof FormData;
	const secretValues = [
		ctx.key,
		credentials?.clientId,
		credentials?.secret,
		credentials?.refreshToken,
		...inputSecrets,
	].filter((value): value is string => Boolean(value));
	let retriedAuth = false;

	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: options.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
					...options.headers,
					...(!form &&
						options.body !== undefined && {
							'Content-Type': 'application/json',
						}),
				},
				body:
					options.body === undefined
						? undefined
						: form
							? (options.body as FormData)
							: JSON.stringify(options.body),
				redirect: 'error',
				signal: AbortSignal.timeout(60_000),
			});
		} catch {
			throw new Error('Digits request could not reach the API.');
		}
		if (response.status === 401 && credentials) {
			await invalidateToken(cacheKey, token);
			if (options.method === 'GET' && !retriedAuth) {
				await response.body?.cancel().catch(() => undefined);
				token = await getToken(cacheKey, credentials);
				retriedAuth = true;
				continue;
			}
		}
		const secrets = [...secretValues, token];
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + wait <= MAX_RETRY_WAIT
		) {
			await response.body?.cancel().catch(() => undefined);
			await new Promise((resolve) => setTimeout(resolve, wait));
			waited += wait;
			continue;
		}
		let body: unknown;
		try {
			body = await readBody(response);
		} catch {
			if (response.ok) throw new Error('Digits response could not be read.');
		}

		if (response.ok) {
			return {
				status: response.status,
				body,
				secrets,
			};
		}
		const reason = cleanDigitsError(
			body,
			response.statusText,
			sent,
			secrets,
			undefined,
		);
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: DIGITS_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: reason,
			},
			`Digits ${response.status}: ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
			{ retryAfter },
		);
	}
}
