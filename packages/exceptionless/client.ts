import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
const diagnostics: Partial<Record<number, string>> = {
	400: 'Invalid request',
	401: 'Invalid credentials',
	403: 'Access denied',
	404: 'Resource not found',
	429: 'Rate limit or quota exceeded',
};
function diagnosis(status: number) {
	return diagnostics[status] ?? 'Unexpected HTTP response';
}

// Errors carry raw text. Success JSON has no trusted shape until the endpoint schema parses it.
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
type AccountScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: { get_api_key: () => Promise<string | null> };
};

export async function resolveApiKey(ctx: AccountScope, configuredKey?: string) {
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
		(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
			? configuredKey
			: undefined);
	if (!key || !/^[\x21-\x7e]+(?: [\x21-\x7e]+)*$/.test(key))
		throw new AuthMissingError('exceptionless', 'api_key');
	return key;
}

export type RequestArgs = Record<string, string | number | boolean | undefined>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('exceptionless', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.exceptionless.io' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('Authorization', 'Bearer ' + key);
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
			throw new Error('Exceptionless connection failed or timed out');
		}
		const body = await read(response).catch(() => undefined);
		if (response.ok) {
			const failed =
				body !== null &&
				typeof body === 'object' &&
				(('error' in body && body.error != null && body.error !== false) ||
					('success' in body && body.success === false));
			if (failed)
				throw new Error(
					'Exceptionless API response: ' + diagnosis(response.status),
				);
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
			`Exceptionless ${response.status}: ${reason}`,
			{ retryAfter: delay },
		);
	}
}
