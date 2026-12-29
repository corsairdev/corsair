import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error envelopes vary by failure. Check the nested code before using it.
function diagnosis(body: unknown, status: number) {
	if (
		body &&
		typeof body === 'object' &&
		'error' in body &&
		body.error &&
		typeof body.error === 'object' &&
		'error_code' in body.error
	) {
		switch (body.error.error_code) {
			case 900:
				return 'Invalid API token';
			case 600:
				return 'Invalid audio URL';
			case 500:
				return 'Invalid audio file';
			case 400:
				return 'Audio file too large';
			case 300:
				return 'Fingerprinting failed';
		}
	}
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

export type RequestFields = Record<string, string | undefined>;

export async function send(
	key: string,
	method: 'POST',
	path: string,
	args: RequestFields,
) {
	if (!key?.trim()) throw new AuthMissingError('audd', 'api_key');
	const url = new URL('https://api.audd.io' + path);
	const headers = new Headers({ Accept: 'application/json' });
	const form = new FormData();
	for (const [field, value] of Object.entries(args))
		if (value !== undefined) form.set(field, String(value));
	let response: Response;
	try {
		form.set('api_token', key);
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
			body: form,
		});
	} catch {
		throw new Error('AudD connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		(('error' in body && Boolean(body.error)) ||
			('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('AudD API response: ' + diagnosis(body, response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(body, response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`AudD ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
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
			throw new AuthMissingError('audd', 'api_key');
		return key;
	};
}
