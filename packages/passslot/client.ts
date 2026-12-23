import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export async function passslotRequest(
	apiKey: string | undefined,
	options: ApiRequestOptions,
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: 'https://api.passslot.com',
		VERSION: '1',
		ENCODE_PATH: encodeURIComponent,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: options.responseType === 'binary' ? '*/*' : 'application/json',
			Authorization: `Basic ${Buffer.from(`${apiKey ?? ''}:`).toString('base64')}`,
		},
	};
	try {
		return await request(config, options);
	} catch (error) {
		if (error instanceof ApiError) {
			throw Object.assign(error, {
				message: `PassSlot request failed with status ${error.status}`,
				body: undefined,
				request: undefined,
				url: '',
				statusText: '',
				stack: '',
			});
		}
		throw new Error('PassSlot request failed');
	}
}
