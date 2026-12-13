import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error bodies can be arbitrary JSON, including a scalar or null.
function diagnosis(body: unknown, status: number) {
	const parsed = z
		.object({
			reason: z
				.enum([
					'requests_per_second',
					'broad_boolean_query',
					'wide_or_filter',
					'semantic_search',
					'first_dollar',
					'daily_budget',
					'api_slow',
					'query_timeout',
				])
				.optional(),
			error: z.string().optional(),
		})
		.safeParse(body);
	if (parsed.success) {
		if (parsed.data.reason) return parsed.data.reason;
		if (parsed.data.error === 'Invalid query parameters error.')
			return parsed.data.error;
	}
	return (
		(
			{
				400: 'Invalid request',
				401: 'Invalid credentials',
				403: 'Access denied',
				404: 'Resource not found',
				429: 'Rate limit or quota exceeded',
			} as Record<number, string>
		)[status] ?? 'Unexpected HTTP response'
	);
}
// Both error and success responses pass through here before their schemas are known.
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
// The response shape depends on the operation. Its output schema validates the decoded value.
export async function send(
	key: string,
	method: 'GET' | 'POST',
	path: string,
	// The selected operation already validated its own query or body fields.
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('openalex', 'api_key');
	const url = new URL(
		'https://api.openalex.org' +
			path.replace('{id}', encodeURIComponent(String(args.id))),
	);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (field !== 'id' && value !== undefined)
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
			body: method === 'POST' ? JSON.stringify(args) : undefined,
		});
	} catch {
		throw new Error('OpenAlex connection failed or timed out');
	}
	const body = await read(response).catch(() => undefined);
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
			`OpenAlex ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}
