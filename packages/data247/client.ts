import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error envelopes need their own validation because they can differ from successful results.
function diagnosis(body: unknown, status: number) {
	const result = z
		.object({
			response: z.object({
				status: z.enum([
					'D247_INVALID_CREDENTIALS',
					'D247_INVALID_API_KEY',
					'D247_INVALID_SRC_IP',
					'D247_ACCOUNT_INACTIVE',
					'D247_INSUFFICIENT_FUNDS',
					'D247_MISSING_REQUIRED_PARAMS',
					'D247_PROCESSING_ERROR',
					'D247_INVALID_API',
					'D247_NO_DATA_FOUND',
					'D247_MISSING_PHONE_NUM',
				]),
			}),
		})
		.safeParse(body);
	if (result.success) return result.data.response.status;
	const messages: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return messages[status] ?? 'Unexpected HTTP response';
}
// Only the operation's schema can establish the shape of untrusted response JSON.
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
export type RequestArgs = Record<string, string | undefined>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('data247', 'api_key');
	const url = new URL('https://api.data247.com' + path);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (value !== undefined) url.searchParams.set(field, String(value));
	}

	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			url.searchParams.set('key', key);
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(60000),
			});
		} catch {
			throw new Error('Data247 connection failed or timed out');
		}
		const body = await read(response).catch(() => undefined);
		const failed =
			body !== null &&
			typeof body === 'object' &&
			('error' in body || ('success' in body && body.success === false));
		const envelope = z
			.object({ response: z.object({ status: z.string() }) })
			.safeParse(body);
		if (
			response.ok &&
			(failed || (envelope.success && envelope.data.response.status !== 'OK'))
		)
			throw new Error(
				'Data247 API response: ' + diagnosis(body, response.status),
			);
		if (!response.ok) {
			const retry = response.headers.get('Retry-After');
			const delay = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now()
				: NaN;
			const reason = diagnosis(body, response.status);
			// Retry explicit throttling only. Never replay an ambiguous connection failure.
			if (response.status === 429 && attempt < 3) {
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
				`Data247 ${response.status}: ${reason}`,
				{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
			);
		}
		return body;
	}
}

// Older SDKs can omit the key manager or account selection flag.
type AccountScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null | undefined>;
	};
};

export function createKeyBuilder(options: { key?: string }) {
	return async (ctx: AccountScope, source: 'endpoint' | 'webhook') => {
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
			throw new AuthMissingError('data247', 'api_key');
		return key;
	};
}
