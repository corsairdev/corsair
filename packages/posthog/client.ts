import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import {
	ApiError,
	BaseWebhookHandler,
	request,
	verifyHmacSignature,
} from 'corsair/http';
import { z } from 'zod';
import type {
	PostHogEventMap,
	PostHogEventName,
	PostHogWebhookPayload,
} from './webhooks/types';

export class PostHogAPIError extends Error {
	public readonly status?: number;
	public readonly statusText?: string;
	// unknown because PostHog error bodies differ by endpoint (DRF errors,
	// query errors, capture errors); callers read `detail` defensively.
	public readonly body?: unknown;
	public readonly retryAfter?: number;

	constructor(
		message: string,
		public readonly code?: string,
		options?: { cause?: Error },
	) {
		super(message, options);
		this.name = 'PostHogAPIError';

		// A PostHogAPIError that wraps another one (the current-project lookup
		// does) keeps its HTTP status, so the 429 and 5xx handlers still match.
		const cause = options?.cause;
		if (cause instanceof ApiError || cause instanceof PostHogAPIError) {
			this.status = cause.status;
			this.statusText = cause.statusText;
			this.body = cause.body;
			this.retryAfter = cause.retryAfter;
		}
	}
}

/** Capture (ingestion) host used when the region is unknown, as before. */
const POSTHOG_CAPTURE_DEFAULT_BASE = 'https://app.posthog.com';
export const POSTHOG_US_HOST = 'https://us.posthog.com';
export const POSTHOG_EU_HOST = 'https://eu.posthog.com';

export const PERSONAL_KEY_REQUIRED_MESSAGE =
	'PostHog read actions need a personal API key (phx_...) with read scopes, or a PostHog sign-in through Corsair; reconnect PostHog with one of them.';

export const PROJECT_ID_REQUIRED_MESSAGE =
	'PostHog read actions need the project id; add it to the PostHog connection or pass project_id.';

export const WRITE_PROJECT_ID_REQUIRED_MESSAGE =
	'PostHog writes through a PostHog sign-in need the project id: pass project_id, or add it to the PostHog connection (list projects with projects.list).';

export const CAPTURE_PROJECT_ID_REQUIRED_MESSAGE =
	'PostHog capture through a PostHog sign-in needs the project id on the connection: add project_id to the PostHog connection (list projects with projects.list).';

/**
 * What the key builder hands every endpoint. `key` is whatever the connection
 * holds: a project token (phc_...), a personal API key (phx_...) or an OAuth
 * access token (pha_...) from signing in through Corsair.
 */
export const PostHogCredentialsSchema = z.object({
	key: z.string().min(1),
	projectId: z.string().min(1).optional(),
	host: z.string().min(1).optional(),
});

export type PostHogCredentials = z.infer<typeof PostHogCredentialsSchema>;

export function packPostHogCredentials(
	credentials: PostHogCredentials,
): string {
	return JSON.stringify(credentials);
}

/** Reads packed credentials; a bare string (older callers) is treated as the key. */
export function unpackPostHogCredentials(raw: string): PostHogCredentials {
	if (raw.trim().startsWith('{')) {
		try {
			return PostHogCredentialsSchema.parse(JSON.parse(raw));
		} catch {
			// fall through: not our JSON, treat the whole string as the key
		}
	}
	return { key: raw };
}

export function isPersonalApiKey(key: string): boolean {
	return key.startsWith('phx_');
}

/** An OAuth access token, from signing in to PostHog through Corsair. */
export function isOAuthAccessToken(key: string): boolean {
	return key.startsWith('pha_');
}

/**
 * True for the keys PostHog's private API takes: a personal key or an OAuth
 * access token. Both go as a Bearer token to the person's region.
 */
export function canCallPrivateApi(key: string): boolean {
	return isPersonalApiKey(key) || isOAuthAccessToken(key);
}

function normalizeHost(host: string): string {
	const withProtocol = /^https?:\/\//i.test(host) ? host : `https://${host}`;
	return withProtocol.replace(/\/+$/, '');
}

// OAuth access tokens are replaced every hour or so, and each new one gets its
// own entries below, so the caches drop their oldest entry past this size.
const MAX_CACHED_KEYS = 1000;

function remember<V>(cache: Map<string, V>, key: string, value: V): void {
	cache.delete(key);
	cache.set(key, value);
	if (cache.size > MAX_CACHED_KEYS) {
		const oldest = cache.keys().next().value;
		if (oldest !== undefined) cache.delete(oldest);
	}
}

// Which region a personal key or OAuth token works in, learned on first use.
const resolvedHosts = new Map<string, string>();
/** How long a project token looked up with a personal key is reused. */
export const CAPTURE_TOKEN_TTL_MS = 10 * 60 * 1000;

// Project token per private-API key + project, for capture with a phx_ key
// or an OAuth token.
const captureTokens = new Map<string, { token: string; expiresAt: number }>();
// Lookups in flight, so concurrent cold-start captures share one request.
const captureTokenLookups = new Map<string, Promise<string>>();

// The person's current project per OAuth token, for reads on a connection
// with no project id (Hub does not store one when someone signs in).
const currentProjects = new Map<string, string>();
const currentProjectLookups = new Map<string, Promise<string>>();

/** Test hook: forget learned regions, projects and project tokens. */
export function resetPostHogClientCache(): void {
	resolvedHosts.clear();
	captureTokens.clear();
	captureTokenLookups.clear();
	currentProjects.clear();
	currentProjectLookups.clear();
}

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * A personal key or OAuth token can read and change the whole project, so it
 * only goes over HTTPS; plain http is allowed for a self-hosted PostHog on
 * this machine.
 */
function assertSafeHostForPersonalKey(host: string): void {
	const url = new URL(host);
	if (url.protocol === 'http:' && !LOCAL_HOSTS.has(url.hostname)) {
		throw new PostHogAPIError(
			`Refusing to send a PostHog personal API key or OAuth token over plain http to ${url.hostname}; use an https host.`,
			'insecure_host',
		);
	}
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

// These endpoints take a POST but only read: `/query/` (HogQL and the other
// query kinds), `/logs/query/`, and the two error tracking queries. Matched on
// the path template.
const READ_ONLY_POST_PATH =
	/^\/api\/(?:projects|environments)\/\{project_id\}\/(?:(?:logs\/)?query|error_tracking\/query\/issue(?:_events)?)\/$/;

/** True for a request that changes nothing in PostHog. */
export function isReadRequest(method: HttpMethod, path: string): boolean {
	return (
		method === 'GET' || (method === 'POST' && READ_ONLY_POST_PATH.test(path))
	);
}

/**
 * What a call does with the project it resolves. Only a read may fall back to
 * an OAuth token's current project: the person can switch it in PostHog
 * between token refreshes, and a write must not follow them there unseen.
 */
type ProjectUse = 'read' | 'write' | 'capture';

type PostHogQuery = Record<
	string,
	string | number | boolean | string[] | undefined
>;

// The body is any JSON object PostHog accepts; each endpoint's zod input
// schema has already validated what goes into it.
export type PostHogApiOptions = {
	method?: HttpMethod;
	// JSON request body; each endpoint's input schema has already checked its fields.
	body?: Record<string, unknown>;
	query?: PostHogQuery;
	/** Overrides the connection's project for this call. */
	projectId?: string | number;
	/** Resolves with the file's bytes instead of parsed JSON. */
	binary?: boolean;
	/**
	 * Fails at once when PostHog's limit is reached. For recordings it can ask
	 * for a wait of several minutes, longer than a caller can sit through.
	 */
	noWait?: boolean;
};

/** Reads PostHog's Retry-After for the error, and never waits for it. */
const NO_WAIT_RATE_LIMIT: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: { retryAfter: 'retry-after' },
};

async function sendPostHogRequest<T>(
	base: string,
	endpoint: string,
	token: string,
	options: {
		method?: HttpMethod;
		// JSON request body; each endpoint's input schema has already checked its fields.
		body?: Record<string, unknown>;
		query?: PostHogQuery;
		binary?: boolean;
		noWait?: boolean;
	},
): Promise<T> {
	const { method = 'GET', body, query, binary, noWait } = options;

	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: token,
		HEADERS: {
			'Content-Type': 'application/json',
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
		query,
		...(binary ? { responseType: 'binary' as const } : {}),
	};

	try {
		return await request<T>(
			config,
			requestOptions,
			noWait ? { rateLimitConfig: NO_WAIT_RATE_LIMIT } : undefined,
		);
	} catch (error) {
		if (error instanceof ApiError) {
			throw new PostHogAPIError(error.message, String(error.status), {
				cause: error,
			});
		}
		if (error instanceof Error) {
			throw new PostHogAPIError(error.message);
		}
		throw new PostHogAPIError('Unknown error');
	}
}

/**
 * Capture request (`/capture/`, `/batch/`). The token goes in the body as
 * `api_key`; `base` defaults to the legacy US ingestion host.
 */
export async function makePostHogRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		method?: HttpMethod;
		// JSON request body; each endpoint's input schema has already checked its fields.
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | undefined>;
		base?: string;
	} = {},
): Promise<T> {
	const { method = 'POST', body, query, base } = options;
	return sendPostHogRequest<T>(
		base ?? POSTHOG_CAPTURE_DEFAULT_BASE,
		endpoint,
		apiKey,
		{ method, body, query: method === 'GET' ? query : undefined },
	);
}

function requirePersonalKey(credentials: PostHogCredentials): string {
	if (!canCallPrivateApi(credentials.key)) {
		throw new PostHogAPIError(PERSONAL_KEY_REQUIRED_MESSAGE, 'personal_key');
	}
	return credentials.key;
}

/**
 * The project a call goes to: the per-call override, then the connection's
 * project id. An OAuth token with neither reads from the person's current
 * project in PostHog; its writes and captures are refused.
 */
async function resolveProjectId(
	credentials: PostHogCredentials,
	use: ProjectUse,
	override?: string | number,
	noWait?: boolean,
): Promise<string> {
	if (override !== undefined) {
		const projectId = String(override);
		if (projectId) return projectId;
		throw new PostHogAPIError(PROJECT_ID_REQUIRED_MESSAGE, 'project_id');
	}
	if (credentials.projectId) return credentials.projectId;
	if (isOAuthAccessToken(credentials.key)) {
		if (use === 'read') return currentProjectFor(credentials, noWait);
		throw new PostHogAPIError(
			use === 'capture'
				? CAPTURE_PROJECT_ID_REQUIRED_MESSAGE
				: WRITE_PROJECT_ID_REQUIRED_MESSAGE,
			'project_id',
		);
	}
	throw new PostHogAPIError(PROJECT_ID_REQUIRED_MESSAGE, 'project_id');
}

/**
 * The person's current project (`team.id` from `/api/users/@me/`), looked up
 * once per OAuth token. A 401 is passed on so the token can be refreshed, and
 * a 429 because it says how long to wait; any other failure gives the usual "need the project id" error.
 */
async function currentProjectFor(
	credentials: PostHogCredentials,
	noWait?: boolean,
): Promise<string> {
	const known = currentProjects.get(credentials.key);
	if (known) return known;

	// A caller that waits out a limit doesn't share a lookup with one that won't.
	const lookupKey = `${noWait ? 'no-wait' : 'wait'}:${credentials.key}`;
	let lookup = currentProjectLookups.get(lookupKey);
	if (!lookup) {
		lookup = lookUpCurrentProject(credentials, noWait).finally(() => {
			currentProjectLookups.delete(lookupKey);
		});
		currentProjectLookups.set(lookupKey, lookup);
	}
	return lookup;
}

type PostHogMe = { team?: { id?: number | string | null } | null };

async function lookUpCurrentProject(
	credentials: PostHogCredentials,
	noWait?: boolean,
): Promise<string> {
	let me: PostHogMe;
	try {
		me = await makePostHogApiRequest<PostHogMe>(
			{ key: credentials.key, host: credentials.host },
			'/api/users/@me/',
			{ noWait },
		);
	} catch (error) {
		if (
			error instanceof PostHogAPIError &&
			(error.status === 401 || error.status === 429)
		)
			throw error;
		throw new PostHogAPIError(PROJECT_ID_REQUIRED_MESSAGE, 'project_id', {
			cause: error instanceof Error ? error : undefined,
		});
	}
	const teamId = me?.team?.id;
	if (teamId === undefined || teamId === null || teamId === '') {
		throw new PostHogAPIError(PROJECT_ID_REQUIRED_MESSAGE, 'project_id');
	}
	const projectId = String(teamId);
	remember(currentProjects, credentials.key, projectId);
	return projectId;
}

/**
 * Private API request with a personal API key or an OAuth access token.
 * `path` may contain `{project_id}`, filled from `options.projectId` or the
 * credentials. An OAuth token without either reads from the person's current
 * project; a write needs one of them. Without a configured host the US cloud
 * is tried first; a 401 there retries once on the EU cloud, and the host
 * that answered is remembered for the key.
 */
export async function makePostHogApiRequest<T>(
	credentials: PostHogCredentials,
	path: string,
	options: PostHogApiOptions = {},
): Promise<T> {
	const key = requirePersonalKey(credentials);
	const { projectId: projectOverride, ...requestOptions } = options;
	const use: ProjectUse = isReadRequest(requestOptions.method ?? 'GET', path)
		? 'read'
		: 'write';
	const endpoint = path.includes('{project_id}')
		? path.replace(
				'{project_id}',
				encodeURIComponent(
					await resolveProjectId(
						credentials,
						use,
						projectOverride,
						requestOptions.noWait,
					),
				),
			)
		: path;

	if (credentials.host) {
		const host = normalizeHost(credentials.host);
		assertSafeHostForPersonalKey(host);
		return sendPostHogRequest<T>(host, endpoint, key, requestOptions);
	}

	const known = resolvedHosts.get(key);
	if (known) {
		return sendPostHogRequest<T>(known, endpoint, key, requestOptions);
	}

	try {
		const result = await sendPostHogRequest<T>(
			POSTHOG_US_HOST,
			endpoint,
			key,
			requestOptions,
		);
		remember(resolvedHosts, key, POSTHOG_US_HOST);
		return result;
	} catch (usError) {
		if (!(usError instanceof PostHogAPIError) || usError.status !== 401) {
			throw usError;
		}
		try {
			const result = await sendPostHogRequest<T>(
				POSTHOG_EU_HOST,
				endpoint,
				key,
				requestOptions,
			);
			remember(resolvedHosts, key, POSTHOG_EU_HOST);
			return result;
		} catch (euError) {
			if (euError instanceof PostHogAPIError && euError.status === 401) {
				// Neither region accepts the key: report the US answer.
				throw usError;
			}
			throw euError;
		}
	}
}

/** Ingestion host that matches the app host a private-API key resolved to. */
function captureHostFor(appHost: string): string {
	if (appHost === POSTHOG_US_HOST) return 'https://us.i.posthog.com';
	if (appHost === POSTHOG_EU_HOST) return 'https://eu.i.posthog.com';
	return appHost;
}

/**
 * Token and host for capture. A project token is used as is. With a personal
 * key or an OAuth token the project's `api_token` is fetched once and cached;
 * capture writes events, so it needs the connection's project id.
 */
export async function resolveCaptureTarget(
	credentials: PostHogCredentials,
): Promise<{ token: string; base?: string }> {
	if (!canCallPrivateApi(credentials.key)) {
		return {
			token: credentials.key,
			base: credentials.host ? normalizeHost(credentials.host) : undefined,
		};
	}

	const key = requirePersonalKey(credentials);
	const withProject: PostHogCredentials = {
		...credentials,
		projectId: await resolveProjectId(credentials, 'capture'),
	};
	const cacheKey = captureCacheKey(withProject);
	const cached = captureTokens.get(cacheKey);
	let token: string;
	if (cached && cached.expiresAt > Date.now()) {
		token = cached.token;
	} else {
		let lookup = captureTokenLookups.get(cacheKey);
		if (!lookup) {
			lookup = lookUpProjectToken(withProject).finally(() => {
				captureTokenLookups.delete(cacheKey);
			});
			captureTokenLookups.set(cacheKey, lookup);
		}
		token = await lookup;
	}

	const appHost = credentials.host
		? normalizeHost(credentials.host)
		: (resolvedHosts.get(key) ?? POSTHOG_US_HOST);
	return { token, base: captureHostFor(appHost) };
}

/** Cache key for credentials whose project id is already resolved. */
function captureCacheKey(credentials: PostHogCredentials): string {
	return `${credentials.key}:${credentials.projectId}`;
}

async function lookUpProjectToken(
	credentials: PostHogCredentials,
): Promise<string> {
	const project = await makePostHogApiRequest<{ api_token?: string }>(
		credentials,
		'/api/projects/{project_id}/',
	);
	if (!project.api_token) {
		throw new PostHogAPIError(
			'PostHog did not return a project token for this project.',
			'api_token',
		);
	}
	remember(captureTokens, captureCacheKey(credentials), {
		token: project.api_token,
		expiresAt: Date.now() + CAPTURE_TOKEN_TTL_MS,
	});
	return project.api_token;
}

/** Forgets the cached project token, e.g. after PostHog rejected it. */
export function invalidateCaptureToken(credentials: PostHogCredentials): void {
	if (canCallPrivateApi(credentials.key) && credentials.projectId) {
		captureTokens.delete(captureCacheKey(credentials));
	}
}

export type PostHogEventHandler<T extends PostHogEventName> = (
	event: PostHogEventMap[T],
) => void | Promise<void>;

export interface PostHogWebhookHeaders {
	'x-posthog-signature'?: string;
	'x-posthog-timestamp'?: string;
	'content-type'?: string;
	[key: string]: string | undefined;
}

export interface PostHogWebhookHandlerOptions {
	secret?: string;
}

export interface HandleWebhookResult {
	success: boolean;
	eventType?: PostHogEventName;
	error?: string;
}

export class PostHogWebhookHandler extends BaseWebhookHandler<
	PostHogEventName,
	PostHogEventMap[PostHogEventName]
> {
	private secret?: string;

	constructor(options: PostHogWebhookHandlerOptions = {}) {
		super();
		this.secret = options.secret;
	}

	on<T extends PostHogEventName>(
		eventName: T,
		handler: PostHogEventHandler<T>,
	): this {
		return super.on(eventName, handler as any) as this;
	}

	off<T extends PostHogEventName>(
		eventName: T,
		handler: PostHogEventHandler<T>,
	): this {
		return super.off(eventName, handler as any) as this;
	}

	verifySignature(
		payload: string,
		signature: string,
		timestamp?: string,
	): boolean {
		if (!this.secret) {
			return true;
		}

		return verifyHmacSignature(payload, this.secret, signature);
	}

	async handleWebhook(
		headers: PostHogWebhookHeaders,
		payload: string | PostHogWebhookPayload | PostHogWebhookPayload[],
	): Promise<HandleWebhookResult> {
		const payloadString =
			typeof payload === 'string' ? payload : JSON.stringify(payload);

		let events: PostHogWebhookPayload[];
		if (typeof payload === 'string') {
			try {
				const parsed = JSON.parse(payload);
				events = Array.isArray(parsed) ? parsed : [parsed];
			} catch {
				return {
					success: false,
					error: 'Invalid JSON payload',
				};
			}
		} else if (Array.isArray(payload)) {
			events = payload;
		} else {
			events = [payload];
		}

		if (this.secret) {
			const signature = headers['x-posthog-signature'];
			const timestamp = headers['x-posthog-timestamp'];

			if (!signature) {
				return {
					success: false,
					error: 'Missing signature header',
				};
			}

			const isValid = this.verifySignature(payloadString, signature, timestamp);
			if (!isValid) {
				return {
					success: false,
					error: 'Invalid signature',
				};
			}
		}

		for (const event of events) {
			const eventType: PostHogEventName = 'event.captured';
			try {
				await this.executeHandlers(eventType, event as any);
			} catch (error) {
				return {
					success: false,
					eventType: eventType,
					error:
						error instanceof Error ? error.message : 'Handler execution failed',
				};
			}
		}

		return {
			success: true,
			eventType: 'event.captured',
		};
	}
}

export function createWebhookHandler(
	options?: PostHogWebhookHandlerOptions,
): PostHogWebhookHandler {
	return new PostHogWebhookHandler(options);
}
