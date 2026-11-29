import { Buffer } from 'node:buffer';
import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	ApiResult,
	BinaryResponse,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export type MXTechnologiesEnvironment = 'integration' | 'production';

export const MX_TECHNOLOGIES_API_HOSTS: Record<
	MXTechnologiesEnvironment,
	string
> = {
	integration: 'https://int-api.mx.com',
	production: 'https://api.mx.com',
};

export const MX_TECHNOLOGIES_API_VERSION = 'v20260929';
export const MX_STATEMENT_PDF_MAX_BYTES = 25 * 1024 * 1024;
export const MX_RATE_LIMIT_CONFIG = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
} satisfies RateLimitConfig;

export type MXTechnologiesRequestOptions = {
	method: ApiRequestOptions['method'];
	environment?: MXTechnologiesEnvironment;
	path?: ApiRequestOptions['path'];
	query?: ApiRequestOptions['query'];
	headers?: ApiRequestOptions['headers'];
	cookies?: ApiRequestOptions['cookies'];
	body?: object;
	responseType?: 'binary';
};

const MXCredentialPairSchema = z
	.object({
		clientId: z.string().min(1),
		apiKey: z.string().min(1),
	})
	.strict();

export class MXTechnologiesAPIError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'MXTechnologiesAPIError';
	}
}

export function mxTechnologiesApiBase(
	environment: MXTechnologiesEnvironment = 'integration',
): string {
	return MX_TECHNOLOGIES_API_HOSTS[environment];
}

function isBinaryResponse(value: unknown): value is BinaryResponse {
	// `unknown` is needed because the shared HTTP transport returns an untrusted runtime value.
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array &&
		'contentType' in value &&
		(value.contentType === null || typeof value.contentType === 'string')
	);
}

function sanitizeMXApiError(
	error: ApiError,
	method: ApiRequestOptions['method'],
	urlTemplate: string,
): ApiError {
	const safeRequest: ApiRequestOptions = { method, url: urlTemplate };
	const safeResponse: ApiResult = {
		url: urlTemplate,
		ok: false,
		status: error.status,
		statusText: error.statusText,
		body: { error: { status: error.status } },
	};
	return new ApiError(
		safeRequest,
		safeResponse,
		`MX Platform API request failed with HTTP ${error.status}`,
		{
			...(error.retryAfter !== undefined
				? { retryAfter: error.retryAfter }
				: {}),
			...(error.rateLimitReset !== undefined
				? { rateLimitReset: error.rateLimitReset }
				: {}),
			...(error.rateLimitRemaining !== undefined
				? { rateLimitRemaining: error.rateLimitRemaining }
				: {}),
			...(error.rateLimitLimit !== undefined
				? { rateLimitLimit: error.rateLimitLimit }
				: {}),
		},
	);
}

function resolvePath(
	urlTemplate: string,
	path?: ApiRequestOptions['path'],
): string {
	return urlTemplate.replace(/\{([^{}]+)\}/g, (_match, name: string) => {
		const value = path?.[name];
		if (value === undefined || value === null) {
			throw new MXTechnologiesAPIError(
				'A required MX path parameter is missing',
			);
		}
		return encodeURIComponent(String(value));
	});
}

export async function makeMXTechnologiesRequest(
	urlTemplate: string,
	credentials: string,
	options: MXTechnologiesRequestOptions,
): Promise<unknown> {
	// `unknown` is needed because endpoint-specific Zod output schemas validate the provider's JSON after transport.
	const { method, environment = 'integration' } = options;
	// `unknown` is needed because JSON.parse returns untrusted data; keyBuilder serializes both MX credentials into ctx.key.
	let parsedCredentials: unknown;
	try {
		parsedCredentials = JSON.parse(credentials);
	} catch {
		throw new AuthMissingError('mxtechnologies', 'api_key');
	}
	const credentialPair = MXCredentialPairSchema.safeParse(parsedCredentials);
	if (!credentialPair.success) {
		throw new AuthMissingError('mxtechnologies', 'api_key');
	}

	const url = resolvePath(urlTemplate, options.path);
	const config: OpenAPIConfig = {
		BASE: mxTechnologiesApiBase(environment),
		VERSION: MX_TECHNOLOGIES_API_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: options.responseType === 'binary' ? 60_000 : 20_000,
		HEADERS: {
			Accept: 'application/json',
			'Accept-Version': MX_TECHNOLOGIES_API_VERSION,
			...options.headers,
			...(method === 'POST' || method === 'PUT'
				? { 'Content-Type': 'application/json' }
				: {}),
			Authorization: `Basic ${Buffer.from(`${credentialPair.data.clientId}:${credentialPair.data.apiKey}`, 'utf8').toString('base64')}`,
		},
	};
	const requestOptions: ApiRequestOptions = {
		method,
		url,
		...(options.query ? { query: options.query } : {}),
		...(options.cookies ? { cookies: options.cookies } : {}),
		...(options.body ? { body: options.body } : {}),
		...(options.responseType === 'binary' ? { responseType: 'binary' } : {}),
	};

	try {
		// `unknown` is needed because response.json() is untrusted until the operation output schema narrows it.
		const response: unknown = await request<unknown>(config, requestOptions, {
			rateLimitConfig: MX_RATE_LIMIT_CONFIG,
		});
		if (options.responseType === 'binary') {
			if (!isBinaryResponse(response)) {
				throw new MXTechnologiesAPIError(
					'MX returned an invalid binary response',
				);
			}
			if (response.bytes.byteLength > MX_STATEMENT_PDF_MAX_BYTES) {
				throw new MXTechnologiesAPIError(
					'MX statement PDF exceeds the configured response-size limit',
				);
			}
			return {
				kind: 'binary',
				contentType: response.contentType,
				base64: Buffer.from(response.bytes).toString('base64'),
				byteLength: response.bytes.byteLength,
			};
		}
		return response;
	} catch (error) {
		if (error instanceof ApiError) {
			throw sanitizeMXApiError(error, method, urlTemplate);
		}
		if (
			error instanceof MXTechnologiesAPIError ||
			error instanceof AuthMissingError
		) {
			throw error;
		}
		throw new MXTechnologiesAPIError('MX Platform API transport failed');
	}
}
