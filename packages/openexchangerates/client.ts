import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error bodies can be arbitrary JSON, including a scalar or null.
function diagnosis(body: unknown, status: number) {
	const parsed = z
		.object({
			message: z.enum([
				'invalid_app_id',
				'missing_app_id',
				'not_found',
				'not_available',
				'access_restricted',
				'invalid_base',
				'invalid_date_range',
				'invalid_currency',
				'invalid_amount',
				'usage_limit_reached',
			]),
		})
		.safeParse(body);
	if (parsed.success) return parsed.data.message;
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
	method: 'GET',
	path: string,
	// The selected operation already validated its own query or body fields.
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('openexchangerates', 'api_key');
	const resource = path.replace(
		/[{](date|value|from|to)[}]/g,
		(_, field: string) => encodeURIComponent(String(args[field])),
	);
	const url = new URL('https://openexchangerates.org' + resource);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (!path.includes('{' + field + '}') && value !== undefined)
			url.searchParams.set(field, String(value));
	}

	url.searchParams.set('app_id', key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('OpenExchangeRates connection failed or timed out');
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
			`OpenExchangeRates ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return body;
}
