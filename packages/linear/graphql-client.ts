import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';

/**
 * The transport for the generated operations (endpoints/generated): one
 * GraphQL request to `https://api.linear.app/graphql`, with the key or
 * `Bearer <OAuth token>` in `Authorization`, as the hand-written operations
 * send it. Unlike `makeLinearRequest`, an HTTP error stays core's `ApiError`
 * (status and Retry-After intact, so core's 429 retry and OAuth refresh see
 * it) with the request data stripped, and a GraphQL error answered with HTTP
 * 200 becomes a `LinearGraphQLError` with the status the same failure would
 * have over REST.
 */
export const LINEAR_GRAPHQL_URL = 'https://api.linear.app/graphql';
const LINEAR_TIMEOUT_MS = 30_000;

/**
 * Linear allows an API key 5,000 requests and 6,000,000 complexity points an
 * hour (`x-ratelimit-requests-*`, `x-ratelimit-complexity-*`). Core retries a
 * 429 three times.
 */
export const LINEAR_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-ratelimit-requests-reset',
		remaining: 'x-ratelimit-requests-remaining',
		limit: 'x-ratelimit-requests-limit',
	},
};

export type LinearGraphQLCall = {
	/** One GraphQL operation. */
	query: string;
	/** The root field it calls. */
	field: string;
	// `unknown` because variables are validated per operation before they get here.
	variables: Record<string, unknown>;
};

type GraphQLErrorEntry = {
	// `unknown` because GraphQL error entries are provider JSON, narrowed field by field below.
	message?: unknown;
	path?: unknown;
	extensions?: { code?: unknown; statusCode?: unknown };
};

/**
 * A GraphQL error Linear answered with HTTP 200: a missing record ("Entity
 * not found"), a forbidden action, a bad argument, or a payload that came
 * back `success: false`. Messages are scrubbed of every value sent.
 */
export class LinearGraphQLError extends Error {
	readonly status: number;
	/** `extensions.code` of each error (`INPUT_ERROR`, `FORBIDDEN`, `RATELIMITED`, ...). */
	readonly codes: string[];
	readonly messages: string[];

	constructor(status: number, messages: string[], codes: string[]) {
		const code = codes.find((entry) => entry.length > 0);
		const text = messages.join('; ') || 'request failed';
		super(
			`Linear ${status}${code ? ` ${code}` : ''}: ${text.length > 480 ? `${text.slice(0, 477)}...` : text}`,
		);
		this.name = 'LinearGraphQLError';
		this.status = status;
		this.codes = codes;
		this.messages = messages;
	}
}

export function linearGraphQLStatus(
	codes: readonly string[],
	messages: readonly string[],
	statusCodes: readonly number[],
): number {
	if (codes.includes('AUTHENTICATION_ERROR')) return 401;
	if (codes.includes('FORBIDDEN')) return 403;
	if (codes.includes('RATELIMITED')) return 429;
	const text = messages.join(' ').toLowerCase();
	if (text.includes('entity not found') || text.includes('could not find')) {
		return 404;
	}
	return statusCodes.find((code) => code >= 400 && code < 600) ?? 400;
}

const REDACTED = '[REDACTED]';
/** Sent strings shorter than this are matched as whole words only. */
const WHOLE_WORD_BELOW = 6;

export type SentString = { text: string; wholeWord: boolean };

/**
 * Every string in the variables (titles, emails, ids) at any depth, plus the
 * key, longest first.
 */
// `unknown` because a variable is any JSON value.
export function linearSentStrings(
	// `unknown` because variables are any JSON value.
	variables: unknown,
	key: string,
): SentString[] {
	const found = new Map<string, boolean>();
	if (key) found.set(key, false);
	const bare = key.replace(/^Bearer\s+/i, '');
	if (bare) found.set(bare, false);
	// `unknown` because a variable is any JSON value.
	const stack: unknown[] = [variables];
	// Each object is scanned once, so a filter that contains itself can't loop.
	const visited = new Set<object>();
	while (stack.length > 0) {
		const value = stack.pop();
		if (typeof value === 'string') {
			if (value.length >= 2 && !found.has(value)) {
				found.set(value, value.length < WHOLE_WORD_BELOW);
			}
		} else if (typeof value === 'object' && value !== null) {
			if (visited.has(value)) continue;
			visited.add(value);
			stack.push(...(Array.isArray(value) ? value : Object.values(value)));
		}
	}
	for (const [text, wholeWord] of [...found]) {
		// A value with quotes or newlines comes back JSON-escaped in a message.
		const escaped = JSON.stringify(text).slice(1, -1);
		if (escaped !== text && !found.has(escaped)) found.set(escaped, wholeWord);
	}
	return [...found]
		.map(([text, wholeWord]) => ({ text, wholeWord }))
		.sort((a, b) => b.text.length - a.text.length);
}

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** A message with every sent value replaced by [REDACTED]. */
export function scrubLinearMessage(
	message: string,
	sent: SentString[],
): string {
	let text = message;
	for (const item of sent) {
		text = item.wholeWord
			? text.replace(
					new RegExp(
						`(?<![A-Za-z0-9])${escapeRegExp(item.text)}(?![A-Za-z0-9])`,
						'g',
					),
					REDACTED,
				)
			: text.split(item.text).join(REDACTED);
	}
	return text;
}

// `unknown` because an error body is whatever JSON (or text) Linear sent.
function errorEntries(body: unknown): GraphQLErrorEntry[] {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return [];
	}
	// `unknown` because the error body is provider JSON until checked here.
	const errors = (body as { errors?: unknown }).errors;
	return Array.isArray(errors) ? (errors as GraphQLErrorEntry[]) : [];
}

function describeEntries(entries: GraphQLErrorEntry[], sent: SentString[]) {
	const messages = entries
		.slice(0, 5)
		.map((entry) =>
			typeof entry?.message === 'string'
				? scrubLinearMessage(entry.message, sent)
				: 'error',
		);
	const codes = entries.map((entry) =>
		typeof entry?.extensions?.code === 'string' ? entry.extensions.code : '',
	);
	const statusCodes = entries
		.map((entry) => entry?.extensions?.statusCode)
		.filter((code): code is number => typeof code === 'number');
	return { messages, codes, statusCodes };
}

/**
 * Core keeps the sent body and headers on `ApiError.request`: the variables
 * (issue titles, emails, tokens for imports) and the key. The error is
 * rebuilt without them, keeping the status and rate-limit fields core and the
 * error handlers read, with Linear's GraphQL messages (scrubbed) as its
 * message so a `RATELIMITED` or validation error says why.
 */
export function withoutLinearRequestData(
	error: ApiError,
	sent: SentString[],
): ApiError {
	const { messages, codes } = describeEntries(errorEntries(error.body), sent);
	const code = codes.find((entry) => entry.length > 0);
	const text =
		messages.join('; ') ||
		(typeof error.body === 'string' && !error.body.trim().startsWith('<')
			? scrubLinearMessage(error.body.trim(), sent).slice(0, 300)
			: '') ||
		error.statusText ||
		'request failed';
	const message = `Linear ${error.status}${code ? ` ${code}` : ''}: ${text}`;
	return new ApiError(
		{
			...error.request,
			body: error.request.body === undefined ? undefined : REDACTED,
			formData: undefined,
			headers: undefined,
		},
		{
			url: error.url,
			ok: false,
			status: error.status,
			statusText: error.statusText,
			body:
				messages.length > 0
					? { errors: messages.map((m) => ({ message: m })) }
					: undefined,
		},
		message.length > 500 ? `${message.slice(0, 497)}...` : message,
		{
			retryAfter: error.retryAfter,
			rateLimitReset: error.rateLimitReset,
			rateLimitRemaining: error.rateLimitRemaining,
			rateLimitLimit: error.rateLimitLimit,
		},
	);
}

/**
 * Sends one GraphQL request and returns `data`. A failure of the root field
 * (no data for it, or an error at its own path) throws LinearGraphQLError.
 * When the only errors sit inside the result (a related record the key can't
 * read), Linear nulls those fields and the rest of the answer is kept, as
 * GraphQL's partial results work.
 */
export async function makeLinearGraphQLRequest(
	key: string,
	call: LinearGraphQLCall,
	// `unknown` because `data` is parsed by the operation's output schema.
): Promise<Record<string, unknown>> {
	const config = {
		BASE: LINEAR_GRAPHQL_URL,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TIMEOUT: LINEAR_TIMEOUT_MS,
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: key,
		},
	} satisfies OpenAPIConfig;
	const options: ApiRequestOptions = {
		method: 'POST',
		url: '',
		body: { query: call.query, variables: call.variables },
		mediaType: 'application/json',
	};
	const sent = linearSentStrings(call.variables, key);
	// `unknown` because the body is untrusted JSON until checked below.
	let body: unknown;
	try {
		// `unknown` because the body is provider JSON until checked below.
		body = await request<unknown>(config, options, {
			rateLimitConfig: LINEAR_RATE_LIMIT_CONFIG,
		});
	} catch (error) {
		if (error instanceof ApiError) throw withoutLinearRequestData(error, sent);
		throw error;
	}
	const record =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? // `unknown` because the body is provider JSON until checked below.
				(body as { data?: unknown })
			: {};
	const data =
		typeof record.data === 'object' && record.data !== null
			? // `unknown` because each root field's data is parsed by its operation's output schema.
				(record.data as Record<string, unknown>)
			: undefined;
	const entries = errorEntries(body);
	const fieldFailed =
		data?.[call.field] === undefined ||
		data[call.field] === null ||
		entries.some(
			(entry) => !Array.isArray(entry?.path) || entry.path.length <= 1,
		);
	if (entries.length > 0 && fieldFailed) {
		const { messages, codes, statusCodes } = describeEntries(entries, sent);
		throw new LinearGraphQLError(
			linearGraphQLStatus(codes, messages, statusCodes),
			messages,
			codes,
		);
	}
	if (!data)
		throw new LinearGraphQLError(502, ['Linear answered without data'], []);
	return data;
}
