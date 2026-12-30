import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Decode JSON escapes only within the bounded diagnostic body. Never
// expose the decoded values on an exception or log them.
function reportsQuota(body: string) {
	const exhausted =
		/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota|insufficient[ _-]?credits/i;
	if (exhausted.test(body)) return true;
	try {
		return exhausted.test(JSON.stringify(JSON.parse(body)));
	} catch {
		// Plain-text diagnostics were already checked above.
		return false;
	}
}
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
	const bytes = Buffer.concat(chunks);
	if (!response.ok) return bytes.toString('utf8');
	// Malformed JSON reaches the endpoint's response validation. Failures
	// while reading the stream instead propagate to the transport handler.
	try {
		return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
	} catch {
		return undefined;
	}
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
		throw new AuthMissingError('miru', 'api_key');
	return key;
}

export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export async function send(
	key: string,
	method: Method,
	path: string,
	// The transport serves different input shapes. Each endpoint validates
	// its own path fields, query parameters and JSON body before calling send.
	args: Record<string, unknown>,
	receiptStatus?: number,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('miru', 'api_key');
	const resource = path.replace(/\{(\w+)\}/g, (_, field: string) => {
		const segment = String(args[field]);
		if (!segment || segment === '.' || segment === '..')
			throw new Error('Invalid Miru path');
		return encodeURIComponent(segment);
	});
	const url = new URL('https://api.mirurobotics.com/beta' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('X-API-Key', key);
	headers.set('Miru-Version', '2026-11-16.lassen');
	const { body, ...params } = args;
	for (const [field, value] of Object.entries(params)) {
		if (path.includes('{' + field + '}') || value === undefined) continue;
		if (Array.isArray(value)) url.searchParams.set(field, value.join(','));
		else url.searchParams.set(field, String(value));
	}
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let remainingWait = 30000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(30000),
				body: JSON.stringify(body),
			});
		} catch {
			throw new Error('Miru connection failed or timed out');
		}
		if (response.ok && receiptStatus !== undefined) {
			if (response.status !== receiptStatus)
				throw new Error('Invalid Miru response status');
			await response.body?.cancel();
			return { status: response.status };
		}
		const result = await read(response).catch(() => {
			if (response.ok) throw new Error('Miru connection failed or timed out');
			// Keep HTTP status and Retry-After when diagnostics are unreadable.
			// Without the error body we cannot safely retry a quota response.
			return undefined;
		});
		const failed =
			result !== null &&
			typeof result === 'object' &&
			('error' in result || ('success' in result && result.success === false));
		if (response.ok && failed)
			throw new Error('Miru API response: ' + diagnosis(response.status));
		if (response.ok) return result;
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const retryAfter = Number.isFinite(delay) ? Math.max(0, delay) : undefined;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		// Only inspect complete, bounded error bodies. Never retry an exhausted quota.
		if (
			response.status === 429 &&
			attempt < 3 &&
			wait <= remainingWait &&
			typeof result === 'string' &&
			!reportsQuota(result)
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
			`Miru ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
