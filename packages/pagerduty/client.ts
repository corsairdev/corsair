import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class PagerdutyAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'PagerdutyAPIError';
	}
}

const PAGERDUTY_API_BASE = 'https://api.pagerduty.com';

/**
 * A record's ID for the request path. PagerDuty's are letters and digits, and
 * anything else could reach another route: `schedules/../users` lists every
 * user, for a caller who may only read schedules.
 */
export function recordId(id: string): string {
	if (!/^[A-Za-z0-9_-]+$/.test(id)) {
		throw new PagerdutyAPIError(
			'That is not a PagerDuty ID. IDs are letters and digits, like PIJ90N7.',
			'invalid_id',
		);
	}
	return id;
}

const MAX_DETAILS = 300;

/**
 * Adds what is wrong to a refusal. PagerDuty's message only names the kind of
 * problem, "Arguments Caused Error", and lists the problems next to it:
 * `{ error: { message, errors: ["Assignee cannot be empty"] } }`.
 */
function addDetails(error: ApiError, apiKey: string) {
	// Checked below: a proxy in between may answer with a body of its own.
	const body = error.body as { error?: { errors?: unknown } } | undefined;
	const listed = body?.error?.errors;
	if (!Array.isArray(listed)) return;
	const details = listed
		.filter((detail): detail is string => typeof detail === 'string')
		.join('; ')
		.split(apiKey)
		.join('[redacted]')
		.split(/\s+/)
		.map((word) => (word.includes('@') ? '[email]' : word))
		.join(' ')
		.slice(0, MAX_DETAILS);
	if (details) error.message += `; ${details}`;
}

const PAGERDUTY_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

export async function makePagerdutyRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | string[] | undefined>;
		from?: string;
		authType?: 'api_key' | 'oauth_2' | 'managed';
	} = {},
): Promise<T> {
	const { method = 'GET', body, query, from, authType = 'api_key' } = options;

	// api_key uses PagerDuty's non-standard `Token token=` scheme.
	const authorization =
		authType === 'api_key' ? `Token token=${apiKey}` : `Bearer ${apiKey}`;

	const config: OpenAPIConfig = {
		BASE: PAGERDUTY_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			Accept: 'application/vnd.pagerduty+json;version=2',
			Authorization: authorization,
			...(from && { From: from }),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query: method === 'GET' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions, {
			rateLimitConfig: PAGERDUTY_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) addDetails(error, apiKey);
		throw error;
	}
}
