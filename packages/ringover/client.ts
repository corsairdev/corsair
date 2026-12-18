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
		throw new AuthMissingError('ringover', 'api_key');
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
		throw new AuthMissingError('ringover', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const parsed = z
		.object({ region: z.enum(['us', 'eu']), apiKey: z.string().min(1) })
		.safeParse(JSON.parse(key));
	if (!parsed.success) throw new AuthMissingError('ringover', 'api_key');
	const url = new URL(
		(parsed.data.region === 'us'
			? 'https://public-api-us.ringover.com/v2'
			: 'https://public-api.ringover.com/v2') + resource,
	);
	const headers = new Headers({ Accept: 'application/json' });
	headers.set('Authorization', parsed.data.apiKey);
	for (const [field, value] of Object.entries(args)) {
		if (
			value === undefined ||
			field === 'body' ||
			path.includes('{' + field + '}')
		)
			continue;

		if (Array.isArray(value)) {
			for (const item of value) url.searchParams.append(field, String(item));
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
			throw new Error('Ringover connection failed or timed out');
		}
		const body = await read(response).catch(() => {
			// A broken error stream must not mask an HTTP status such as 401 or 429.
			if (response.ok)
				throw new Error('Ringover connection failed or timed out');
			return undefined;
		});
		if (response.ok) {
			if (
				method === 'GET' &&
				path === '/campaigns/call/{campaignscalllistuuid}' &&
				response.status === 201
			)
				return { status: 201 };
			if (emptyStatus !== undefined) {
				if (response.status !== emptyStatus)
					throw new Error('Unexpected Ringover response status');
				return { status: emptyStatus };
			}
			return response.status === 204 ? { status: 204 } : body;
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
			`Ringover ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
