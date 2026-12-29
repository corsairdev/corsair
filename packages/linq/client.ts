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
async function readText(response: Response): Promise<string | undefined> {
	const reader = response.body?.getReader();
	if (!reader) return '';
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
	return Buffer.concat(chunks).toString('utf8');
}

// Any JSON value can arrive over HTTP. Each endpoint checks its own response schema.
function parseJson(text: string | undefined): unknown {
	if (text === undefined) return;
	try {
		return JSON.parse(text);
	} catch {
		// Malformed JSON should fail response validation without exposing vendor text.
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
		throw new AuthMissingError('linq', 'api_key');
	return key;
}

// Validated operations mix scalar filters and differently shaped JSON bodies.
// Their individual Zod input schemas supply the field types before transport.
export type RequestArgs = Record<string, unknown>;
export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('linq', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.linqapp.com/api/partner' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Bearer ' + key);
	if (path.endsWith('/location') && method === 'GET')
		headers.set('Accept', 'application/geo+json');
	const payload = args.body;
	for (const [field, value] of Object.entries(args)) {
		if (
			field === 'body' ||
			path.includes('{' + field + '}') ||
			value === undefined
		)
			continue;
		if (field === 'Idempotency-Key') {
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
			throw new Error('Linq connection failed or timed out');
		}
		let text: string | undefined;
		try {
			text = await readText(response);
		} catch {
			if (response.ok) throw new Error('Linq connection failed or timed out');
			// Preserve HTTP status and Retry-After even when the diagnostic body is incomplete.
		}
		const body = response.ok ? parseJson(text) : text;
		// Linq reports a completed audit with status 'error' as an HTTP success.
		// The audit output schema retains the job status and strips vendor diagnostics.
		const failedAudit =
			path === '/v3/phone_numbers/{phoneNumber}/reputation_audit/{auditId}' &&
			body !== null &&
			typeof body === 'object' &&
			'status' in body &&
			body.status === 'error' &&
			'audit_id' in body &&
			typeof body.audit_id === 'string';
		const failed =
			body !== null &&
			typeof body === 'object' &&
			(('error' in body && !!body.error && !failedAudit) ||
				('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error('Linq API response: ' + diagnosis(response.status));
		if (response.ok && text === '' && [202, 204].includes(response.status))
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
			`Linq ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
