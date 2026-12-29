import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Decode JSON escapes only within the bounded diagnostic body. Never
// expose the decoded values on an exception or log them.
function reportsQuota(body: string) {
	const exhausted =
		/daily|monthly|per[ _-]?(?:day|month)|(?:day|month)[ _-]?(?:limit|quota)|quota|insufficient[ _-]?credits/i;
	if (exhausted.test(body)) return true;
	try {
		return exhausted.test(JSON.stringify(JSON.parse(body)));
	} catch {
		// Plain-text diagnostics were already checked above.
		return false;
	}
}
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
// Keep transport errors distinct from invalid JSON and preserve provider error statuses.
async function readText(response: Response): Promise<string | undefined> {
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

	return Buffer.concat(chunks).toString('utf8');
}
// Each operation has a different response schema. Only its parser can narrow the JSON.
async function read(response: Response): Promise<unknown> {
	let text: string | undefined;
	try {
		text = await readText(response);
	} catch {
		if (response.ok)
			throw new Error('RedirectPizza connection failed or timed out');
		return;
	}
	if (!response.ok || text === undefined) return text;
	try {
		return JSON.parse(
			text,
			// A JSON reviver visits every scalar, array and object before schema validation.
			(field: string, value: unknown, context?: { source?: string }) => {
				// Raw hit IDs can exceed Number.MAX_SAFE_INTEGER. Preserve their decimal spelling.
				if (
					field === 'id' &&
					typeof value === 'number' &&
					!Number.isSafeInteger(value) &&
					context?.source &&
					/^\d+$/.test(context.source)
				)
					return context.source;
				return value;
			},
		);
	} catch {
		throw new Error('Invalid RedirectPizza response');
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
		throw new AuthMissingError('redirectpizza', 'api_key');
	return key;
}

export type RequestArgs = Record<
	string,
	string | number | boolean | undefined | null
>;
export async function send(
	key: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	args: RequestArgs,
	payload?: object,
) {
	if (!key?.trim()) throw new AuthMissingError('redirectpizza', 'api_key');
	const resource = path.replace(/[{]([a-zA-Z_0-9]+)[}]/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://redirect.pizza/api/v1' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	headers.set('Authorization', 'Bearer ' + key);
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
			throw new Error('RedirectPizza connection failed or timed out');
		}
		if (response.status === 204) return { status: 204 };
		const body = await read(response);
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
			!reportsQuota(body)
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
			`RedirectPizza ${response.status}: ${reason}`,
			{ retryAfter },
		);
	}
}
