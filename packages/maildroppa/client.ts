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
		throw new AuthMissingError('maildroppa', 'api_key');
	return key;
}

export type RequestArgs = Record<string, unknown>;
export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('maildroppa', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.maildroppa.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('X-API-Key', key);
	if (path === '/subscribers/{subscriberId}/data' && method === 'GET')
		headers.set('Accept', 'application/vnd.maildroppa.subscriber-data+json');
	const payload = args.body;
	for (const [field, value] of Object.entries(args)) {
		if (
			field === 'body' ||
			path.includes('{' + field + '}') ||
			value === undefined
		)
			continue;
		if (field === 'If-Match') {
			headers.set(field, String(value));
			continue;
		}
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(field, String(item));
	}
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
		} catch {
			throw new Error('Maildroppa connection failed or timed out');
		}
		const body = await read(response).catch(() => undefined);
		const failed =
			body !== null &&
			typeof body === 'object' &&
			(('error' in body && !!body.error) ||
				('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error('Maildroppa API response: ' + diagnosis(response.status));
		if (
			response.ok &&
			method === 'GET' &&
			path === '/subscribers/{subscriberId}/data'
		)
			return { data: body, etag: response.headers.get('ETag') };
		if (
			response.ok &&
			response.body === null &&
			[202, 204].includes(response.status)
		)
			return { status: response.status };
		if (response.ok) return body;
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
			`Maildroppa ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
