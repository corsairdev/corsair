import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Do not surface error bodies or headers that may echo credentials or personal data.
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
	// A missing body is an empty throttle notice. An interrupted or oversized
	// stream cannot rule out quota exhaustion, so leave it undefined.
	if (!reader) return response.status === 429 ? '' : undefined;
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

export type RequestFields = Record<
	string,
	string | number | boolean | undefined
>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestFields,
) {
	if (!key?.trim()) throw new AuthMissingError('processstreet', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://public-api.process.st' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('X-API-Key', '' + key);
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
			throw new Error('ProcessStreet connection failed or timed out');
		}
		const body =
			response.ok || response.status === 429
				? await read(response).catch(() => undefined)
				: undefined;
		if (!response.ok && response.status !== 429)
			await response.body?.cancel().catch(() => undefined);
		const failed =
			body !== null &&
			typeof body === 'object' &&
			('error' in body || ('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error(
				'ProcessStreet API response: ' + diagnosis(response.status),
			);
		if (!response.ok) {
			const retry = response.headers.get('Retry-After');
			const delay = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now()
				: NaN;
			const reason = diagnosis(response.status);
			// Retry only complete throttle notices that do not report an exhausted quota.
			if (
				response.status === 429 &&
				attempt < 3 &&
				typeof body === 'string' &&
				!/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota[ _-]?(?:exceeded|exhausted)/i.test(
					body,
				)
			) {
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
				`ProcessStreet ${response.status}: ${reason}`,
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
			throw new AuthMissingError('processstreet', 'api_key');
		return key;
	};
}
