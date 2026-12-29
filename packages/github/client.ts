import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';
import {
	convertKeysToCamelCase,
	convertKeysToSnakeCase,
	convertQueryKeysToSnakeCase,
} from './utils';

export class GithubAPIError extends Error {
	// The HTTP status, status text, GitHub's body and Retry-After, the fields
	// corsair/http's ApiError carries, so a host that sorts errors by them (the
	// provider refused, not the host failed) can tell this one apart. Set only
	// for an HTTP answer; `code` keeps the status for existing callers.
	declare readonly status?: number;
	declare readonly statusText?: string;
	declare readonly body?: unknown;
	declare readonly retryAfter?: number;

	constructor(
		message: string,
		public readonly code?: number,
		/** GitHub's documentation link for this error, when it sent one. */
		public readonly documentationUrl?: string,
		response?: { statusText?: string; body?: unknown; retryAfter?: number },
	) {
		super(message);
		this.name = 'GithubAPIError';
		if (code !== undefined) {
			Object.assign(this, {
				status: code,
				statusText: response?.statusText,
				body: response?.body,
				...(response?.retryAfter !== undefined
					? { retryAfter: response.retryAfter }
					: {}),
			});
		}
	}
}

const GITHUB_API_BASE = 'https://api.github.com';

// GitHub answers a call the app or token cannot make with 403 and this message:
// "Resource not accessible by integration" (a GitHub App) or "... by personal
// access token". Alone it reads as a bare "Forbidden", which leaves an agent
// nothing to tell the person.
const NOT_ACCESSIBLE_HINTS: Array<[RegExp, string]> = [
	[
		/resource not accessible by integration/i,
		"The GitHub App behind this connection can't do this on this repository: it isn't installed on the account that owns the repository, its installation leaves this repository out, or it lacks the permission this call needs. Add the repository to the app's installation (GitHub Settings → Applications → Installed GitHub Apps → Configure, or the organization's settings), then try again.",
	],
	[
		/resource not accessible by personal access token/i,
		"The access token behind this connection can't do this on this repository: its repository access leaves this repository out, or it lacks the permission this call needs. Give the token access to the repository and that permission (GitHub Settings → Developer settings → Personal access tokens), or use a token that has them, then try again.",
	],
];

// GitHub answers 404, not 403, for a private repository or organization the
// connection can't see, so that its existence isn't revealed. The same 404
// means a missing issue or file, so the hint names both and the missing item
// first.
const NOT_FOUND_HINT =
	"GitHub answers 404 both when this doesn't exist and when it sits in a private repository or organization the connection can't see. Check the owner, name and number first. If they're right, the GitHub App's installation or the token doesn't cover the repository: add it to the app's installation (GitHub Settings → Applications → Installed GitHub Apps → Configure) or give the token access to it.";

/**
 * GitHub's body without the `value` its validation errors echo back: that is
 * the caller's own input (an email address, say), which stays out of errors.
 */
function withoutEchoedValues(body: unknown): unknown {
	if (!body || typeof body !== 'object' || Array.isArray(body)) return body;
	const record = body as Record<string, unknown>;
	const out: Record<string, unknown> = { ...record };
	if (typeof record.message === 'string') {
		out.message = withoutEchoedInput(record.message);
	}
	if (Array.isArray(record.errors)) {
		out.errors = record.errors.map((entry) => {
			if (typeof entry === 'string') return withoutEchoedInput(entry);
			if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
				return entry;
			}
			const { value: _value, ...rest } = entry as Record<string, unknown>;
			if (typeof rest.message === 'string') {
				rest.message = withoutEchoedInput(rest.message);
			}
			return rest;
		});
	}
	return out;
}

// GitHub's schema check quotes the rejected input in its message:
// `For 'properties/milestone', "someone@example.com" is not an integer.` The
// property path stays; the value becomes <value>.
const ECHOED_INPUT = /(For '[^']*', )(?:"(?:[^"\\]|\\.)*"|[^\s,]+)( is not )/g;

function withoutEchoedInput(text: string): string {
	return text.replace(ECHOED_INPUT, '$1<value>$2');
}

function describeFieldError(entry: unknown): string | undefined {
	if (typeof entry === 'string') return entry;
	if (!entry || typeof entry !== 'object') return undefined;
	const { message, field, code } = entry as Record<string, unknown>;
	if (typeof message === 'string' && message.trim()) return message.trim();
	const parts = [field, code].filter(
		(part): part is string => typeof part === 'string' && part.length > 0,
	);
	return parts.length ? parts.join(' ') : undefined;
}

/**
 * Builds the error message from GitHub's own body, `{ message, errors?,
 * documentation_url? }`, so the reason reaches the caller and not only the
 * status text.
 */
export function describeGithubError(
	status: number,
	statusText: string | undefined,
	rawBody: unknown,
	endpoint?: string,
): { message: string; documentationUrl?: string } {
	const body = withoutEchoedValues(rawBody);
	const record =
		body && typeof body === 'object'
			? (body as Record<string, unknown>)
			: undefined;
	const detail =
		typeof record?.message === 'string'
			? record.message.trim()
			: typeof body === 'string'
				? withoutEchoedInput(body.trim().slice(0, 300))
				: '';
	const fieldErrors = Array.isArray(record?.errors)
		? record.errors
				.map(describeFieldError)
				.filter((entry): entry is string => Boolean(entry))
		: [];

	let message = `GitHub ${status}${statusText ? ` ${statusText}` : ''}`;
	if (detail) message += `: ${detail}`;
	if (fieldErrors.length > 0) message += ` (${fieldErrors.join('; ')})`;
	const hint =
		status === 403
			? NOT_ACCESSIBLE_HINTS.find(([pattern]) => pattern.test(detail))?.[1]
			: status === 404 && endpoint && /^\/(repos|orgs)\//.test(endpoint)
				? NOT_FOUND_HINT
				: undefined;
	if (hint) message += `. ${hint}`;

	const documentationUrl =
		typeof record?.documentation_url === 'string'
			? record.documentation_url
			: undefined;
	return { message, documentationUrl };
}

type GithubRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
	accept?: string;
};

export type GithubAuthContext = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

function isUnauthorizedError(error: unknown): boolean {
	return (
		error instanceof GithubAPIError &&
		typeof error.code === 'number' &&
		error.code === 401
	);
}

async function makeGithubRequestWithToken<T>(
	endpoint: string,
	token: string,
	options: GithubRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query, accept } = options;

	const config: OpenAPIConfig = {
		BASE: GITHUB_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
		HEADERS: {
			'Content-Type': 'application/json',
			Accept: accept ?? 'application/vnd.github.v3+json',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body && convertKeysToSnakeCase(body)
				: undefined,
		mediaType: 'application/json',
		query:
			method === 'GET' && query
				? convertQueryKeysToSnakeCase(query)
				: undefined,
	};

	try {
		const response = await request<T>(config, requestOptions);
		// GitHub REST returns snake_case; the plugin is camelCase throughout.
		return convertKeysToCamelCase(response) as T;
	} catch (error) {
		throw toGithubError(error, endpoint);
	}
}

/**
 * GitHub's error as a GithubAPIError: the message carries GitHub's own reason,
 * and `status`, `statusText`, `body` and `retryAfter` stay readable.
 */
function toGithubError(error: unknown, endpoint: string): GithubAPIError {
	if (error instanceof GithubAPIError) return error;
	if (
		error &&
		typeof error === 'object' &&
		'status' in error &&
		typeof error.status === 'number'
	) {
		const statusText =
			'statusText' in error && typeof error.statusText === 'string'
				? error.statusText
				: error instanceof Error
					? error.message
					: undefined;
		const rawBody = 'body' in error ? error.body : undefined;
		const body = withoutEchoedValues(rawBody);
		const { message, documentationUrl } = describeGithubError(
			error.status,
			statusText,
			rawBody,
			endpoint,
		);
		const retryAfter =
			'retryAfter' in error && typeof error.retryAfter === 'number'
				? error.retryAfter
				: undefined;
		return new GithubAPIError(message, error.status, documentationUrl, {
			statusText,
			body,
			retryAfter,
		});
	}
	return new GithubAPIError(
		error instanceof Error ? error.message : 'Unknown error',
	);
}

export async function makeGithubRequest<T>(
	endpoint: string,
	auth: string | GithubAuthContext,
	options: GithubRequestOptions = {},
): Promise<T> {
	const token = typeof auth === 'string' ? auth : auth.key;
	const refreshAuth = typeof auth === 'string' ? undefined : auth._refreshAuth;

	try {
		return await makeGithubRequestWithToken<T>(endpoint, token, options);
	} catch (error) {
		if (isUnauthorizedError(error) && refreshAuth) {
			const freshToken = await refreshAuth();
			return await makeGithubRequestWithToken<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}

/** The REST API version the generated operations were built from. */
export const GITHUB_API_VERSION = '2022-11-28';

/**
 * A request for the generated operations: GitHub's own field names both ways
 * (no camelCase conversion), the pinned API version, and the same errors and
 * 401 refresh as makeGithubRequest.
 */
export async function makeGithubApiRequest<T>(
	auth: string | GithubAuthContext,
	options: ApiRequestOptions,
	host: string = GITHUB_API_BASE,
): Promise<T> {
	const send = (token: string) =>
		request<T>(
			{
				BASE: host,
				VERSION: '',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				TOKEN: token,
				HEADERS: {
					Accept: 'application/vnd.github+json',
					'X-GitHub-Api-Version': GITHUB_API_VERSION,
				},
			},
			options,
		).catch((error: unknown) => {
			throw toGithubError(error, options.url);
		});
	const token = typeof auth === 'string' ? auth : auth.key;
	const refreshAuth = typeof auth === 'string' ? undefined : auth._refreshAuth;
	try {
		return await send(token);
	} catch (error) {
		if (isUnauthorizedError(error) && refreshAuth) {
			return await send(await refreshAuth());
		}
		throw error;
	}
}
