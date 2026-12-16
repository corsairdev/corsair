import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { MailSlurpPluginOptions, mailslurpAuthConfig } from './index';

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
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('mailslurp', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.mailslurp.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (!path.includes('{' + field + '}') && value !== undefined)
				url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('x-api-key', '' + key);
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(method === 'POST' ? 150000 : 30000),
				body: method === 'POST' ? JSON.stringify(args) : undefined,
			});
		} catch {
			throw new Error('MailSlurp connection failed or timed out');
		}
		const body = await read(response).catch(() => undefined);
		const failed =
			body !== null &&
			typeof body === 'object' &&
			(('error' in body && Boolean(body.error)) ||
				('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error('MailSlurp API response: ' + diagnosis(response.status));
		if (!response.ok) {
			const retry = response.headers.get('Retry-After');
			const delay = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now()
				: NaN;
			const reason = diagnosis(response.status);
			// Retry explicit throttling only. Never replay an ambiguous connection failure.
			if (method === 'GET' && response.status === 429 && attempt < 3) {
				const wait = Number.isFinite(delay)
					? Math.max(0, delay)
					: 1000 * 2 ** attempt;
				if (wait <= 30000) {
					await new Promise((resolve) => setTimeout(resolve, wait));
					continue;
				}
			}
			throw new ApiError(
				{ method, url: path },
				{
					url: path,
					ok: false,
					status: response.status,
					statusText: reason,
					body: { error: reason },
				},
				`MailSlurp ${response.status}: ${reason}`,
				{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
			);
		}
		return body;
	}
}

type Context = KeyBuilderContext<
	MailSlurpPluginOptions,
	typeof mailslurpAuthConfig
>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<Pick<Context['keys'], 'get_api_key'>>;
};

export function createKeyBuilder(options: MailSlurpPluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		if (source === 'webhook') {
			try {
				return (await ctx.keys?.get_api_key?.()) ?? '';
			} catch {
				return '';
			}
		}
		if (source !== 'endpoint') return '';
		let saved: string | null | undefined;
		try {
			saved = await ctx.keys?.get_api_key?.();
		} catch (error) {
			if (!(error instanceof Error && /no dek found/i.test(error.message)))
				throw error;
		}
		// Older SDKs cannot confirm that an unnamed account wasn't selected.
		const key =
			saved ||
			(ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false
				? options.key
				: undefined);
		if (!key?.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('mailslurp', 'api_key');
		return key;
	};
}
