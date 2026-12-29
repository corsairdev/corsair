import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
// Keep a local size failure distinct from an unreadable or malformed body.
const oversizedPdf = Symbol('oversized PDF');

function isPdf(response: Response) {
	return (
		response.headers
			.get('content-type')
			?.split(';')[0]
			?.trim()
			.toLowerCase() === 'application/pdf'
	);
}

// The response is untrusted until the operation's output schema validates it.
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
			// A failed cancellation must not expose transport details or mask the limit.
			void reader.cancel().catch(() => undefined);
			return response.ok && isPdf(response) ? oversizedPdf : undefined;
		}
		chunks.push(value);
	}
	const data = Buffer.concat(chunks);
	if (response.ok && isPdf(response)) {
		if (!data.subarray(0, 5).equals(Buffer.from('%PDF-'))) return;
		return { base64: data.toString('base64') };
	}
	return JSON.parse(data.toString('utf8'));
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
		throw new AuthMissingError('eledopdf', 'api_key');
	return key;
}

export type RequestArgs = Record<string, z.core.util.JSONType | undefined>;

export async function send(
	key: string,
	method: 'GET' | 'POST',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('eledopdf', 'api_key');
	const resource = path
		.replace(
			'/{template_version}',
			args.template_version === undefined ? '' : '/{template_version}',
		)
		.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
			encodeURIComponent(String(args[field])),
		);
	const url = new URL('https://eledo.online' + resource);
	const headers = new Headers({
		Accept: path.endsWith('/Generate') ? 'application/pdf' : 'application/json',
	});
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (!path.includes('{' + field + '}') && value !== undefined)
				url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('Api-Key', '' + key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(method === 'POST' ? 150000 : 30000),
			body: method === 'POST' ? JSON.stringify(args) : undefined,
		});
	} catch {
		throw new Error('Eledo connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
	if (body === oversizedPdf)
		throw new Error(
			'Eledo PDF exceeds the 25 MiB download limit. Generation may already have used quota.',
		);
	const failed =
		body !== null &&
		typeof body === 'object' &&
		(('error' in body && Boolean(body.error)) ||
			('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('Eledo API response: ' + diagnosis(response.status));
	if (!response.ok) {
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
			`Eledo ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	if (path.endsWith('/Generate') && !isPdf(response))
		throw new Error('Invalid Eledo PDF response');
	return body;
}
