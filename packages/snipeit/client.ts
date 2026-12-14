import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { SnipeITPluginOptions, snipeitAuthConfig } from './index';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
export type RequestArgs = Record<string, string | number | boolean | undefined>;

// The transport can receive any JSON value. Only the caller knows the response schema.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	// An absent body is a complete empty response. An interrupted or oversized
	// body remains undefined, so a quota notice cannot be ruled out.
	if (!reader) return response.ok ? undefined : '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 25 * 1024 * 1024 : 16384;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			void reader.cancel().catch(() => undefined);
			return;
		}
		chunks.push(value);
	}
	const text = Buffer.concat(chunks).toString('utf8');
	return response.ok ? JSON.parse(text) : text;
}

// The provider may return a JSON error code or a plain-text quota notice.
// Only inspect the bounded body locally. Never expose it in an ApiError.
function exhaustedQuota(body: string) {
	return /daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota[ _-]?(?:exceeded|exhausted)|insufficient[ _-]?credits/i.test(
		body,
	);
}

function retryAfter(response: Response) {
	const value = response.headers.get('Retry-After');
	if (!value) return;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	const { token, subdomain } = z
		.object({ token: z.string(), subdomain: z.string() })
		.parse(JSON.parse(key));
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = hostedUrl(subdomain, resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('Authorization', 'Bearer ' + token);
	headers.set('Content-Type', 'application/json');
	headers.set('User-Agent', 'Corsair Snipe-IT integration');
	// These endpoints are GET-only. Keep retries here so the error handler
	// never starts a second retry loop or retries an exhausted quota.
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(30000),
			});
		} catch {
			throw new Error('SnipeIT connection failed or timed out');
		}
		const body = await read(response).catch(() => undefined);
		if (response.ok) {
			const failed =
				body !== null &&
				typeof body === 'object' &&
				(('error' in body && body.error != null && body.error !== false) ||
					('success' in body && body.success === false) ||
					('status' in body && body.status === 'error'));
			if (failed)
				throw new Error('SnipeIT API response: ' + diagnosis(response.status));
			return body;
		}
		const delay = retryAfter(response);
		// Return long waits to the caller instead of retrying before the deadline.
		if (
			response.status === 429 &&
			attempt < 3 &&
			(delay === undefined || delay <= 30000) &&
			typeof body === 'string' &&
			!exhaustedQuota(body)
		) {
			await new Promise((resolve) =>
				setTimeout(resolve, delay ?? 1000 * 2 ** attempt),
			);
			continue;
		}
		const reason = diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`SnipeIT ${response.status}: ${reason}`,
			{ retryAfter: delay },
		);
	}
}

function hostedUrl(subdomain: string, path: string) {
	if (
		typeof subdomain !== 'string' ||
		!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(subdomain)
	)
		throw new Error('Invalid Snipe-IT subdomain');
	return new URL('https://' + subdomain + '.snipe-it.io/api/v1' + path);
}

type Context = KeyBuilderContext<
	SnipeITPluginOptions,
	typeof snipeitAuthConfig
>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<Pick<Context['keys'], 'get_api_key' | 'get_subdomain'>>;
};

export function createKeyBuilder(options: SnipeITPluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';

		// Concurrent getters share the key manager's in-flight account read.
		const [saved, setting] = await Promise.all([
			storedValue(() => ctx.keys?.get_api_key?.()),
			storedValue(() => ctx.keys?.get_subdomain?.()),
		]);
		const local =
			!saved &&
			!setting &&
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		const token = local ? options.key : saved;
		const subdomain = local ? options.subdomain : setting;
		if (
			!token ||
			!/^[!-~]+(?: [!-~]+)*$/.test(token) ||
			!subdomain ||
			!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(subdomain)
		)
			throw new AuthMissingError('snipeit', 'api_key');
		return JSON.stringify({ token, subdomain });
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
