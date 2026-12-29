import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { SnykCallContext, SnykRequest } from './client';
import {
	baseUrlOf,
	credentialOf,
	encodeSnykPathValue,
	SNYK_DEFAULT_TIMEOUT_MS,
	snykRetryWaitMs,
	statusDescription,
	withoutRequestData,
} from './client';

/** A Snyk answer as it came back: a 3xx is handed over, never followed. */
export type SnykDirectAnswer = {
	status: number;
	headers: Headers;
	text: string;
	/** The API base the call went to (the account's region host). */
	base: string;
};

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * The id Snyk gives a failed request, for its support team: `snyk-request-id`
 * (REST) or `x-error-reference` (v1). Anything that isn't a plain id is left out.
 */
export function snykRequestIdOf(headers: Headers): string | undefined {
	const id =
		headers.get('snyk-request-id') ?? headers.get('x-error-reference') ?? '';
	return /^[\w.:-]{1,100}$/.test(id) ? id : undefined;
}

/** The route with its path values filled in, each one encoded as one segment. */
function routeOf(options: SnykRequest): string {
	return options.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined) {
			throw new Error(`Snyk ${options.path} needs ${name}`);
		}
		return encodeSnykPathValue(value);
	});
}

/**
 * The query string as core sends it: each name and value through
 * `encodeURIComponent` (so `version=2026-09-09~beta` keeps its `~`), lists
 * repeat the key and maps go out as `name[key]=value`.
 */
function queryOf(query: SnykRequest['query']): string {
	const pairs: string[] = [];
	const add = (name: string, value: unknown) =>
		pairs.push(
			`${encodeURIComponent(name)}=${encodeURIComponent(String(value))}`,
		);
	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined || value === null) continue;
		if (Array.isArray(value)) {
			for (const item of value) add(name, item);
		} else if (typeof value === 'object') {
			for (const [key, inner] of Object.entries(value)) {
				if (inner === undefined || inner === null) continue;
				add(`${name}[${key}]`, inner);
			}
		} else {
			add(name, value);
		}
	}
	return pairs.length > 0 ? `?${pairs.join('&')}` : '';
}

/**
 * Sends one Snyk call with `fetch`, for the answers core's `request()` can't
 * hand back: a header next to the body (`Link` paging), and redirects, which
 * core follows. With `redirect: 'manual'` a 302/303 comes back as it was sent,
 * with its `Location`. Everything else matches `makeSnykRequest`: the
 * account's region host, the token header and timeout, a 429 retried as
 * `snykRetryWaitMs` allows (a minute at most in all), and failures raised as
 * the same scrubbed `ApiError`, with Snyk's request id in the message.
 */
export async function sendSnykDirect(
	ctx: SnykCallContext,
	options: SnykRequest,
): Promise<SnykDirectAnswer> {
	if (!ctx.key) {
		throw new AuthMissingError('snyk', 'api_key');
	}
	if (typeof FormData !== 'undefined' && options.body instanceof FormData) {
		throw new Error('Snyk direct calls send JSON bodies only');
	}
	const credential = credentialOf(ctx);
	const base = baseUrlOf(credential);
	const url = `${base}${routeOf(options)}${queryOf(options.query)}`;
	const body =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
	};
	let waited = 0;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers: {
				Accept: 'application/vnd.api+json, application/json',
				Authorization: `token ${credential.key}`,
				...(body === undefined
					? {}
					: { 'Content-Type': options.mediaType ?? 'application/json' }),
			},
			body,
			// A 302/303 is the answer (its Location names the result): never followed.
			redirect: 'manual',
			signal: AbortSignal.timeout(SNYK_DEFAULT_TIMEOUT_MS),
		});
		const text = await response.text();
		// A browser hides a manual redirect (status 0); Node hands it over as sent.
		if (response.status === 0 || response.type === 'opaqueredirect') {
			throw new Error(
				'Snyk answered with a redirect this runtime hides; call it from a server',
			);
		}
		if (response.status < 400) {
			return { status: response.status, headers: response.headers, text, base };
		}
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		// `unknown` because an error body is untrusted provider JSON or text.
		let errorBody: unknown = text.length === 0 ? undefined : text;
		try {
			errorBody = JSON.parse(text);
		} catch {
			// Not JSON: keep the text.
		}
		const error = new ApiError(
			requestOptions,
			{
				url: url,
				ok: false,
				status: response.status,
				statusText: statusDescription(response.status),
				body: errorBody,
			},
			statusDescription(response.status),
			retryAfter === undefined ? undefined : { retryAfter },
		);
		const wait = snykRetryWaitMs(error, attempt, waited);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		throw withoutRequestData(
			error,
			credential.key,
			base,
			options.sensitive,
			options.kept,
			{
				sent: {
					body: options.body,
					query: options.query,
					path: options.pathParameters,
				},
				requestId: snykRequestIdOf(response.headers),
			},
		);
	}
}
