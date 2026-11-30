import type { ApiRequestOptions } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { z } from 'zod';

export async function requestDatabuddy<Output>(
	key: string,
	options: ApiRequestOptions,
	output: z.ZodType<Output>,
): Promise<Output> {
	let response: unknown;
	try {
		response = await request<unknown>(
			{
				BASE: 'https://api.databuddy.cc',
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
			`Databuddy request failed (HTTP ${error.status})`,
			{ retryAfter: error.retryAfter },
		);
	}
	const parsed = output.safeParse(response);
	if (!parsed.success) {
		throw new Error('Databuddy returned an unexpected response');
	}
	return parsed.data;
}
