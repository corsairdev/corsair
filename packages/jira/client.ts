import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { request } from 'corsair/http';

export class JiraAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'JiraAPIError';
	}
}

const JIRA_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'Retry-After',
	},
};

/**
 * A site URL without surrounding spaces or trailing slashes. A loop, not a
 * regex: /\/+$/ backtracks badly on input with many slashes.
 */
export function normalizeJiraSiteUrl(url: string): string {
	const trimmed = url.trim();
	let end = trimmed.length;
	while (end > 0 && trimmed.charCodeAt(end - 1) === 47 /* '/' */) end--;
	return trimmed.slice(0, end);
}

function sanitizeCloudUrl(url: string): string {
	return normalizeJiraSiteUrl(url);
}

const ATLASSIAN_API_BASE = 'https://api.atlassian.com';
const ACCESSIBLE_RESOURCES_URL = `${ATLASSIAN_API_BASE}/oauth/token/accessible-resources`;
const ACCESSIBLE_RESOURCES_TIMEOUT_MS = 30_000;
const OAUTH_KEY_PREFIX = 'atlassian-oauth:';

/**
 * The key an OAuth or managed connection hands the client: the site's cloud id
 * and the access token. Atlassian OAuth calls go to
 * api.atlassian.com/ex/jira/{cloudId} with a Bearer token, while an API token
 * goes to the site URL with Basic auth, so the client needs both.
 * https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/
 */
export function packJiraOAuthKey(cloudId: string, accessToken: string): string {
	return `${OAUTH_KEY_PREFIX}${cloudId}:${accessToken}`;
}

/** Where a call goes and how it authenticates, read from the key. */
export function jiraTarget(
	apiKey: string,
	cloudUrl: string,
): { siteBase: string; authorization: string } {
	if (apiKey.startsWith(OAUTH_KEY_PREFIX)) {
		const rest = apiKey.slice(OAUTH_KEY_PREFIX.length);
		const sep = rest.indexOf(':');
		const cloudId = sep > 0 ? rest.slice(0, sep) : '';
		const accessToken = sep > 0 ? rest.slice(sep + 1) : '';
		if (!cloudId || !accessToken) {
			throw new JiraAPIError(
				'The Jira OAuth key is missing its cloud id or token.',
			);
		}
		return {
			siteBase: `${ATLASSIAN_API_BASE}/ex/jira/${encodeURIComponent(cloudId)}`,
			authorization: `Bearer ${accessToken}`,
		};
	}
	return {
		siteBase: sanitizeCloudUrl(cloudUrl),
		// Jira Cloud API tokens use Basic auth: base64(email:apiToken)
		authorization: `Basic ${Buffer.from(apiKey).toString('base64')}`,
	};
}

export type JiraCloudResource = { id: string; url: string };

function isJiraResource(value: unknown): value is JiraCloudResource & {
	scopes: string[];
} {
	if (!value || typeof value !== 'object') return false;
	const resource = value as Record<string, unknown>;
	return (
		typeof resource.id === 'string' &&
		typeof resource.url === 'string' &&
		Array.isArray(resource.scopes) &&
		resource.scopes.some(
			(scope) => typeof scope === 'string' && scope.includes('jira'),
		)
	);
}

/**
 * The Jira site an OAuth token can reach. Prefers the configured or stored site
 * URL; otherwise the first Jira site Atlassian lists, since a managed connection
 * has no way to name one.
 * https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/#3-1-get-the-cloudid-for-your-site
 */
export async function resolveJiraCloudResource(
	accessToken: string,
	cloudUrl?: string | null,
): Promise<JiraCloudResource> {
	const response = await fetch(ACCESSIBLE_RESOURCES_URL, {
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${accessToken}`,
		},
		signal: AbortSignal.timeout(ACCESSIBLE_RESOURCES_TIMEOUT_MS),
	});
	if (!response.ok) {
		throw new JiraAPIError(
			`Failed to find the Jira site for this account (${response.status}).`,
			String(response.status),
		);
	}

	const payload = (await response.json()) as unknown;
	const resources = Array.isArray(payload)
		? payload.filter(isJiraResource)
		: [];
	if (resources.length === 0) {
		throw new JiraAPIError('Atlassian returned no Jira site for this account.');
	}

	const wanted = cloudUrl ? sanitizeCloudUrl(cloudUrl) : undefined;
	const match = wanted
		? resources.find((resource) => sanitizeCloudUrl(resource.url) === wanted)
		: undefined;
	if (wanted && !match) {
		throw new JiraAPIError(
			`This Atlassian account can't reach the Jira site ${wanted}.`,
		);
	}
	const selected = match ?? resources[0]!;
	return { id: selected.id, url: selected.url };
}

/**
 * Makes a request to the Jira REST API v3.
 * The apiKey is "email:apiToken" for Basic auth, or a key from
 * packJiraOAuthKey for an OAuth or managed connection.
 */
export async function makeJiraRequest<T>(
	endpoint: string,
	apiKey: string,
	cloudUrl: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;
	const { siteBase, authorization } = jiraTarget(apiKey, cloudUrl);

	const config: OpenAPIConfig = {
		BASE: `${siteBase}/rest/api/3`,
		VERSION: '3',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			Accept: 'application/json',
			Authorization: authorization,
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
		// Allow query params for GET and DELETE (DELETE with query is used by Jira for some endpoints)
		query: method === 'GET' || method === 'DELETE' ? query : undefined,
	};

	const response = await request<T>(config, requestOptions, {
		rateLimitConfig: JIRA_RATE_LIMIT_CONFIG,
	});

	return response;
}

/**
 * Uploads a file attachment to a Jira issue using multipart/form-data.
 * The Jira attachments endpoint requires this format and rejects JSON bodies.
 *
 * Provide either:
 * - file.content: base64-encoded file content (for any file type — images, PDFs, etc.)
 * - file.url: a URL to fetch the file from; mime type is auto-detected from the response
 */
export async function uploadJiraAttachment<T>(
	issueIdOrKey: string,
	apiKey: string,
	cloudUrl: string,
	file: {
		name: string;
		mimeType?: string;
	} & ({ content: string; url?: never } | { url: string; content?: never }),
): Promise<T> {
	let buffer: Buffer;
	let mimeType = file.mimeType;

	if (file.url) {
		const fetched = await fetch(file.url);
		if (!fetched.ok) {
			throw new JiraAPIError(
				`Failed to fetch file from URL: ${fetched.status} ${fetched.statusText}`,
				String(fetched.status),
			);
		}
		buffer = Buffer.from(await fetched.arrayBuffer());
		mimeType ??=
			fetched.headers.get('content-type')?.split(';')[0] ??
			'application/octet-stream';
	} else {
		buffer = Buffer.from(file.content!, 'base64');
		mimeType ??= 'application/octet-stream';
	}

	const formData = new FormData();
	const blob = new Blob([new Uint8Array(buffer)], { type: mimeType });
	formData.append('file', blob, file.name);

	const { siteBase, authorization } = jiraTarget(apiKey, cloudUrl);
	const response = await fetch(
		`${siteBase}/rest/api/3/issue/${issueIdOrKey}/attachments`,
		{
			method: 'POST',
			headers: {
				Authorization: authorization,
				'X-Atlassian-Token': 'no-check',
				Accept: 'application/json',
				// Content-Type is intentionally omitted — fetch sets it with the multipart boundary
			},
			body: formData,
		},
	);

	if (!response.ok) {
		const text = await response.text();
		throw new JiraAPIError(
			`Failed to upload attachment: ${response.status} ${text}`,
			String(response.status),
		);
	}
	// response.json() returns Promise<any> from the Fetch API; cast to Promise<T> here
	// because the caller is responsible for validating the shape via JiraEndpointOutputSchemas.
	return response.json() as Promise<T>;
}

/**
 * Makes a request to the Jira Agile REST API v1.0 (for boards/sprints).
 * The apiKey is "email:apiToken" for Basic auth, or a key from
 * packJiraOAuthKey for an OAuth or managed connection.
 */
export async function makeJiraAgileRequest<T>(
	endpoint: string,
	apiKey: string,
	cloudUrl: string,
	options: {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;
	const { siteBase, authorization } = jiraTarget(apiKey, cloudUrl);

	const config: OpenAPIConfig = {
		BASE: `${siteBase}/rest/agile/1.0`,
		VERSION: '1.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			Accept: 'application/json',
			Authorization: authorization,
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
		query: method === 'GET' || method === 'DELETE' ? query : undefined,
	};

	const response = await request<T>(config, requestOptions, {
		rateLimitConfig: JIRA_RATE_LIMIT_CONFIG,
	});

	return response;
}
