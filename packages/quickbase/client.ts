import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { QuickbasePluginOptions, quickbaseAuthConfig } from './index';

// Do not surface error bodies or headers that may echo credentials or personal data.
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
// The transport can receive any JSON value. Only the caller knows the response schema.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = 25 * 1024 * 1024;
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
	credentials: string,
	method: 'GET' | 'POST',
	path: string,
	// Each endpoint validates its own fields, including nested request bodies. The transport only serializes them.
	args: Record<string, unknown>,
) {
	const { key, subdomain } = z
		.object({ key: z.string(), subdomain: z.string() })
		.parse(JSON.parse(credentials));
	if (
		!key?.trim() ||
		!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
	)
		throw new AuthMissingError('quickbase', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.quickbase.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (!path.includes('{' + field + '}') && value !== undefined)
				url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('Authorization', 'QB-USER-TOKEN ' + key);
	headers.set('QB-Realm-Hostname', subdomain + '.quickbase.com');
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
			body: method === 'POST' ? JSON.stringify(args) : undefined,
		});
	} catch {
		throw new Error('Quickbase connection failed or timed out');
	}
	const body = response.ok
		? await read(response).catch(() => undefined)
		: undefined;
	if (!response.ok) await response.body?.cancel().catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('Quickbase API response: ' + diagnosis(response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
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
			`Quickbase ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

type Context = KeyBuilderContext<
	QuickbasePluginOptions,
	typeof quickbaseAuthConfig
>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<Pick<Context['keys'], 'get_api_key' | 'get_subdomain'>>;
};

export function createKeyBuilder(options: QuickbasePluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';

		async function stored(
			get: () => Promise<string | null | undefined> | undefined,
		) {
			try {
				return await get();
			} catch (error) {
				if (error instanceof Error && /no dek found/i.test(error.message))
					return undefined;
				throw error;
			}
		}
		const token = await stored(() => ctx.keys?.get_api_key?.());
		const domain = await stored(() => ctx.keys?.get_subdomain?.());
		const local =
			!token &&
			!domain &&
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		const key = local ? options.key : token;
		const subdomain = local ? options.subdomain : domain;
		if (
			!key?.trim() ||
			/[\r\n\x00]/.test(key) ||
			!subdomain ||
			!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
		)
			throw new AuthMissingError('quickbase', 'api_key');
		return JSON.stringify({ key, subdomain });
	};
}
