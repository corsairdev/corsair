import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

/**
 * CircleCI's REST v2 API - the documented, spec-published surface.
 * @see https://circleci.com/docs/api/v2/
 */
const CIRCLECI_V2_BASE = 'https://circleci.com/api/v2';

/**
 * CircleCI's API v3 - contexts, organizations, the orb registry (packages,
 * versions, categories), namespaces and self-hosted runners.
 *
 * Published since October 2026: the reference is at
 * https://circleci.com/docs/api/v3/ and the OpenAPI document at
 * https://circleci.com/fullopenapi.json. It answers the same personal API
 * token as v2, and is available on CircleCI cloud only.
 *
 * A single entity is `{"data": {"id","attributes","references"}}`, a list is
 * `{"data": [...], "page": {"next","prev"}}`, pagination is
 * `page[cursor]=`/`page[limit]=`, and filters are `filter[key]=value`. None of
 * it matches v2's plain `page-token=`/bare query convention.
 *
 * CircleCI shuts its older GraphQL API (`graphql-unstable`) down on
 * 2027-01-01. The operations this plugin ran there now run here, except the
 * one that removed a namespace alias, which v3 has no route for:
 * https://circleci.com/changelog/deprecation-of-graphql-unstable-api-january-1st-2027/
 */
const CIRCLECI_V3_BASE = 'https://circleci.com/api/v3';

/**
 * CircleCI's legacy v1.1 API.
 *
 * Superseded by v2 for almost everything, but still live and still the only
 * way to reach a job by its plain number rather than its v2/v3 UUID -
 * `GET /project/{vcs}/{org}/{project}/{build_num}` and its `/artifacts` and
 * `/tests` siblings. Confirmed live 2026-08-16.
 *
 * Only those three GET routes are used. The v1 and v1.1 routes CircleCI
 * retires on 2027-02-01 are the POST trigger and rerun ones, which this plugin
 * never called:
 * https://circleci.com/changelog/deprecation-of-v1-and-v1-1-trigger-and-rerun-apis-february-1-2027/
 *
 * **The job-detail response embeds the triggering commit's author email**
 * under `all_commit_details[].author_email` - confirmed live, on this
 * project's own history. Never mirrored, never logged; the account holder's
 * email is a secret-scanner needle for this integration the same way
 * Habitica's `auth.local.email` was.
 */
const CIRCLECI_V1_BASE = 'https://circleci.com/api/v1.1';

/**
 * 300 requests per window, confirmed from live response headers
 * (`x-ratelimit-limit: 300`). The window's **length** is not configured here:
 * `x-ratelimit-reset` held steady at `1` across three rapid successive calls
 * rather than counting down, which is the shape of a window-length field, not
 * a countdown-to-reset field - the header name looks like the latter and
 * behaves like the former, so it is deliberately left unconfigured rather than
 * fed to `RateLimitConfig.headerNames.resetTime`, which expects a countdown.
 * A real 429 was not induced to find the true unit: this integration's build
 * needs the same 300-request budget the client itself will run on, and
 * spending it to pin down a value only relevant to a rare throttle was not
 * worth the trade. `retry-after` is honoured if CircleCI sends one; the
 * exponential backoff below stands on its own if not.
 */
const CIRCLECI_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

export class CircleCIAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
		public readonly code?: string,
		/**
		 * Milliseconds, matching `ApiError.retryAfter`'s own unit
		 * (`packages/corsair/async-core/ApiError.ts`) - carried through so
		 * a caller can honour the server's real backoff window instead of
		 * retrying blind. `wrapError` below populates it.
		 */
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'CircleCIAPIError';
	}
}

function buildConfig(base: string, apiToken: string): OpenAPIConfig {
	return {
		BASE: base,
		VERSION: '2',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			// The recommended scheme per CircleCI's own OpenAPI spec, confirmed
			// live to behave identically to the `Circle-Token` header and HTTP
			// Basic. A **personal** API token, not a project token - the spec's
			// own security-scheme descriptions warn "Project API tokens are not
			// supported for API v2. Use a personal API token," and that applies
			// to v3 and v1.1 too, confirmed live with the same personal token.
			Authorization: `Bearer ${apiToken}`,
		},
	};
}

export type CircleCIRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: Record<string, unknown>;
	/**
	 * An array value is serialised as a repeated key
	 * (`?branches=a&branches=b`), which is what CircleCI's own spec examples
	 * for `branches` and `project-names` document - confirmed to be exactly
	 * what the shared transport's query builder already does for an array
	 * value, so no special-casing is needed here.
	 */
	query?: Record<string, string | number | boolean | string[] | undefined>;
};

/** Issues a request against the documented REST v2 API. */
export async function makeCircleCIRequest<T>(
	endpoint: string,
	apiToken: string,
	options: CircleCIRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json',
		query,
	};

	try {
		return await request<T>(
			buildConfig(CIRCLECI_V2_BASE, apiToken),
			requestOptions,
			{
				rateLimitConfig: CIRCLECI_RATE_LIMIT_CONFIG,
			},
		);
	} catch (error) {
		throw wrapError(error);
	}
}

/**
 * Issues a request against API v3 and unwraps its `{"data": ...}` envelope to
 * the caller's shape.
 *
 * A response that does not carry a top-level `data` key is returned as-is,
 * so a route this integration has not yet met does not silently come back
 * `undefined`.
 */
export async function makeCircleCIV3Request<T>(
	endpoint: string,
	apiToken: string,
	options: CircleCIRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json',
		query,
	};

	try {
		const response = await request<unknown>(
			buildConfig(CIRCLECI_V3_BASE, apiToken),
			requestOptions,
			{ rateLimitConfig: CIRCLECI_RATE_LIMIT_CONFIG },
		);
		if (
			response !== null &&
			typeof response === 'object' &&
			'data' in response
		) {
			return (response as { data: T }).data;
		}
		return response as T;
	} catch (error) {
		throw wrapError(error);
	}
}

/**
 * Issues a request against a REST v3 **list** route and preserves the
 * pagination cursor `makeCircleCIV3Request` above discards.
 *
 * The real envelope is `{"data": [...], "page": {"next": ..., "prev": ...}}`
 * (see "A collection" in https://circleci.com/docs/api/v3/conventions.md); the
 * last page leaves `page` out altogether. Reshaped to
 * `{"items": [...], "page": {...}}` rather than unwrapped to a bare array, so a caller can see whether more pages exist and
 * what cursor to ask for next. `makeCircleCIV3Request` stays as it is for the
 * single-entity v3 routes (`namespaces.ts`'s name lookups), which have no
 * `page` object to lose in the first place.
 *
 * A bare array response is also accepted, as `items` with no `page` -
 * `makeCircleCIV3Request` above extends the same tolerance to an unwrapped
 * single entity, for the same reason: a route this integration has not met
 * in exactly the confirmed shape should not be assumed to match it.
 *
 * **Anything else throws, rather than defaulting to an empty list.** An
 * earlier version of this function read `response.data ?? []`, so a
 * malformed or unexpected response - `null`, a validation-error object
 * shaped nothing like a list, a future API change - silently resolved to
 * zero items instead of surfacing a failure. A caller reading "0 results" as
 * "the account has none" has no way to tell that apart from "the response
 * could not be understood," which is a strictly worse outcome than a thrown
 * error. The error names the kind of value received, never its content, which
 * can be a customer's.
 */
export async function makeCircleCIV3ListRequest<T>(
	endpoint: string,
	apiToken: string,
	options: CircleCIRequestOptions = {},
): Promise<{
	items: T[];
	page?: { next?: string | null; prev?: string | null };
}> {
	const { method = 'GET', body, query } = options;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json',
		query,
	};

	try {
		const response = await request<unknown>(
			buildConfig(CIRCLECI_V3_BASE, apiToken),
			requestOptions,
			{ rateLimitConfig: CIRCLECI_RATE_LIMIT_CONFIG },
		);

		if (Array.isArray(response)) {
			return { items: response as T[], page: undefined };
		}
		if (
			response !== null &&
			typeof response === 'object' &&
			Array.isArray((response as { data?: unknown }).data)
		) {
			const envelope = response as {
				data: T[];
				page?: { next?: string | null; prev?: string | null };
			};
			return { items: envelope.data, page: envelope.page };
		}

		throw new CircleCIAPIError(
			`CircleCI v3 list response did not match either the {"data": [...]} envelope or a bare array: received ${response === null ? 'null' : typeof response}`,
		);
	} catch (error) {
		throw wrapError(error);
	}
}

/**
 * Issues a request against the legacy v1.1 API.
 *
 * v1.1 predates the `corsair/http` request helper's assumptions least of any
 * transport here, but its response bodies are ordinary JSON, so the shared
 * helper is still used rather than a raw `fetch` - unlike Habitica's
 * non-JSON exports, there is no transport mismatch to work around, only an
 * older base URL and an older, flatter response shape.
 */
export async function makeCircleCIV1Request<T>(
	endpoint: string,
	apiToken: string,
	options: CircleCIRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json',
		query,
	};

	try {
		return await request<T>(
			buildConfig(CIRCLECI_V1_BASE, apiToken),
			requestOptions,
			{
				rateLimitConfig: CIRCLECI_RATE_LIMIT_CONFIG,
			},
		);
	} catch (error) {
		throw wrapError(error);
	}
}

function wrapError(error: unknown): CircleCIAPIError {
	if (error instanceof CircleCIAPIError) return error;
	if (error instanceof Error) {
		// The shared `request` helper throws `ApiError`, which carries `status`
		// and (when the server sent one) `retryAfter` in milliseconds. Both are
		// read structurally rather than importing `ApiError` for an `instanceof`
		// check, matching how this file already treats the shared transport's
		// errors as an untyped carrier elsewhere.
		const carrier = error as unknown as {
			status?: unknown;
			retryAfter?: unknown;
		};
		const status =
			typeof carrier.status === 'number' ? carrier.status : undefined;
		const retryAfter =
			typeof carrier.retryAfter === 'number' ? carrier.retryAfter : undefined;
		return new CircleCIAPIError(error.message, status, undefined, retryAfter);
	}
	return new CircleCIAPIError('Unknown error');
}

export {
	CIRCLECI_RATE_LIMIT_CONFIG,
	CIRCLECI_V1_BASE,
	CIRCLECI_V2_BASE,
	CIRCLECI_V3_BASE,
};
