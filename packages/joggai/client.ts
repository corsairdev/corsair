import type { KeyBuilderContext } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { JoggAIPluginOptions, joggaiAuthConfig } from './index';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error bodies bypass the success schema, so check their shape before reading a code.
function diagnosis(_body: unknown, status: number) {
	if (_body && typeof _body === 'object' && 'code' in _body) {
		switch (_body.code) {
			case 10104:
				return 'Record not found';
			case 10105:
				return 'Invalid API key';
			case 18020:
				return 'Insufficient credit';
			case 18025:
				return 'Access denied';
			case 40000:
				return 'Invalid request';
			case 50000:
				return 'System error';
		}
	}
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
	if (!key?.trim()) throw new AuthMissingError('joggai', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.jogg.ai' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (!path.includes('{' + field + '}') && value !== undefined)
				url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	let response: Response;
	try {
		headers.set('x-api-key', '' + key);
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
			body: method === 'POST' ? JSON.stringify(args) : undefined,
		});
	} catch {
		throw new Error('JoggAI connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		(('code' in body && body.code !== 0) ||
			('error' in body && Boolean(body.error)) ||
			('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('JoggAI API response: ' + diagnosis(body, response.status));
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
			`JoggAI ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

export async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw new Error('Could not read stored JoggAI credentials');
	}
}

type Context = KeyBuilderContext<JoggAIPluginOptions, typeof joggaiAuthConfig>;
// Older runtimes can omit account selection or individual credential getters.
type KeyScope = Pick<Context, 'tenantId'> & {
	hasExplicitAccount?: boolean;
	keys?: Partial<Pick<Context['keys'], 'get_api_key' | 'get_webhook_secret'>>;
};

export function createKeyBuilder(options: JoggAIPluginOptions) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
		if (source === 'webhook')
			return (await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? '';
		if (source !== 'endpoint') return '';
		const saved = await storedValue(() => ctx.keys?.get_api_key?.());
		// A partially configured account must never inherit the factory API key.
		if (!saved && (await storedValue(() => ctx.keys?.get_webhook_secret?.())))
			throw new AuthMissingError('joggai', 'api_key');
		const key =
			saved ??
			(ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false
				? options.key
				: undefined);
		if (!key || !key.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('joggai', 'api_key');
		return key;
	};
}
