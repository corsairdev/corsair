import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export async function requestHeyPocket<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: 'https://public.heypocketai.com/api/v1',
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
			`Pocket request failed (HTTP ${error.status})`,
			{ retryAfter: error.retryAfter },
		);
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error('Pocket returned an unexpected response');
	}
	return parsed.data;
}
