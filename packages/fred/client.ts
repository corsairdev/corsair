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

// JSON can be any value, including an error envelope. Only the endpoint schema
// can establish the success shape after the transport checks.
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
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('fred', 'api_key');
	return key;
}

export type RequestArgs = Record<string, string | number | boolean | undefined>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('fred', 'api_key');
	const url = new URL('https://api.stlouisfed.org' + path);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (value !== undefined) url.searchParams.set(field, String(value));
	}

	url.searchParams.set('api_key', key);
	url.searchParams.set('file_type', 'json');
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('FRED connection failed or timed out');
	}
	if (!response.ok) {
		// Only status and Retry-After are needed. The body may stall or echo the URL.
		void response.body?.cancel().catch(() => undefined);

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
			`FRED ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	const body = await read(response).catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (failed)
		throw new Error('FRED API response: ' + diagnosis(response.status));
	return body;
}
