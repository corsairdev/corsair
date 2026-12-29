import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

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
	if (!response.ok) return text;
	// Malformed JSON reaches the endpoint's response validation. Failures
	// while reading the stream instead propagate to the transport handler.
	try {
		// The reviver's source is the exact numeric token, before conversion
		// to a double. Never return a silently rounded Appwrite BigInt.
		return JSON.parse(
			text,
			(_key: string, value: unknown, context?: { source?: string }) => {
				if (
					typeof value !== 'number' ||
					!Number.isInteger(value) ||
					Number.isSafeInteger(value)
				)
					return value;
				if (!context?.source)
					throw new Error('Exact integer decoding unavailable');
				return /^-?\d+$/.test(context.source) ? context.source : value;
			},
		);
	} catch {
		return undefined;
	}
}

type KeyScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key(): Promise<string | null | undefined>;
		get_region?(): Promise<string | null | undefined>;
		get_project_id?(): Promise<string | null | undefined>;
	};
};
const credentials = z.object({
	key: z.string().regex(/^[!-~]+$/),
	region: z.string().regex(/^[a-z][a-z0-9-]{1,20}$/),
	projectId: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,35}$/),
});
// Resolve all three fields from one account. A partially configured account
// must never borrow a project or API key from the plugin's default options.
export async function resolveApiKey(
	ctx: KeyScope,
	configured: { key?: string; region?: string; projectId?: string },
) {
	let saved:
		| { key?: string | null; region?: string | null; projectId?: string | null }
		| undefined;
	try {
		saved = {
			key: await ctx.keys?.get_api_key?.(),
			region: await ctx.keys?.get_region?.(),
			projectId: await ctx.keys?.get_project_id?.(),
		};
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
	const fallback =
		ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
	const source =
		saved && (saved.key || saved.region || saved.projectId)
			? saved
			: fallback
				? configured
				: undefined;
	const result = credentials.safeParse(source);
	if (!result.success) throw new AuthMissingError('appwrite', 'api_key');
	return JSON.stringify(result.data);
}

// Only the two BigInt column routes take decimal strings as JSON integers.
// Their bodies are flat. Encode the validated integer fields separately so
// even runtimes without JSON.rawJSON preserve all 64 bits. The remaining
// provider-specific values have already passed their endpoint schemas.
function encodeBody(path: string, body: unknown) {
	if (
		!body ||
		typeof body !== 'object' ||
		!(
			path.endsWith('/columns/bigint') || path.endsWith('/columns/bigint/{key}')
		)
	)
		return JSON.stringify(body);
	const fields = Object.entries(body)
		.filter(([, value]) => value !== undefined)
		.map(([name, value]) => {
			const raw =
				typeof value === 'string' &&
				(name === 'min' || name === 'max' || name === 'default')
					? BigInt(value).toString()
					: JSON.stringify(value);
			return JSON.stringify(name) + ':' + raw;
		});
	return '{' + fields.join(',') + '}';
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
		throw new AuthMissingError('appwrite', 'api_key');
	// Hooks may replace credentials with arbitrary JSON. Validate the complete
	// account tuple below before using a region or setting request headers.
	let decoded: unknown;
	try {
		decoded = JSON.parse(key);
	} catch {
		throw new AuthMissingError('appwrite', 'api_key');
	}
	const auth = credentials.safeParse(decoded);
	if (!auth.success) throw new AuthMissingError('appwrite', 'api_key');
	const resource = path.replace(/\{(\w+)\}/g, (_, field: string) => {
		const segment = String(args[field]);
		if (!segment || segment === '.' || segment === '..')
			throw new Error('Invalid Appwrite path');
		return encodeURIComponent(segment);
	});
	const url = new URL(
		'https://' + auth.data.region + '.cloud.appwrite.io/v1' + resource,
	);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('X-Appwrite-Key', auth.data.key);
	headers.set('X-Appwrite-Project', auth.data.projectId);
	const { body, ...params } = args;
	for (const [field, value] of Object.entries(params)) {
		if (path.includes('{' + field + '}') || value === undefined) continue;
		if (Array.isArray(value))
			value.forEach((item, index) =>
				url.searchParams.append(field + '[' + index + ']', String(item)),
			);
		else url.searchParams.set(field, String(value));
	}
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const encoded = encodeBody(path, body);
	let remainingWait = 30000;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(30000),
				body: encoded,
			});
		} catch {
			throw new Error('Appwrite connection failed or timed out');
		}
		if (response.ok && receiptStatus !== undefined) {
			// Do not let stream cleanup mask an unexpected HTTP status.
			await response.body?.cancel().catch(() => undefined);
			if (response.status !== receiptStatus)
				throw new Error('Invalid Appwrite response status');
			return { status: response.status };
		}
		const result = await read(response).catch(() => {
			if (response.ok)
				throw new Error('Appwrite connection failed or timed out');
			// Keep HTTP status and Retry-After when diagnostics are unreadable.
			// Without the error body we cannot safely retry a quota response.
			return undefined;
		});
		// Appwrite rows may have application columns named error or success.
		// Interpret HTTP status and let the resource schema validate a successful body.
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
			!/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota|insufficient[ _-]?credits/i.test(
				result,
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
			`Appwrite ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
