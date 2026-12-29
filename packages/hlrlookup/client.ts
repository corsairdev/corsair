import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { HLRLookupPluginOptions, hlrlookupAuthConfig } from './index';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error bodies bypass the success schema, so check their shape before reading a code.
function diagnosis(body: unknown, status: number) {
	const known = z
		.object({ error: z.enum(['UNAUTHORIZED', 'BAD_REQUEST']) })
		.safeParse(body);
	if (known.success) return known.data.error;
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
// The transport can receive any JSON value. Only the caller knows the response schema.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 25 * 1024 * 1024 : 16384;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export async function send(
	key: string,
	method: 'GET' | 'POST',
	path: string,
	// Each endpoint validates its own fields, including nested request bodies. The transport only serializes them.
	args: Record<string, unknown>,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('hlrlookup', 'api_key');
	const url = new URL('https://api.hlrlookup.com' + path);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (value !== undefined) url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	let response: Response;
	try {
		const { api_key, api_secret } = z
			.object({ api_key: z.string().min(1), api_secret: z.string().min(1) })
			.parse(JSON.parse(key));
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(180000),
			body:
				method === 'POST'
					? JSON.stringify({ ...args, api_key, api_secret })
					: undefined,
		});
	} catch {
		throw new Error('HLRLookup connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error(
			'HLRLookup API response: ' + diagnosis(body, response.status),
		);
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(body, response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`HLRLookup ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

type Context = KeyBuilderContext<
	HLRLookupPluginOptions,
	typeof hlrlookupAuthConfig
>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<Pick<Context['keys'], 'get_api_key' | 'get_api_secret'>>;
};

export function createKeyBuilder(options: HLRLookupPluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';

		const [storedKey, storedSecret] = await Promise.all([
			storedValue(() => ctx.keys?.get_api_key?.()),
			storedValue(() => ctx.keys?.get_api_secret?.()),
		]);
		const fallback =
			!storedKey &&
			!storedSecret &&
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		const key = fallback ? options.key : storedKey;
		const secret = fallback ? options.secret : storedSecret;
		if (!key?.trim() || !secret?.trim() || /[\r\n\x00]/.test(key + secret))
			throw new AuthMissingError('hlrlookup', 'api_key');
		return JSON.stringify({ api_key: key, api_secret: secret });
	};
}

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}
