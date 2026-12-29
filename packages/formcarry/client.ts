import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export async function formcarryRequest(
	apiKey: string | undefined,
	options: ApiRequestOptions,
	legacy = false,
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: legacy ? 'https://formcarry.com' : 'https://api.formcarry.com',
		VERSION: '1',
		ENCODE_PATH: encodeURIComponent,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			...(apiKey
				? legacy
					? { api_key: apiKey }
					: { Authorization: `Bearer ${apiKey}` }
				: {}),
		},
	};
	try {
		return await request(config, options);
	} catch (error) {
		if (error instanceof ApiError) {
			throw Object.assign(error, {
				message: `Formcarry request failed with status ${error.status}`,
				body: undefined,
				request: undefined,
				url: '',
				statusText: '',
				stack: '',
			});
		}
		throw new Error('Formcarry request failed');
	}
}
