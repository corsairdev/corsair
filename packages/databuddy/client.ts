import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export const DATABUDDY_API_URL = 'https://api.databuddy.cc';
export const DATABUDDY_BASKET_URL = 'https://basket.databuddy.cc';

/** A code, field path or request id: short, no spaces, nothing that reads as a value. */
function identifier(value: unknown): string | undefined {
	if (typeof value !== 'string') return undefined;
	return /^[A-Za-z0-9_.[\]-]{1,80}$/.test(value) ? value : undefined;
}

/**
 * Builds a short error message from Databuddy's error body: the stable `code`,
 * the names of the fields that failed validation and the request id. The
 * provider's message text, field values and the rest of the body are left
 * out: they can quote what was sent (an email, a query), and logs keep errors.
 */
export function databuddyErrorMessage(status: number, body: unknown): string {
	const parts = [`Databuddy request failed (HTTP ${status})`];
	if (body && typeof body === 'object' && !Array.isArray(body)) {
		const record = body as Record<string, unknown>;
		const code = identifier(record.code);
		if (code) parts.push(code);
		const issues = (record.data as { issues?: unknown } | undefined)?.issues;
		const details = Array.isArray(issues) ? issues : record.details;
		if (Array.isArray(details)) {
			const fields = details
				.slice(0, 10)
				.map((issue) => {
					if (!issue || typeof issue !== 'object') return undefined;
					const item = issue as Record<string, unknown>;
					const path = Array.isArray(item.path)
						? item.path.map(String).join('.')
						: item.field;
					return identifier(path);
				})
				.filter(Boolean);
			if (fields.length) parts.push(`invalid fields: ${fields.join(', ')}`);
		}
		const requestId = identifier(record.requestId);
		if (requestId) parts.push(`request ${requestId}`);
	}
	return parts.join(' - ');
}

export async function requestDatabuddy<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
	base: string = DATABUDDY_API_URL,
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: base,
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TIMEOUT: 30_000,
				HEADERS: {
					Accept: 'application/json',
					...(key ? { 'x-api-key': key } : {}),
				},
			},
			options,
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		// Rebuilt without the request body or the response body: both can carry
		// customer data. Status and retry information stay as they were (R8).
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: error.url,
				ok: false,
				status: error.status,
				statusText: error.statusText,
				body: undefined,
			},
			databuddyErrorMessage(error.status, error.body),
			{
				retryAfter: error.retryAfter,
				rateLimitReset: error.rateLimitReset,
				rateLimitRemaining: error.rateLimitRemaining,
				rateLimitLimit: error.rateLimitLimit,
			},
		);
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		const paths = parsed.error.issues
			.slice(0, 5)
			.map((issue) => issue.path.join('.') || '(root)');
		throw new Error(
			`Databuddy returned an unexpected response (at ${paths.join(', ')})`,
		);
	}
	return parsed.data;
}
