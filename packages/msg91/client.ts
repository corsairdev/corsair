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
const emptyBody = Symbol('empty body');
async function read(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return response.ok ? emptyBody : '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? 25 * 1024 * 1024 : 16384;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			return undefined;
		}
		chunks.push(value);
	}
	const text = Buffer.concat(chunks).toString('utf8');
	if (!response.ok) return text;
	try {
		if (text.length === 0) return emptyBody;
		return JSON.parse(text);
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
		throw new AuthMissingError('msg91', 'api_key');
	return key;
}

export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	// Each operation validates its own fields. This shared transport accepts
	// path segments, query values and JSON bodies with different shapes.
	args: Record<string, unknown>,
	emptyStatus?: number,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('msg91', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL(
		resource.startsWith('/apiHost/')
			? 'https://api.msg91.com' + resource.slice(8)
			: 'https://control.msg91.com' + resource,
	);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('authkey', key);
	for (const [field, value] of Object.entries(args)) {
		if (
			value === undefined ||
			field === 'body' ||
			path.includes('{' + field + '}')
		)
			continue;

		if (Array.isArray(value)) {
			url.searchParams.set(field, value.join(','));
		} else url.searchParams.set(field, String(value));
	}
	const payload = args.body;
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
			throw new Error('MSG91 connection failed or timed out');
		}
		const body = await read(response).catch(() => {
			// A broken error stream must not mask an HTTP status such as 401 or 429.
			if (response.ok) throw new Error('MSG91 connection failed or timed out');
			return undefined;
		});
		if (response.ok) {
			if (emptyStatus !== undefined && body === emptyBody) {
				if (response.status !== emptyStatus)
					throw new Error('Unexpected MSG91 response status');
				return { status: emptyStatus };
			}
			if (
				body &&
				typeof body === 'object' &&
				(('hasError' in body && body.hasError === true) ||
					('success' in body && body.success === false) ||
					('status' in body && body.status === 'error') ||
					('type' in body && body.type === 'error'))
			) {
				throw new Error('MSG91 rejected the request');
			}
			return body;
		}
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
			`MSG91 ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
