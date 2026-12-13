import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
// An error can have a different shape than a successful response. Only trust a validated code.
function diagnosis(body: unknown, status: number) {
	const error = z
		.object({
			error: z.object({
				code: z.union([z.number(), z.string()]).optional(),
				type: z.string().optional(),
			}),
		})
		.safeParse(body);
	if (error.success) {
		const { code, type } = error.data.error;
		if (typeof code === 'number') {
			const reason: Record<number, string> = {
				101: 'invalid_access_key',
				102: 'inactive_user',
				103: 'invalid_api_function',
				104: 'usage_limit_reached',
				105: 'function_access_restricted',
				106: 'no_results',
				201: 'invalid_source_currency',
				202: 'invalid_currency_codes',
				301: 'missing_date',
				302: 'invalid_date',
				401: 'invalid_from_currency',
				402: 'invalid_to_currency',
				403: 'invalid_amount',
				501: 'missing_time_frame',
				502: 'invalid_start_date',
				503: 'invalid_end_date',
				504: 'invalid_time_frame',
				505: 'time_frame_too_long',
			};
			if (reason[code]) return reason[code];
		}
		const label = type ?? code;
		if (
			typeof label === 'string' &&
			[
				'invalid_access_key',
				'missing_access_key',
				'inactive_user',
				'function_access_restricted',
				'usage_limit_reached',
				'rate_limit_reached',
				'validation_error',
				'https_access_restricted',
				'invalid_country_code',
				'invalid_query',
				'invalid_api_function',
				'invalid_date',
				'invalid_currency_codes',
				'invalid_source_currency',
				'invalid_amount',
				'invalid_ip_address',
			].includes(label)
		)
			return label;
	}

	const reasons: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return reasons[status] ?? 'Unexpected HTTP response';
}
// The response can contain success data or an error envelope. The operation
// schema determines the result type after decoding.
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
export async function send(
	key: string,
	method: 'GET',
	path: string,
	// Each operation validates different fields before calling this shared transport.
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('currencylayer', 'api_key');
	const url = new URL('https://api.currencylayer.com' + path);
	const headers = new Headers({ Accept: 'application/json' });

	for (const [field, value] of Object.entries(args)) {
		if (value !== undefined) url.searchParams.set(field, String(value));
	}

	url.searchParams.set('access_key', key);
	// Query credentials must stay on the original host. Only retry refused reads.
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
			throw new Error('Currencylayer connection failed or timed out');
		}
		const body = await read(response).catch(() => undefined);
		const failed =
			body !== null &&
			typeof body === 'object' &&
			('error' in body || ('success' in body && body.success === false));
		if (response.ok && failed)
			throw new Error(
				'Currencylayer API response: ' + diagnosis(body, response.status),
			);
		if (!response.ok) {
			const retry = response.headers.get('Retry-After');
			const delay = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Date.parse(retry) - Date.now()
				: NaN;
			const reason = diagnosis(body, response.status);
			if (
				response.status === 429 &&
				attempt < 3 &&
				reason !== 'usage_limit_reached'
			) {
				const wait = Number.isFinite(delay)
					? Math.max(0, delay)
					: 1000 * 2 ** attempt;
				// Let the caller schedule long waits instead of exceeding the request budget.
				if (wait <= 30000) {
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
				`Currencylayer ${response.status}: ${reason}`,
				{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
			);
		}
		return body;
	}
}
