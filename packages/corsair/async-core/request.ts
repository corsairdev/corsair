import { AsyncLocalStorage } from 'node:async_hooks';
import { ApiError, isSensitiveQueryParam } from './ApiError';
import type { ApiRequestOptions } from './ApiRequestOptions';
import type { ApiResult } from './ApiResult';
import type { OnCancel } from './CancelablePromise';
import { CancelablePromise } from './CancelablePromise';
import { providerReason } from './error-reason';
import type { OpenAPIConfig } from './OpenAPI';
import type { RateLimitConfig } from './rate-limit';
import {
	calculateRetryDelay,
	DEFAULT_RATE_LIMIT_CONFIG,
	extractRateLimitInfo,
	isRateLimitError,
	readRetryAfter,
	sleep,
} from './rate-limit';

const isDefined = <T>(
	value: T | null | undefined,
): value is Exclude<T, null | undefined> => {
	return value !== undefined && value !== null;
};

const isString = (value: any): value is string => {
	return typeof value === 'string';
};

const isStringWithValue = (value: any): value is string => {
	return isString(value) && value !== '';
};

const isBlob = (value: any): value is Blob => {
	return (
		typeof value === 'object' &&
		typeof value.type === 'string' &&
		typeof value.stream === 'function' &&
		typeof value.arrayBuffer === 'function' &&
		typeof value.constructor === 'function' &&
		typeof value.constructor.name === 'string' &&
		/^(Blob|File)$/.test(value.constructor.name) &&
		/^(Blob|File)$/.test(value[Symbol.toStringTag])
	);
};

const isFormData = (value: any): value is FormData => {
	return value instanceof FormData;
};

const base64 = (str: string): string => {
	try {
		return btoa(str);
	} catch (err) {
		return Buffer.from(str).toString('base64');
	}
};

const getQueryString = (params: Record<string, any>): string => {
	const qs: string[] = [];

	const append = (key: string, value: any) => {
		qs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
	};

	const process = (key: string, value: any) => {
		if (isDefined(value)) {
			if (Array.isArray(value)) {
				value.forEach((v) => {
					process(key, v);
				});
			} else if (typeof value === 'object') {
				Object.entries(value).forEach(([k, v]) => {
					process(`${key}[${k}]`, v);
				});
			} else {
				append(key, value);
			}
		}
	};

	Object.entries(params).forEach(([key, value]) => {
		process(key, value);
	});

	if (qs.length > 0) {
		return `?${qs.join('&')}`;
	}

	return '';
};

function expandPath(
	template: string,
	params: NonNullable<ApiRequestOptions['path']>,
	encode: (part: string) => string,
): string {
	const parts: string[] = [];
	let start = -1;
	let from = 0;
	for (let i = 0; i < template.length; i++) {
		const char = template[i];
		if (char === '{' && start < 0) start = i;
		else if (char === '}' && start >= 0) {
			const name = template.slice(start + 1, i);
			if (Object.prototype.hasOwnProperty.call(params, name)) {
				parts.push(template.slice(from, start), encode(String(params[name])));
				from = i + 1;
			}
			start = -1;
		} else if (
			char === '\n' ||
			char === '\r' ||
			char === '\u2028' ||
			char === '\u2029'
		) {
			start = -1;
		}
	}
	parts.push(template.slice(from));
	return parts.join('');
}

const getUrl = (config: OpenAPIConfig, options: ApiRequestOptions): string => {
	const template = options.url.replace('{api-version}', config.VERSION);
	const path = options.path
		? expandPath(template, options.path, config.ENCODE_PATH || encodeURI)
		: template;

	const baseUrl = config.BASE.endsWith('/')
		? config.BASE.slice(0, -1)
		: config.BASE;
	const pathWithoutLeadingSlash = path.startsWith('/') ? path.slice(1) : path;
	const url = `${baseUrl}/${pathWithoutLeadingSlash}`;

	if (options.query) {
		return `${url}${getQueryString(options.query)}`;
	}
	return url;
};

const getFormData = (options: ApiRequestOptions): FormData | undefined => {
	if (options.formData) {
		const formData = new FormData();

		const process = (key: string, value: any) => {
			if (isString(value) || isBlob(value)) {
				formData.append(key, value);
			} else {
				formData.append(key, JSON.stringify(value));
			}
		};

		Object.entries(options.formData)
			.filter(([_, value]) => isDefined(value))
			.forEach(([key, value]) => {
				if (Array.isArray(value)) {
					value.forEach((v) => process(key, v));
				} else {
					process(key, value);
				}
			});

		return formData;
	}
	return undefined;
};

type Resolver<T> = (options: ApiRequestOptions) => Promise<T>;

const resolve = async <T>(
	options: ApiRequestOptions,
	resolver?: T | Resolver<T>,
): Promise<T | undefined> => {
	if (typeof resolver === 'function') {
		return (resolver as Resolver<T>)(options);
	}
	return resolver;
};

const getHeaders = async (
	config: OpenAPIConfig,
	options: ApiRequestOptions,
): Promise<Headers> => {
	const [token, username, password, additionalHeaders] = await Promise.all([
		resolve(options, config.TOKEN),
		resolve(options, config.USERNAME),
		resolve(options, config.PASSWORD),
		resolve(options, config.HEADERS),
	]);

	const headers = Object.entries({
		Accept: 'application/json',
		...additionalHeaders,
		...options.headers,
	})
		.filter(([_, value]) => isDefined(value))
		.reduce(
			(headers, [key, value]) => ({
				...headers,
				[key]: String(value),
			}),
			{} as Record<string, string>,
		);

	if (isStringWithValue(token)) {
		headers['Authorization'] = `Bearer ${token}`;
	}

	if (isStringWithValue(username) && isStringWithValue(password)) {
		const credentials = base64(`${username}:${password}`);
		headers['Authorization'] = `Basic ${credentials}`;
	}

	if (options.body !== undefined) {
		if (options.mediaType) {
			headers['Content-Type'] = options.mediaType;
		} else if (isBlob(options.body)) {
			headers['Content-Type'] = options.body.type || 'application/octet-stream';
		} else if (isString(options.body)) {
			headers['Content-Type'] = 'text/plain';
		} else if (!isFormData(options.body)) {
			headers['Content-Type'] = 'application/json';
		}
	}

	return new Headers(headers);
};

const getRequestBody = (options: ApiRequestOptions): any => {
	if (options.body !== undefined) {
		if (options.mediaType?.includes('/json')) {
			return JSON.stringify(options.body);
		} else if (
			isString(options.body) ||
			isBlob(options.body) ||
			isFormData(options.body)
		) {
			return options.body;
		} else {
			return JSON.stringify(options.body);
		}
	}
	return undefined;
};

const sendRequest = async (
	config: OpenAPIConfig,
	options: ApiRequestOptions,
	url: string,
	body: any,
	formData: FormData | undefined,
	headers: Headers,
	onCancel: OnCancel,
): Promise<Response> => {
	const controller = new AbortController();
	const timeout = config.TIMEOUT ?? 20_000;

	const request: RequestInit = {
		headers,
		body: body ?? formData,
		method: options.method,
		signal: AbortSignal.any([controller.signal, AbortSignal.timeout(timeout)]),
	};

	if (config.WITH_CREDENTIALS) {
		request.credentials = config.CREDENTIALS;
	}

	onCancel(() => controller.abort());

	// `fetch` refuses this too, but a fake one in a test does not, and its words
	// don't say that nothing was sent. Still a TypeError, as callers read that.
	const method = request.method?.toUpperCase();
	if ((method === 'GET' || method === 'HEAD') && request.body != null) {
		throw new TypeError(
			`A ${method} request cannot have a body, so nothing was sent.`,
		);
	}

	return await fetch(url, request);
};

const getResponseHeader = (
	response: Response,
	responseHeader?: string,
): string | undefined => {
	if (responseHeader) {
		const content = response.headers?.get(responseHeader);
		if (isString(content)) {
			return content;
		}
	}
	return undefined;
};

const SAFE_ERROR_NAME = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;

// Read by shape, not instanceof: fetch's body parser can throw an error from
// another realm (undici's own SyntaxError), which fails `instanceof Error`.
const errorName = (error: unknown): string => {
	const name =
		typeof error === 'object' && error !== null
			? (error as { name?: unknown }).name
			: undefined;
	return typeof name === 'string' && SAFE_ERROR_NAME.test(name)
		? name
		: 'unknown error';
};

const getResponseBody = async (
	response: Response,
	options?: ApiRequestOptions,
): Promise<any> => {
	// A binary caller always gets a file back; a 204 is an empty one.
	if (options?.responseType === 'binary' && response.status === 204) {
		return {
			bytes: new Uint8Array(0),
			contentType: response.headers.get('Content-Type'),
		};
	}
	if (response.status !== 204) {
		// A file is kept as bytes: reading it as text replaces every byte that
		// is not valid UTF-8. An error is still parsed below for its message.
		if (options?.responseType === 'binary' && response.ok) {
			return {
				bytes: new Uint8Array(await response.arrayBuffer()),
				contentType: response.headers.get('Content-Type'),
			};
		}
		if (options?.requireJsonResponse && response.ok) {
			try {
				return await response.json();
			} catch {
				throw new Error('Expected a valid JSON response');
			}
		}
		try {
			const contentType = response.headers?.get('Content-Type');
			if (contentType) {
				const jsonTypes = ['application/json', 'application/problem+json'];
				// Also accept any structured +json suffix (RFC 6839), e.g. JSON:API's
				// application/vnd.api+json or application/vnd.github.v3+json.
				const mediaType = (contentType.split(';')[0] ?? '')
					.trim()
					.toLowerCase();
				const isJSON =
					jsonTypes.some((type) =>
						contentType.toLowerCase().startsWith(type),
					) || mediaType.endsWith('+json');
				if (isJSON) {
					// An error body feeds ApiError.body, so read it as text once and
					// keep the raw text when it is empty or not valid JSON. Success
					// bodies go straight to json(). Partial Response stubs without
					// text() keep the json() path.
					if (!response.ok && typeof response.text === 'function') {
						const text = await response.text();
						try {
							return JSON.parse(text);
						} catch {
							return text;
						}
					}
					return await response.json();
				} else {
					return await response.text();
				}
			}
		} catch (error) {
			// The parser's error message can quote part of the body, which may
			// hold provider or customer data, so only the error's name is
			// logged: SyntaxError for a malformed body, TypeError for a
			// connection that dropped while the body was being read.
			console.error(
				`Could not parse the ${response.status} response body (${errorName(error)})`,
			);
		}
	}
	return undefined;
};

const CREDENTIAL_HEADER =
	/authorization|api[-_]?key|token|secret|password|cookie/i;

/**
 * The credentials this call sent: values of auth-like headers (the part after
 * a `Bearer`/`Basic`/`Token` scheme too, with a Basic password decoded, and
 * each cookie's value) and of key-like query parameters, from the query
 * options and the final URL, every value of a repeated one. Some providers
 * quote the key back in their error text; these are cut from the reason
 * before it goes in a message, however short they are.
 */
const credentialValues = (
	headers: Headers,
	options: ApiRequestOptions,
	url: string,
): string[] => {
	const values = new Set<string>();
	const add = (value: unknown) => {
		if (typeof value !== 'string') return;
		const trimmed = value.trim();
		if (trimmed) values.add(trimmed);
	};
	headers.forEach((value, name) => {
		if (!CREDENTIAL_HEADER.test(name)) return;
		add(value);
		if (/cookie/i.test(name)) {
			for (const pair of value.split(';')) {
				add(pair.slice(pair.indexOf('=') + 1));
			}
		}
		const [scheme, ...rest] = value.trim().split(/\s+/);
		const credential = rest.join(' ');
		add(credential);
		if (scheme && /^basic$/i.test(scheme) && credential) {
			try {
				const decoded = atob(credential);
				add(decoded.slice(decoded.indexOf(':') + 1));
			} catch {
				// Not base64: nothing more to strip.
			}
		}
	});
	for (const [key, value] of Object.entries(options.query ?? {})) {
		if (!isSensitiveQueryParam(key)) continue;
		for (const item of Array.isArray(value) ? value : [value]) {
			if (item !== undefined && item !== null) add(String(item));
		}
	}
	// A key written into the path itself (`/me?api_key=…`) is only in the URL.
	try {
		for (const [key, value] of new URL(url, 'http://localhost').searchParams) {
			if (isSensitiveQueryParam(key)) add(value);
		}
	} catch {
		// Not a URL: the query options above are all there is.
	}
	// Longest first, so a value is cut whole before any shorter part of it.
	return [...values].sort((a, b) => b.length - a.length);
};

// The status words core names itself. A call's own `options.errors` can add
// or replace one; its message is then used exactly as the plugin wrote it.
const STATUS_WORDS: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	403: 'Forbidden',
	404: 'Not Found',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
};

const catchErrorCodes = (
	options: ApiRequestOptions,
	result: ApiResult,
	rateLimitInfo?: {
		retryAfter?: number;
		rateLimitReset?: number;
		rateLimitRemaining?: number;
		rateLimitLimit?: number;
	},
	knownSecrets: readonly string[] = [],
): void => {
	const override = options.errors?.[result.status];
	if (override) {
		throw new ApiError(options, result, override, rateLimitInfo);
	}

	const statusWord = STATUS_WORDS[result.status];
	if (!statusWord && result.ok) return;

	// The provider's own reason ("insufficient balance", "Resource not
	// accessible by integration"), one line and redacted. A bare status word
	// sends the reader looking for the wrong cause.
	const reason = providerReason(result.body, knownSecrets);

	if (statusWord) {
		const message =
			reason && reason.toLowerCase() !== statusWord.toLowerCase()
				? `${statusWord}: ${reason}`
				: statusWord;
		throw new ApiError(options, result, message, rateLimitInfo);
	}

	// Any other failing status. The body stays on `error.body`; it is not
	// copied into the message, where it would reach logs and agents whole.
	const errorMessage =
		reason ??
		`Generic Error: status: ${result.status ?? 'unknown'}; status text: ${result.statusText || 'unknown'}`;

	throw new ApiError(options, result, errorMessage, rateLimitInfo);
};

export interface RequestOptions {
	rateLimitConfig?: RateLimitConfig;
}

// A credential check must surface the first 429, even when the plugin uses
// the default HTTP client. Leave concurrent requests on their own policy.
const noRetries = new AsyncLocalStorage<boolean>();

export function withoutRequestRetries<T>(run: () => T): T {
	return noRetries.run(true, run);
}

export const request = <T>(
	config: OpenAPIConfig,
	options: ApiRequestOptions,
	requestOptions?: RequestOptions,
): CancelablePromise<T> => {
	const rateLimitConfig =
		requestOptions?.rateLimitConfig || DEFAULT_RATE_LIMIT_CONFIG;

	return new CancelablePromise(async (resolve, reject, onCancel) => {
		let attempt = 0;
		const maxAttempts = noRetries.getStore()
			? 1
			: rateLimitConfig.maxRetries + 1;

		while (attempt < maxAttempts) {
			attempt++;

			try {
				const url = getUrl(config, options);
				const formData = getFormData(options);
				const body = getRequestBody(options);
				const headers = await getHeaders(config, options);

				if (onCancel.isCancelled) {
					return;
				}

				const response = await sendRequest(
					config,
					options,
					url,
					body,
					formData,
					headers,
					onCancel,
				);

				const responseBody = await getResponseBody(response, options);
				const responseHeader = getResponseHeader(
					response,
					options.responseHeader,
				);

				const result: ApiResult = {
					url,
					ok: response.ok,
					status: response.status,
					statusText: response.statusText,
					// A requested header stands in for the body only on success; a
					// failed call keeps the provider's error body for the message
					// and the rate-limit check.
					body: response.ok ? (responseHeader ?? responseBody) : responseBody,
				};

				if (
					rateLimitConfig.enabled &&
					isRateLimitError(response.status, result.body, rateLimitConfig)
				) {
					const rateLimitInfo = extractRateLimitInfo(response, rateLimitConfig);

					if (attempt < maxAttempts) {
						const retryDelay = calculateRetryDelay(
							attempt,
							rateLimitInfo,
							rateLimitConfig,
						);

						await sleep(retryDelay);
						continue;
					}

					catchErrorCodes(
						options,
						result,
						rateLimitInfo,
						credentialValues(headers, options, url),
					);
				}

				catchErrorCodes(
					options,
					result,
					options.includeServerRetryAfter && response.status >= 500
						? { retryAfter: readRetryAfter(response, rateLimitConfig) }
						: undefined,
					response.ok ? [] : credentialValues(headers, options, url),
				);

				resolve(result.body);
				return;
			} catch (error) {
				if (error instanceof ApiError && error.isRateLimitError()) {
					if (attempt < maxAttempts) {
						const retryDelay = error.retryAfter
							? error.retryAfter
							: calculateRetryDelay(
									attempt,
									{
										retryAfter: error.retryAfter,
										rateLimitReset: error.rateLimitReset,
									},
									rateLimitConfig,
								);

						await sleep(retryDelay);
						continue;
					}
				}

				if (attempt >= maxAttempts) {
					reject(error);
					return;
				}

				if (error instanceof ApiError && error.isRateLimitError()) {
					continue;
				}

				reject(error);
				return;
			}
		}
	});
};
