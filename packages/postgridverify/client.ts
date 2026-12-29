import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { PostGridVerifyContext } from './index';
import { cleanPostGridVerifyError } from './privacy';

export const POSTGRIDVERIFY_API_BASE = 'https://api.postgrid.com';
const MAX_RETRY_WAIT = 60_000;
export const POSTGRIDVERIFY_UPLOAD_MAX_BYTES = 25 * 1024 * 1024;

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

export type PostGridVerifyRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters?: Record<string, string>;
	query?: Record<string, unknown>;
	body?: unknown;
	headers?: Record<string, string>;
	timeoutMs?: number;
	singleAttempt?: boolean;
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

export async function makePostGridVerifyRequest(
	ctx: Pick<PostGridVerifyContext, 'key'>,
	options: PostGridVerifyRequest,
	sent: ReadonlySet<string> = new Set(),
	inputSecrets: ReadonlySet<string> = new Set(),
): Promise<{ status: number; body: unknown; secrets: string[] }> {
	if (!ctx.key) throw new AuthMissingError('postgridverify', 'api_key');
	const path = options.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = options.pathParameters?.[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid PostGridVerify path parameter');
		return encodeURIComponent(value);
	});
	const url = new URL(POSTGRIDVERIFY_API_BASE + path);
	for (const [field, value] of Object.entries(options.query ?? {})) {
		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
		} else if (value && typeof value === 'object') {
			for (const [key, entry] of Object.entries(value)) {
				if (entry != null)
					url.searchParams.set(`${field}[${key}]`, String(entry));
			}
		} else if (value !== null && value !== undefined) {
			url.searchParams.set(field, String(value));
		}
	}
	const headers = {
		Accept: 'application/json',
		'x-api-key': ctx.key,
		...options.headers,
		...(options.body !== undefined &&
			!(options.body instanceof FormData) && {
				'Content-Type': 'application/json',
			}),
	};
	const secrets = [ctx.key, ...inputSecrets];

	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: options.method,
				headers,
				body:
					options.body instanceof FormData
						? options.body
						: options.body === undefined
							? undefined
							: JSON.stringify(options.body),
				redirect: 'error',
				signal: AbortSignal.timeout(options.timeoutMs ?? 60_000),
			});
		} catch {
			throw new Error('PostGridVerify request could not reach the API.');
		}
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (
			!options.singleAttempt &&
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
			if (response.ok)
				throw new Error('PostGridVerify response could not be read.');
		}

		if (response.ok) {
			return {
				status: response.status,
				body,
				secrets,
			};
		}
		const reason = cleanPostGridVerifyError(
			body,
			response.statusText,
			sent,
			secrets,
			undefined,
		);
		throw new ApiError(
			{ method: options.method, url: options.path },
			{
				url: POSTGRIDVERIFY_API_BASE + options.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: reason,
			},
			`PostGridVerify ${response.status}: ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
			{ retryAfter },
		);
	}
}
