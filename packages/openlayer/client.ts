import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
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
// Only the operation's schema can establish the shape of untrusted response JSON.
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
export type RequestArgs = Record<string, string | number | boolean | undefined>;

export async function send(
	key: string,
	method: 'GET',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('openlayer', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://api.openlayer.com/v1' + resource);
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
			throw new Error('Openlayer connection failed or timed out');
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
					'Openlayer API response: ' + diagnosis(response.status),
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
			`Openlayer ${response.status}: ${reason}`,
			{ retryAfter: delay },
		);
	}
}

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

// Older SDKs can omit the key manager or account selection flag.
type AccountScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null | undefined>;
		get_webhook_id?: () => Promise<string | null | undefined>;
		get_webhook_secret?: () => Promise<string | null | undefined>;
	};
};

export function createKeyBuilder(options: { key?: string }) {
	return async (ctx: AccountScope, source: 'endpoint' | 'webhook') => {
		const local =
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		if (source === 'webhook')
			return (await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? '';
		const saved = await storedValue(() => ctx.keys?.get_api_key?.());
		const allowOption =
			!saved &&
			local &&
			!(await storedValue(() => ctx.keys?.get_webhook_id?.())) &&
			!(await storedValue(() => ctx.keys?.get_webhook_secret?.()));
		const key = saved || (allowOption ? options.key : undefined);
		if (!key || !/^[!-~]+(?: [!-~]+)*$/.test(key))
			throw new AuthMissingError('openlayer', 'api_key');
		return key;
	};
}
