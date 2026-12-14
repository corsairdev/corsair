import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const messages: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return messages[status] ?? 'Unexpected HTTP response';
}

// JSON.parse accepts arbitrary JSON. Only the operation’s output schema can
// establish the response shape.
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
	const text = Buffer.concat(chunks).toString('utf8');
	if (!response.ok) return text;
	try {
		return JSON.parse(text);
	} catch {
		return;
	}
}

// Operations accept different JSON fields, including nested values. Each input
// schema validates its fields before the transport serializes them.
export type RequestFields = Record<string, unknown>;

export async function send(
	key: string,
	method: 'GET' | 'POST',
	path: string,
	args: RequestFields,
) {
	if (!key?.trim()) throw new AuthMissingError('docamatic', 'api_key');
	const url = new URL('https://docamatic.com' + path);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (value !== undefined) url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('Authorization', 'Bearer ' + key);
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
			throw new Error('Docamatic connection failed or timed out');
		}
		const body = await read(response).catch(() => {
			if (response.ok)
				throw new Error('Docamatic connection failed or timed out');
			// A failed diagnostic read must not hide the HTTP status or Retry-After.
			return undefined;
		});
		const failed =
			body !== null &&
			typeof body === 'object' &&
			(('error' in body && Boolean(body.error)) ||
				('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error('Docamatic API response: ' + diagnosis(response.status));
		if (!response.ok) {
			const retry = response.headers.get('Retry-After');
			const delay = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now()
				: NaN;
			// Retry one short read throttle. Never replay a submission or a quota error.
			if (
				method === 'GET' &&
				attempt === 0 &&
				response.status === 429 &&
				typeof body === 'string' &&
				!/quota|daily|monthly|exhausted|credits|per day|per month/i.test(
					body,
				) &&
				(retry === null || (Number.isFinite(delay) && delay <= 5000))
			) {
				await new Promise((resolve) =>
					setTimeout(resolve, retry === null ? 1000 : Math.max(0, delay)),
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
				`Docamatic ${response.status}: ${reason}`,
				{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
			);
		}
		return body;
	}
}

// Older SDKs may omit the account flag or the key manager entirely.
type KeyScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null>;
	};
};

export function createKeyBuilder(options: { key?: string }) {
	return async (ctx: KeyScope, source: 'endpoint' | 'webhook') => {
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
			throw new AuthMissingError('docamatic', 'api_key');
		return key;
	};
}
