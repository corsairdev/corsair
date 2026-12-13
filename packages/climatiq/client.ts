import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// Error bodies can be arbitrary JSON, including a scalar or null.
function diagnosis(body: unknown, status: number) {
	const parsed = z
		.object({
			error_code: z.enum([
				'invalid_unit_type_supplied',
				'no_emission_factors_found',
				'invalid_input',
				'rate_limit_exceeded',
				'temporarily_rate_limited',
				'quota_exceeded',
				'invalid_request',
			]),
		})
		.safeParse(body);
	if (parsed.success) return parsed.data.error_code;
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
	if (!key?.trim()) throw new AuthMissingError('climatiq', 'api_key');
	const url = new URL('https://api.climatiq.io' + path);
	const headers = new Headers({ Accept: 'application/json' });
	if (method === 'GET') {
		for (const [field, value] of Object.entries(args)) {
			if (value !== undefined) url.searchParams.set(field, String(value));
		}
	} else headers.set('Content-Type', 'application/json');
	headers.set('Authorization', 'Bearer ' + key);
	for (let attempt = 0; ; attempt++) {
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
			throw new Error('Climatiq connection failed or timed out');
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
			// Only the explicit transient error can be retried. A project quota may last a month.
			if (
				attempt === 0 &&
				response.status === 429 &&
				reason === 'temporarily_rate_limited'
			) {
				const wait = retry === null ? 1000 : delay;
				if (wait > 0 && wait <= 30000) {
					await new Promise((resolve) => setTimeout(resolve, wait));
					continue;
				}
			}
			throw new ApiError(
				{ method, url: path },
				{
					url: path,
					ok: false,
					status: response.status,
					statusText: reason,
					body: { error: reason },
				},
				`Climatiq ${response.status}: ${reason}`,
				{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
			);
		}
		return body;
	}
}
