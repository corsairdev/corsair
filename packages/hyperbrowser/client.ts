import { AuthMissingError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export const HYPERBROWSER_API_BASE = 'https://api.hyperbrowser.ai';

const SENSITIVE_KEY_NAMES = new Set([
	'apikey',
	'xapikey',
	'key',
	'token',
	'password',
	'secret',
	'proxypassword',
	'proxyserverpassword',
	'proxyserverusername',
	'authorization',
]);

function isSensitiveKey(key: string): boolean {
	return SENSITIVE_KEY_NAMES.has(key.toLowerCase().replace(/[-_]/g, ''));
}

// `unknown` because traversing arbitrary JSON structures.
function extractSensitiveValues(value: unknown): string[] {
	const secrets: string[] = [];
	// `unknown` because traversing nested runtime JSON values.
	function traverse(val: unknown) {
		if (val !== null && typeof val === 'object') {
			if (Array.isArray(val)) {
				// `unknown` because array elements are untyped runtime items.
				for (const item of val as unknown[]) traverse(item);
			} else {
				for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
					if (isSensitiveKey(k) && typeof v === 'string' && v.length > 0) {
						secrets.push(v);
					}
					traverse(v);
				}
			}
		}
	}
	traverse(value);
	return secrets;
}

// A value in quotes, also in JSON inside a text, where backslashes stand before its quotes.
// It ends at a quote with as many of them as the first one, not at a quote inside it,
// or where the text is cut off. A backslash at its end is there more than once.
const OPEN = String.raw`(?<b>\\*)(?<q>["'])`;
const REST = String.raw`[^]*?(?:(?<!\\)(?:(?:\k<b>){2}\\\\)*\k<b>\k<q>|(?<!\\)(?!\k<b>)(?=\\*\k<q>)|$)`;
const WORD = String.raw`(?:\[redacted\]|[^"',\s}{\]\\]|\\+(?!["'\\]))+`;
const SCHEME = String.raw`(?:bearer|basic)\s+`;
// "Authorization: Bearer <value>": the scheme stays.
const AUTHORIZATION = new RegExp(
	String.raw`(authorization(?:\\*["'])?\s*[:=]\s*)(?:${OPEN}(?<scheme>${SCHEME})?${REST}|(?<bare>${SCHEME})?${WORD})`,
	'gi',
);
// Other labels: a leading "Bearer "/"Basic " may be the secret itself or a
// scheme before it, so both words go.
const NAMED = new RegExp(
	String.raw`((?:password|proxyserverpassword|proxypassword|secret|token|apikey|api_key)(?:\\*["'])?\s*[:=]\s*)(?:${OPEN}${REST}|(?:${SCHEME})?${WORD})`,
	'gi',
);

/** Each name the patterns look for, by itself. */
const NAMES = [
	'authorization',
	'password',
	'proxyserverpassword',
	'proxypassword',
	'secret',
	'token',
	'apikey',
	'api_key',
	'bearer',
	'basic',
];
/** Replaced first, such a secret would break a name, and the patterns would miss the value behind it. */
const inName = (secret: string) =>
	NAMES.some((name) => name.includes(secret.toLowerCase()));
/** A secret as it stands in a text, also in JSON inside JSON: the most escaped first, or its backslashes would stay. */
const forms = (secret: string) => {
	const all = [secret];
	while (all.length < 4) {
		all.unshift(JSON.stringify(all[0]).slice(1, -1));
	}
	return new Set(all);
};

function redactSecretsInString(text: string, secrets: string[]): string {
	// The longest first, so that one that begins another does not leave its end.
	const known = secrets
		.filter((secret) => secret.length > 0)
		.sort((a, b) => b.length - a.length);
	const without = (from: string, list: string[]) =>
		list
			.flatMap((secret) => [...forms(secret)])
			.reduce((rest, form) => rest.split(form).join('[redacted]'), from);
	const patterns = (from: string) =>
		from
			.replace(AUTHORIZATION, '$1$<b>$<q>$<scheme>$<bare>[redacted]$<b>$<q>')
			.replace(NAMED, '$1$<b>$<q>[redacted]$<b>$<q>');
	const result = patterns(
		without(
			text,
			known.filter((secret) => !inName(secret)),
		),
	);
	// Once more, because a scheme that lost a part of its name counts as a value.
	return patterns(without(result, known.filter(inName)));
}

// `unknown` because payload data can be any arbitrary JSON structure before schema validation.
export function redactCredentials(
	value: unknown,
	secretsOrKey?: string | string[],
): unknown {
	const secrets = Array.isArray(secretsOrKey)
		? secretsOrKey
		: secretsOrKey
			? [secretsOrKey]
			: [];

	if (typeof value === 'string') {
		return redactSecretsInString(value, secrets);
	}
	if (Array.isArray(value)) {
		// `unknown` because array elements are untyped runtime items.
		return value.map((item: unknown) => redactCredentials(item, secrets));
	}
	if (value !== null && typeof value === 'object') {
		// `unknown` because object values are untyped JSON records.
		const record = value as Record<string, unknown>;
		const copy: Record<string, unknown> = {};
		for (const [k, v] of Object.entries(record)) {
			if (isSensitiveKey(k)) {
				copy[k] = '[redacted]';
			} else {
				copy[k] = redactCredentials(v, secrets);
			}
		}
		return copy;
	}
	return value;
}

export function redactApiErrorInPlace(
	error: ApiError,
	apiKey?: string,
): ApiError {
	const secrets: string[] = [];
	if (apiKey && apiKey.length > 0) {
		secrets.push(apiKey);
	}
	if (error.request?.body !== undefined) {
		secrets.push(...extractSensitiveValues(error.request.body));
	}
	if (error.body !== undefined) {
		secrets.push(...extractSensitiveValues(error.body));
	}

	if (error.message) {
		error.message = redactSecretsInString(error.message, secrets);
	}
	if (error.statusText) {
		// `unknown` because statusText is declared readonly on ApiError's public interface.
		(error as { statusText: string }).statusText = redactSecretsInString(
			error.statusText,
			secrets,
		);
	}
	if (error.body !== undefined) {
		// `unknown` because ApiError body holds untyped error JSON that is mutated in-place.
		(error as { body: unknown }).body = redactCredentials(error.body, secrets);
	}
	if (error.request?.body !== undefined) {
		// Drop the echoed request body: it can carry extract prompts, target URLs and
		// proxy credentials. Method, url and query stay for diagnostics.
		(error as { request: ApiRequestOptions }).request = {
			...error.request,
			body: undefined,
		};
	}
	return error;
}

export const RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 0,
	backoffMultiplier: 1,
	headerNames: { retryAfter: 'retry-after' },
};

export async function makeHyperbrowserRequest<T>(
	endpoint: string,
	apiKey?: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		// `unknown` because request body is validated per-endpoint by Zod before passing to the generic transport.
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	// Fail fast when an explicitly empty API key is provided.
	if (apiKey !== undefined && apiKey.length === 0) {
		throw new AuthMissingError('hyperbrowser', 'api_key');
	}

	const authHeaders: Record<string, string> = apiKey
		? { 'x-api-key': apiKey }
		: {};

	const config: OpenAPIConfig = {
		BASE: HYPERBROWSER_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			'Content-Type': 'application/json',
			...authHeaders,
		},
		TIMEOUT: 60000,
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' ||
			method === 'PUT' ||
			method === 'PATCH' ||
			method === 'DELETE'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) {
			redactApiErrorInPlace(error, apiKey);
			throw error;
		}
		if (error instanceof Error) {
			const secrets: string[] = [];
			if (apiKey && apiKey.length > 0) secrets.push(apiKey);
			if (requestOptions.body) {
				secrets.push(...extractSensitiveValues(requestOptions.body));
			}
			error.message = redactSecretsInString(error.message, secrets);
			throw error;
		}
		// `unknown` because rejection values can be non-Error primitives.
		throw error;
	}
}
