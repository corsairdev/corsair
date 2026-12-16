import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class OutlineAPIError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'OutlineAPIError';
	}
}
export const OUTLINE_API_BASE = 'https://app.getoutline.com/api';
function normalizeBaseUrl(baseUrl: string): string {
	let parsed: URL;
	try {
		parsed = new URL(baseUrl);
	} catch {
		throw new OutlineAPIError(
			'Outline baseUrl must be an HTTPS URL ending in /api',
		);
	}
	const apiPath = parsed.pathname.replace(/\/+$/, '');
	if (
		parsed.protocol !== 'https:' ||
		!apiPath.endsWith('/api') ||
		parsed.username ||
		parsed.password ||
		parsed.search ||
		parsed.hash
	)
		throw new OutlineAPIError(
			'Outline baseUrl must be an HTTPS URL ending in /api',
		);
	return parsed.origin + apiPath;
}
// unknown because the shared transport returns a different response schema for each Outline operation.
export async function makeOutlineRequest(
	endpoint: string,
	apiKey: string | undefined,
	options: {
		baseUrl?: string;
		body?: object;
		formData?: Record<string, string | Blob>;
	} = {},
): Promise<unknown> {
	if (apiKey !== undefined && apiKey.length === 0)
		throw new AuthMissingError('outline', 'api_key');
	const config: OpenAPIConfig = {
		BASE: normalizeBaseUrl(options.baseUrl ?? OUTLINE_API_BASE),
		VERSION: '0.1.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		...(apiKey === undefined ? {} : { TOKEN: apiKey }),
		HEADERS: { Accept: 'application/json' },
	};
	const requestOptions: ApiRequestOptions = {
		method: 'POST',
		url: endpoint,
		body: options.formData ? undefined : options.body,
		formData: options.formData,
		mediaType:
			options.formData || options.body === undefined
				? undefined
				: 'application/json; charset=utf-8',
	};
	try {
		// unknown because route responses vary and are narrowed by each endpoint output schema.
		const response: unknown = await request<unknown>(config, requestOptions);
		return response;
	} catch (caught: unknown) {
		// `unknown` because the HTTP layer may reject with any value; narrow before sanitizing.
		if (caught instanceof ApiError)
			throw new ApiError(
				{ method: caught.request.method, url: caught.request.url },
				{
					url: caught.url,
					ok: false,
					status: caught.status,
					statusText: 'Outline API request failed',
					body: { error: 'Outline API request failed' },
				},
				`Outline API request failed with status ${caught.status}`,
				{
					retryAfter: caught.retryAfter,
					rateLimitReset: caught.rateLimitReset,
					rateLimitRemaining: caught.rateLimitRemaining,
					rateLimitLimit: caught.rateLimitLimit,
				},
			);
		if (caught instanceof AuthMissingError) throw caught;
		throw new OutlineAPIError('Outline API request failed');
	}
}
