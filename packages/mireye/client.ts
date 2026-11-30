import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export async function requestMireye<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
	timeout = 30_000,
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: 'https://api.mireye.com',
				VERSION: '1',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				ENCODE_PATH: encodeURIComponent,
				TIMEOUT: timeout,
				HEADERS: {
					Accept: 'application/json',
					...(key ? { 'x-api-key': key } : {}),
				},
			},
			options,
		);
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;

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
			`Mireye request failed (HTTP ${error.status})`,
			{ retryAfter: error.retryAfter },
		);
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error('Mireye returned an unexpected response');
	}
	return parsed.data;
}
