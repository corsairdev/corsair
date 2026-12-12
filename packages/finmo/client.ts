import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { FinmoContext } from './index';
import { cleanFinmoError } from './privacy';

export const FINMO_API_BASE = 'https://api.finmo.net/v1';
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

export type FinmoRequest = {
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

async function readBody(response: Response, isRead: boolean): Promise<unknown> {
	const text = await response.text().catch(() => {
		if (response.ok && isRead)
			throw new Error('Could not read the Finmo response body.');
		return '';
	});
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

export async function makeFinmoRequest(
	ctx: FinmoContext,
	options: FinmoRequest,
	sent: ReadonlySet<string>,
	inputSecrets: ReadonlySet<string>,
): Promise<{ status: number; body: unknown; secrets: string[] }> {
	if (!ctx.key) throw new AuthMissingError('finmo', 'api_key');
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = options.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Finmo path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(FINMO_API_BASE + path);
	for (const [field, value] of Object.entries(options.query)) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value !== null && value !== undefined) {
			url.searchParams.set(field, String(value));
		}
	}
	const headers = {
		Accept: 'application/json',
		Authorization: `Basic ${ctx.key}`,
		...options.headers,
		...(options.method !== 'GET' &&
			options.method !== 'DELETE' && { 'Content-Type': 'application/json' }),
	};
	const pair = Buffer.from(ctx.key, 'base64').toString('utf8');
	const delimiter = pair.indexOf(':');
	const secrets = [
		ctx.key,
		pair.slice(0, delimiter),
		pair.slice(delimiter + 1),
		...inputSecrets,
	].filter(Boolean);

	let waited = 0;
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
			throw new Error('Finmo request could not reach the API.');
		}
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
		const body = await readBody(response, options.method === 'GET');

		if (response.ok) {
			return {
				status: response.status,
				body,
				secrets,
			};
		}
		const reason = cleanFinmoError(
			body,
			response.statusText,
			sent,
			secrets,
			undefined,
		);
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: FINMO_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: reason,
			},
			`Finmo ${response.status}: ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
			{ retryAfter },
		);
	}
}
