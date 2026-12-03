import { asRecord } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const FRAUDLABSPRO_API_BASE = 'https://api.fraudlabspro.com';

const FRAUDLABSPRO_TIMEOUT_MS = 30_000;

// Retries live in error-handlers.ts. headerNames stays so Retry-After is parsed.
const FRAUDLABSPRO_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

function redactApiKey(text: string, apiKey?: string): string {
	if (!apiKey) return text;
	return text
		.replaceAll(apiKey, '[REDACTED]')
		.replaceAll(encodeURIComponent(apiKey), '[REDACTED]');
}

export function extractFraudLabsProError(
	body: unknown /* unknown: provider JSON before the error envelope is read. */,
): { errorCode?: number; errorMessage?: string } | undefined {
	const record = asRecord(body);
	const error = asRecord(record?.error);
	if (!error) return undefined;

	const codeValue = error.error_code;
	let errorCode: number | undefined;
	if (typeof codeValue === 'number' && Number.isFinite(codeValue)) {
		errorCode = codeValue;
	} else if (typeof codeValue === 'string' && /^\d+$/.test(codeValue)) {
		const parsed = Number(codeValue);
		if (Number.isFinite(parsed)) errorCode = parsed;
	}

	const messageValue = error.error_message;
	const errorMessage =
		typeof messageValue === 'string' && messageValue.length > 0
			? messageValue
			: undefined;

	if (errorCode === undefined && errorMessage === undefined) return undefined;
	return { errorCode, errorMessage };
}

export class FraudLabsProAPIError extends Error {
	readonly status?: number;
	readonly errorCode?: number;
	readonly retryAfter?: number;
	readonly method?: 'GET' | 'POST';
	readonly replayable: boolean;
	readonly isTransportError: boolean;

	// ApiError and response bodies stay off this object and off cause, so a key or POST body cannot leak via inspect.
	constructor(
		message: string,
		options: {
			status?: number;
			errorCode?: number;
			retryAfter?: number;
			method?: 'GET' | 'POST';
			replayable?: boolean;
			isTransportError?: boolean;
			cause?: Error;
		} = {},
	) {
		super(
			message,
			options.isTransportError && options.cause
				? { cause: options.cause }
				: undefined,
		);
		this.name = 'FraudLabsProAPIError';
		this.status = options.status;
		this.errorCode = options.errorCode;
		this.retryAfter = options.retryAfter;
		this.method = options.method;
		this.replayable = options.replayable ?? false;
		this.isTransportError = options.isTransportError ?? false;
	}

	get isUnsupportedPlan(): boolean {
		return this.errorCode === 10061;
	}

	get isPermissionError(): boolean {
		return this.status === 403 || this.isUnsupportedPlan;
	}

	get isAuthError(): boolean {
		return (
			!this.isUnsupportedPlan &&
			(this.status === 401 ||
				this.errorCode === 10001 ||
				this.errorCode === 10006)
		);
	}

	get isInsufficientCredits(): boolean {
		return (
			this.status === 402 ||
			this.errorCode === 10007 ||
			this.errorCode === 10027 ||
			this.errorCode === 10028
		);
	}

	get isRateLimit(): boolean {
		return this.status === 429;
	}

	get isNotFound(): boolean {
		return (
			this.status === 404 ||
			this.errorCode === 10011 ||
			this.errorCode === 10035
		);
	}

	get isConflict(): boolean {
		return (
			this.status === 409 ||
			this.errorCode === 10012 ||
			this.errorCode === 10013 ||
			this.errorCode === 10014 ||
			this.errorCode === 10032 ||
			this.errorCode === 10033
		);
	}
}

export function describeFraudLabsProError(
	status: number | undefined,
	errorCode: number | undefined,
	errorMessage: string | undefined,
	fallback: string,
	apiKey?: string,
): string {
	const statusText = status === undefined ? '' : ` ${status}`;
	const codeText = errorCode === undefined ? '' : ` (${errorCode})`;
	const detail =
		errorMessage !== undefined && errorMessage.length > 0
			? errorMessage
			: fallback;
	return redactApiKey(
		`FraudLabs Pro${statusText}${codeText}: ${detail}`,
		apiKey,
	);
}

export type FraudLabsProQuery = Record<
	string,
	string | number | boolean | undefined
>;

export type FraudLabsProBody = Record<
	string,
	unknown /* unknown: validated JSON request payload built from each endpoint input schema. */
>;

export type FraudLabsProRequest = {
	method: 'GET' | 'POST';
	path: string;
	query?: FraudLabsProQuery;
	body?: FraudLabsProBody;
	includeFormat?: boolean;
	replayable: boolean;
};

export async function makeFraudLabsProRequest(
	apiKey: string,
	req: FraudLabsProRequest,
): Promise<unknown /* unknown: raw provider JSON validated by the caller endpoint output schema. */> {
	const config: OpenAPIConfig = {
		BASE: FRAUDLABSPRO_API_BASE,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: FRAUDLABSPRO_TIMEOUT_MS,
		HEADERS: { Accept: 'application/json' },
	};

	const requestOptions: ApiRequestOptions =
		req.method === 'GET'
			? {
					method: 'GET',
					url: req.path,
					query: {
						key: apiKey,
						...(req.includeFormat === false ? {} : { format: 'json' }),
						...req.query,
					},
				}
			: {
					method: 'POST',
					url: req.path,
					body: {
						key: apiKey,
						...(req.includeFormat === false ? {} : { format: 'json' }),
						...req.body,
					},
					mediaType: 'application/json',
				};

	try {
		const raw =
			await request<unknown /* unknown: raw provider JSON validated by the caller endpoint output schema. */>(
				config,
				requestOptions,
				{
					rateLimitConfig: FRAUDLABSPRO_RATE_LIMIT_CONFIG,
				},
			);
		const envelopeError = extractFraudLabsProError(raw);
		if (envelopeError) {
			throw new FraudLabsProAPIError(
				describeFraudLabsProError(
					200,
					envelopeError.errorCode,
					envelopeError.errorMessage,
					'FraudLabs Pro request failed',
					apiKey,
				),
				{
					status: 200,
					errorCode: envelopeError.errorCode,
					method: req.method,
					replayable: req.replayable,
				},
			);
		}
		return raw;
	} catch (error) {
		if (error instanceof FraudLabsProAPIError) throw error;
		if (error instanceof ApiError) {
			const parsed = extractFraudLabsProError(error.body);
			throw new FraudLabsProAPIError(
				describeFraudLabsProError(
					error.status,
					parsed?.errorCode,
					parsed?.errorMessage,
					error.message,
					apiKey,
				),
				{
					status: error.status,
					errorCode: parsed?.errorCode,
					retryAfter: error.retryAfter,
					method: req.method,
					replayable: req.replayable,
				},
			);
		}
		if (error instanceof Error || error instanceof DOMException) {
			const message = redactApiKey(error.message, apiKey);
			const sanitizedCause = new Error(message);
			sanitizedCause.name = error.name;
			throw new FraudLabsProAPIError(message, {
				method: req.method,
				replayable: req.replayable,
				isTransportError: true,
				cause: sanitizedCause,
			});
		}
		throw new FraudLabsProAPIError('Unknown FraudLabs Pro error', {
			method: req.method,
			replayable: req.replayable,
			isTransportError: true,
		});
	}
}
