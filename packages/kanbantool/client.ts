import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Do not surface error bodies or headers that may echo credentials or personal data.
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
async function readText(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;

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
export type RequestArgs = Record<string, string | number | undefined>;

export async function send(
	credentials: string,
	method: 'GET' | 'POST',
	path: string,
	args: RequestArgs,
) {
	const { key, subdomain } = z
		.object({ key: z.string(), subdomain: z.string() })
		.parse(JSON.parse(credentials));
	if (
		!key?.trim() ||
		!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
	)
		throw new AuthMissingError('kanbantool', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://' + subdomain + '.kanbantool.com' + resource);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (!path.includes('{' + field + '}') && value !== undefined)
				url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('Authorization', 'Bearer ' + key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
			body:
				method === 'POST'
					? JSON.stringify(
							path.includes('{taskId}') ? { content: args.content } : args,
						)
					: undefined,
		});
	} catch {
		throw new Error('KanbanTool connection failed or timed out');
	}
	const raw =
		response.ok || response.status === 429
			? await readText(response, response.ok ? 25 * 1024 * 1024 : 16384).catch(
					() => undefined,
				)
			: undefined;
	if (!response.ok && response.status !== 429)
		await response.body?.cancel().catch(() => undefined);
	// Parsed JSON may be an error envelope or any of the operation-specific results.
	let body: unknown;
	if (response.ok && raw) {
		try {
			body = JSON.parse(raw);
		} catch {
			throw new Error('Invalid Kanban Tool response');
		}
	}
	const failed =
		body !== null &&
		typeof body === 'object' &&
		('error' in body || ('success' in body && body.success === false));
	if (response.ok && failed)
		throw new Error('KanbanTool API response: ' + diagnosis(response.status));
	if (!response.ok) {
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		// Only retry confirmed rate limits. Do not expose the vendor message.
		const transient =
			response.status === 429 &&
			raw !== undefined &&
			!/daily|monthly|per[ _-]?(day|month)|quota|exhausted/i.test(raw);
		const reason = transient
			? 'Temporary rate limit'
			: diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`KanbanTool ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}

// Older SDKs can omit the key manager or account selection flag.
type AccountScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null | undefined>;
		get_subdomain?: () => Promise<string | null | undefined>;
	};
};

export function createKeyBuilder(options: {
	key?: string;
	subdomain?: string;
}) {
	return async (ctx: AccountScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';

		async function stored(
			get: () => Promise<string | null | undefined> | undefined,
		) {
			try {
				return await get();
			} catch (error) {
				if (error instanceof Error && /no dek found/i.test(error.message))
					return undefined;
				throw error;
			}
		}
		const token = await stored(() => ctx.keys?.get_api_key?.());
		const domain = await stored(() => ctx.keys?.get_subdomain?.());
		const local =
			!token &&
			!domain &&
			ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false;
		const key = local ? options.key : token;
		const subdomain = local ? options.subdomain : domain;
		if (
			!key?.trim() ||
			/[\r\n\x00]/.test(key) ||
			!subdomain ||
			!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
		)
			throw new AuthMissingError('kanbantool', 'api_key');
		return JSON.stringify({ key, subdomain });
	};
}
