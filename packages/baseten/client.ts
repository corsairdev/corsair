import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export async function requestBaseten<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
	target?: 'inference',
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE:
					target === 'inference'
						? 'https://inference.baseten.co'
						: 'https://api.baseten.co/v1',
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				ENCODE_PATH: encodeURIComponent,
				TIMEOUT: 30_000,
				HEADERS: {
					Accept: 'application/json',
					Authorization: 'Bearer ' + key,
				},
			},
			options,
			{
				// Baseten sends its retry delay in JSON. Handle retries after reading it.
				rateLimitConfig: {
					enabled: true,
					maxRetries: 0,
					initialRetryDelay: 1000,
					backoffMultiplier: 2,
					headerNames: { retryAfter: 'retry-after' },
				},
			},
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;

		const body: unknown = error.body;
		const seconds =
			error.status === 429 &&
			typeof body === 'object' &&
			body !== null &&
			'retry_after' in body
				? body.retry_after
				: undefined;
		const retryAfter =
			typeof seconds === 'number' &&
			Number.isSafeInteger(seconds) &&
			seconds >= 0
				? seconds * 1000
				: error.retryAfter;

		// The provider can echo request values in its errors.
		throw new ApiError(
			{ method: options.method, url: options.url },
			{
				url: options.url,
				ok: false,
				status: error.status,
				statusText: '',
				body: undefined,
			},
			`Baseten request failed (HTTP ${error.status})`,
			{ retryAfter },
		);
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error('Baseten returned an unexpected response');
	}
	return parsed.data;
}
