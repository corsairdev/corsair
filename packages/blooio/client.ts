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

const messagingCodes = new Set([
	'conversation_awaiting_reply',
	'conversation_streak_limit',
	'conversation_inactive_paused',
	'conversation_content_restricted',
	'safety_account_review',
	'safety_reply_only',
	'safety_new_conversations_paused',
]);

// A messaging restriction needs a change of state, even when the provider
// sends a short Retry-After. Never surface a provider-supplied message.
function restriction(body: string) {
	let code: unknown;
	let decoded = body;
	try {
		const payload: unknown = JSON.parse(body);
		decoded = JSON.stringify(payload);
		if (payload && typeof payload === 'object') {
			const error = 'error' in payload ? payload.error : undefined;
			code =
				error && typeof error === 'object' && 'code' in error
					? error.code
					: 'code' in payload
						? payload.code
						: error;
		}
	} catch {
		// A proxy may return a plain text error.
		code = body.trim();
	}
	if (typeof code === 'string' && /^(conversation_|safety_)/i.test(code)) {
		return messagingCodes.has(code) ? code : 'Messaging restricted';
	}
	if (
		/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota|insufficient[ _-]?credits/i.test(
			decoded,
		)
	) {
		return 'Rate limit or quota exceeded';
	}
	return undefined;
}
// Only the endpoint schema can establish the shape of untrusted vendor JSON.
export async function read(
	response: Response,
	successLimit = 25 * 1024 * 1024,
): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) return response.ok ? undefined : '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = response.ok ? successLimit : 16384;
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
		throw new AuthMissingError('blooio', 'api_key');
	return key;
}

export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	// Each operation validates its own fields. This shared transport accepts
	// path segments, query values and JSON bodies with different shapes.
	args: Record<string, unknown>,
	organizationId?: string | null,
) {
	if (!key?.trim() || /[\r\n\x00]/.test(key))
		throw new AuthMissingError('blooio', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.blooio.com/v4' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', 'Bearer ' + key);
	if (organizationId != null) {
		if (!/^[!-~]+$/.test(organizationId))
			throw new Error('Invalid Blooio organization ID');
		headers.set('X-Organization-Id', organizationId);
	}
	for (const [field, value] of Object.entries(args)) {
		if (
			value === undefined ||
			field === 'body' ||
			path.includes('{' + field + '}')
		)
			continue;
		if (['Idempotency-Key'].includes(field)) {
			headers.set(field, String(value));
			continue;
		}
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
			throw new Error('Blooio connection failed or timed out');
		}
		const body = await read(response).catch(() => {
			// A broken error stream must not mask an HTTP status such as 401 or 429.
			if (response.ok) throw new Error('Blooio connection failed or timed out');
			return undefined;
		});
		if (response.ok) return body;
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const retryAfter = Number.isFinite(delay) ? Math.max(0, delay) : undefined;
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		const blocked =
			(response.status === 429 || response.status === 403) &&
			typeof body === 'string'
				? restriction(body)
				: undefined;
		// Retry only a complete throttle response without a messaging or quota block.
		if (
			response.status === 429 &&
			attempt < 3 &&
			wait <= remainingWait &&
			typeof body === 'string' &&
			!blocked
		) {
			remainingWait -= wait;
			await new Promise((resolve) => setTimeout(resolve, wait));
			continue;
		}
		const reason = blocked ?? diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`Blooio ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
