import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		422: 'Invalid request',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}

function retryDelayMs(response: Response) {
	const retry = response.headers.get('Retry-After');
	const delay = retry
		? /^\d+$/.test(retry)
			? Number(retry) * 1000
			: Date.parse(retry) - Date.now()
		: NaN;
	const retryAfter = Number.isFinite(delay) ? Math.max(0, delay) : undefined;
	if (response.status !== 429) return retryAfter;

	// Bexio reports seconds remaining. Respect both deadlines to avoid a temporary ban.
	const reset = response.headers.get('RateLimit-Reset');
	if (!reset || !/^\d+$/.test(reset)) return retryAfter;
	const resetMs = Number(reset) * 1000;
	return Number.isFinite(resetMs)
		? Math.max(resetMs, retryAfter ?? 0)
		: retryAfter;
}

// Only the endpoint schema can establish the shape of untrusted vendor JSON.
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return response.ok ? undefined : '';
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
	return response.ok ? JSON.parse(text) : text;
}
type KeyScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: { get_api_key(): Promise<string | null | undefined> };
};

export async function resolveApiKey(ctx: KeyScope, configured?: string) {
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
			? configured
			: undefined);
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('bexio', 'api_key');
	return key;
}

export type RequestArgs = Record<
	string,
	string | number | boolean | undefined | null
>;
export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	args: RequestArgs,
	payload?: object,
) {
	if (!key?.trim()) throw new AuthMissingError('bexio', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.bexio.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('Authorization', 'Bearer ' + key);
	// Retry refused requests only. A failed connection can mask a completed write.
	if (payload !== undefined) headers.set('Content-Type', 'application/json');
	let remainingWait = 30000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(30000),
				body: JSON.stringify(payload),
			});
		} catch (cause) {
			const error = new Error('Bexio connection failed or timed out');
			if (
				typeof cause === 'object' &&
				cause !== null &&
				'name' in cause &&
				cause.name === 'TimeoutError'
			)
				error.name = 'TimeoutError';
			throw error;
		}
		const body = await read(response).catch(() => undefined);
		const failed =
			body !== null &&
			typeof body === 'object' &&
			('error' in body || ('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error('Bexio API response: ' + diagnosis(response.status));
		if (response.ok) return body;
		const retryAfter = retryDelayMs(response);
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		// Only inspect complete, bounded error bodies. Never retry an exhausted quota.
		if (
			response.status === 429 &&
			attempt < 3 &&
			wait <= remainingWait &&
			typeof body === 'string' &&
			!/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota|insufficient[ _-]?credits/i.test(
				body,
			)
		) {
			remainingWait -= wait;
			await new Promise((resolve) => setTimeout(resolve, wait));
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
			`Bexio ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
