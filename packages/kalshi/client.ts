import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';
import { buildSignedString, normalizePem, signRequest } from './signing';

export type KalshiEnvironment = 'demo' | 'production';

export const KALSHI_API_BASES: Record<KalshiEnvironment, string> = {
	demo: 'https://external-api.demo.kalshi.co/trade-api/v2',
	production: 'https://external-api.kalshi.com/trade-api/v2',
};

/** Kalshi signs the path from the API root, so the base URL's path is part of it. */
export const KALSHI_SIGNED_PATH_PREFIX = '/trade-api/v2';

export class KalshiAPIError extends Error {
	public readonly status?: number;
	public readonly statusText?: string;
	// `unknown` because this is whatever JSON Kalshi returned on an error, and its
	// shape varies by status code; callers narrow it before use.
	public readonly body?: unknown;
	public readonly retryAfter?: number;

	constructor(
		message: string,
		public readonly code?: string,
		options?: { cause?: Error },
	) {
		super(message, options);
		this.name = 'KalshiAPIError';

		if (options?.cause instanceof ApiError) {
			this.status = options.cause.status;
			this.statusText = options.cause.statusText;
			this.body = options.cause.body;
			this.retryAfter = options.cause.retryAfter;
		}
	}
}

const KalshiCredentialsSchema = z.object({
	keyId: z.string().min(1),
	privateKey: z.string().min(1),
	environment: z.enum(['demo', 'production']).default('production'),
});

export type KalshiCredentials = z.infer<typeof KalshiCredentialsSchema>;

/**
 * Corsair hands a plugin one string as its key, but Kalshi needs a key ID and a
 * private key. The key builder packs both (plus the environment) into JSON and
 * this parses them back out.
 */
export function serializeKalshiCredentials(
	credentials: z.input<typeof KalshiCredentialsSchema>,
): string {
	return JSON.stringify(credentials);
}

export function parseKalshiCredentials(
	credentialsString: string,
): KalshiCredentials {
	// `unknown` because this is untrusted JSON, narrowed by the Zod schema below.
	let raw: unknown;
	try {
		raw = JSON.parse(credentialsString);
	} catch {
		throw new Error(
			'Invalid Kalshi credentials: both an API key ID and a private key are required',
		);
	}
	const parsed = KalshiCredentialsSchema.safeParse(raw);
	if (!parsed.success) {
		throw new Error(
			'Invalid Kalshi credentials: both an API key ID and a private key are required',
		);
	}
	return {
		...parsed.data,
		// A pasted PEM loses its line breaks in single-line form fields and
		// carries literal "\n" in env files: rebuild it before signing.
		privateKey: normalizePem(parsed.data.privateKey),
	};
}

/**
 * Turns off the HTTP client's own 429 retries. Those would resend the same
 * signed headers (a stale timestamp and signature) and stack on top of the
 * plugin's retries, so the endpoint binder owns retrying and every attempt is
 * signed afresh.
 */
const NO_HTTP_RETRIES: RateLimitConfig = {
	enabled: false,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: {},
};

/**
 * The environment a key string names. Without a stored key the plugin's key
 * builder still passes `{"environment": ...}`, so public market data reads
 * the right exchange.
 */
export function kalshiEnvironmentOf(
	credentialsString: string | undefined,
): KalshiEnvironment {
	if (!credentialsString) return 'production';
	try {
		// `unknown` because this is untrusted JSON, narrowed below.
		const raw: unknown = JSON.parse(credentialsString);
		if (
			typeof raw === 'object' &&
			raw !== null &&
			'environment' in raw &&
			raw.environment === 'demo'
		) {
			return 'demo';
		}
	} catch {
		// Not JSON: no environment named.
	}
	return 'production';
}

/** Whether the key string carries a key ID and a private key. */
export function hasKalshiKey(credentialsString: string | undefined): boolean {
	if (!credentialsString) return false;
	try {
		parseKalshiCredentials(credentialsString);
		return true;
	} catch {
		return false;
	}
}

export async function makeKalshiRequest<T>(
	endpoint: string,
	credentialsString: string | undefined,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// `unknown` because each operation's input schema has already
		// validated the body; this layer only serialises it.
		body?: unknown;
		// `unknown` values because they are validated scalars or lists of them.
		query?: Record<string, unknown>;
		/** Public market data is sent without the signature headers. Defaults to true. */
		signed?: boolean;
		/** `binary`: hand back the raw bytes (a route that may answer with no body). */
		responseType?: 'binary';
	} = {},
): Promise<T> {
	const { method = 'GET', body, query, signed = true, responseType } = options;

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};
	let environment: KalshiEnvironment;
	if (signed) {
		const credentials = parseKalshiCredentials(credentialsString ?? '');
		environment = credentials.environment;
		// A fresh timestamp per call: Kalshi rejects stale ones. The HTTP
		// client's own retries are off (see NO_HTTP_RETRIES), so a retry after
		// a 429 re-enters this function and is re-signed.
		const timestamp = Date.now().toString();
		headers['KALSHI-ACCESS-KEY'] = credentials.keyId;
		headers['KALSHI-ACCESS-TIMESTAMP'] = timestamp;
		headers['KALSHI-ACCESS-SIGNATURE'] = signRequest(
			buildSignedString(
				timestamp,
				method,
				`${KALSHI_SIGNED_PATH_PREFIX}${endpoint}`,
			),
			credentials.privateKey,
		);
	} else {
		environment = kalshiEnvironmentOf(credentialsString);
	}

	const config: OpenAPIConfig = {
		BASE: KALSHI_API_BASES[environment],
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: headers,
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		// Kalshi takes a JSON body on some DELETEs (batch cancel).
		body,
		mediaType: 'application/json; charset=utf-8',
		query,
		...(responseType ? { responseType } : {}),
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: NO_HTTP_RETRIES,
		});
	} catch (error) {
		// Core's ApiError goes through unchanged (PLUGIN_PR_RULES R8): its status,
		// retryAfter and type are what core and the error handlers read.
		if (error instanceof ApiError) {
			throw error;
		}
		if (error instanceof Error) {
			throw new KalshiAPIError(error.message, undefined, { cause: error });
		}
		throw new KalshiAPIError('Unknown error');
	}
}
