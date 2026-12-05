import { ReconnectRequiredError } from 'corsair/core';
import type {
	ApiRequestOptions,
	OpenAPIConfig,
	RateLimitConfig,
} from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { HubConfig } from 'corsair/hub';
import { z } from 'zod';

/**
 * An error the plugin raises itself: a check before the call (a message over
 * 2000 characters, an id that can't go in a URL), a refusal from Corsair Hub
 * in managed mode, or an answer Hub sent in the wrong shape. Errors Discord
 * returns stay core `ApiError`s, so the error handlers and core's retry logic
 * read their `status` and `retryAfter`.
 */
export class DiscordAPIError extends Error {
	/** HTTP status Hub answered with, for a Hub refusal. */
	public readonly status?: number;

	constructor(
		message: string,
		public readonly code?: string,
		options?: { status?: number },
	) {
		super(message);
		this.name = 'DiscordAPIError';
		this.status = options?.status;
	}
}

export const DISCORD_API_BASE = 'https://discord.com/api/v10';

/** Hub route that runs a Discord call with Corsair's shared bot (managed mode). */
export const DISCORD_MANAGED_REQUEST_PATH = '/managed/discord/request';

// ── Credentials ────────────────────────────────────────────────────────────────

/**
 * What the key builder hands endpoints in managed mode. No Discord token: a
 * bot token works in every server the bot is in, so it stays on Hub, and Hub
 * only runs calls on the tenant's own servers.
 */
export const DiscordManagedCredentialsSchema = z.object({
	kind: z.literal('discord_managed'),
	tenantId: z.string().min(1),
	hub: z.object({
		apiUrl: z.string().min(1),
		projectApiKey: z.string().min(1),
		instanceKey: z.string().min(1).optional(),
		multiAccount: z.boolean().optional(),
	}),
});
export type DiscordManagedCredentials = z.infer<
	typeof DiscordManagedCredentialsSchema
>;

export type DiscordCredentials =
	| { mode: 'bot'; token: string }
	| { mode: 'managed'; managed: DiscordManagedCredentials };

export function packDiscordManagedCredentials(input: {
	hub: Pick<HubConfig, 'apiUrl' | 'projectApiKey'> &
		Partial<Pick<HubConfig, 'instanceKey' | 'multiAccount'>>;
	tenantId: string;
}): string {
	const instanceKey = input.hub.instanceKey?.trim();
	const credentials: DiscordManagedCredentials = {
		kind: 'discord_managed',
		tenantId: input.tenantId,
		hub: {
			apiUrl: input.hub.apiUrl,
			projectApiKey: input.hub.projectApiKey,
			...(instanceKey ? { instanceKey } : {}),
			...(input.hub.multiAccount ? { multiAccount: true } : {}),
		},
	};
	return JSON.stringify(credentials);
}

/**
 * Reads `ctx.key`: a bot token (bring your own bot) or the packed managed
 * credentials. A bot token never starts with `{`, so anything that does must
 * be managed credentials; if it doesn't parse, the call stops here rather than
 * send the text to Discord as a token.
 */
export function unpackDiscordCredentials(key: string): DiscordCredentials {
	const trimmed = key.trim();
	if (!trimmed.startsWith('{')) {
		return { mode: 'bot', token: trimmed };
	}
	let parsed: unknown;
	try {
		parsed = JSON.parse(trimmed);
	} catch {
		parsed = undefined;
	}
	const result = DiscordManagedCredentialsSchema.safeParse(parsed);
	if (!result.success) {
		throw new DiscordAPIError(
			'The Discord connection holds credentials this plugin cannot read. Reconnect Discord.',
			'invalid_credentials',
		);
	}
	return { mode: 'managed', managed: result.data };
}

// ── Paths ──────────────────────────────────────────────────────────────────────

/**
 * Builds an API path relative to https://discord.com/api/v10/ (no leading
 * slash). Every interpolated value is URL-encoded and may not be empty, `.` or
 * `..`, so an id can't add or climb path segments: in managed mode Hub decides
 * which server a call touches from this path.
 */
export function discordPath(
	strings: TemplateStringsArray,
	...values: Array<string | number>
): string {
	let out = strings[0] ?? '';
	values.forEach((value, index) => {
		const text = String(value);
		if (!text || text === '.' || text === '..') {
			throw new DiscordAPIError(
				`"${text}" is not a valid id for a Discord path`,
				'invalid_path_segment',
			);
		}
		out += encodeURIComponent(text) + (strings[index + 1] ?? '');
	});
	return out.replace(/^\/+/, '');
}

// ── Requests ───────────────────────────────────────────────────────────────────

export type DiscordHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Query values. Arrays go out as repeated keys (`?id=1&id=2`), as Discord reads them. */
export type DiscordQuery = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;

export type DiscordRequestOptions = {
	method?: DiscordHttpMethod;
	/** JSON body (an object, or an array for the few routes that take one). */
	body?: unknown;
	query?: DiscordQuery;
	/**
	 * Multipart form fields, for file uploads. Bring-your-own bot only: Hub's
	 * managed route carries JSON, so a managed call with form data is refused.
	 */
	formData?: Record<string, unknown>;
	/**
	 * False for an interaction's own routes (webhooks/{app}/{token}/...): the
	 * token in the path authorizes them, so no bot token is sent.
	 */
	auth?: boolean;
};

const MAX_RATE_LIMIT_RETRIES = 3;
/**
 * Longest wait before retrying a 429. Discord's shared (per-resource) limits
 * can ask for many minutes; past this the call fails at once with the wait on
 * `error.retryAfter` instead of holding the agent.
 */
export const MAX_RATE_LIMIT_WAIT_MS = 30_000;

/**
 * request() is told not to retry 429s: the plugin retries them itself (below)
 * so that both modes wait the same way and a long wait is not slept through.
 * The headers still land on the ApiError as retryAfter / rateLimit* fields.
 */
const DISCORD_RATE_LIMIT_CONFIG: RateLimitConfig = {
	enabled: true,
	maxRetries: 0,
	initialRetryDelay: 1000,
	backoffMultiplier: 2,
	headerNames: {
		retryAfter: 'retry-after',
		resetTime: 'x-ratelimit-reset',
		remaining: 'x-ratelimit-remaining',
		limit: 'x-ratelimit-limit',
	},
};

const sleep = (ms: number) =>
	new Promise<void>((resolve) => setTimeout(resolve, ms));

function readRetryAfterSeconds(body: unknown): number | undefined {
	if (typeof body !== 'object' || body === null) return undefined;
	const value = (body as { retry_after?: unknown }).retry_after;
	return typeof value === 'number' && Number.isFinite(value) && value >= 0
		? value
		: undefined;
}

/**
 * How long Discord asked to wait after a 429, in ms: the body's `retry_after`
 * (seconds, with decimals) first, then the Retry-After header core read.
 */
export function discordRetryAfterMs(error: unknown): number | undefined {
	if (!(error instanceof ApiError) || error.status !== 429) return undefined;
	const seconds = readRetryAfterSeconds(error.body);
	if (seconds !== undefined) return Math.ceil(seconds * 1000);
	return error.retryAfter;
}

/** True when a 429 was Discord's global (per-bot) limit rather than a route's. */
export function isGlobalRateLimit(error: unknown): boolean {
	if (!(error instanceof ApiError) || error.status !== 429) return false;
	const body = error.body as { global?: unknown } | undefined;
	return body?.global === true;
}

async function withRateLimitRetry<T>(send: () => Promise<T>): Promise<T> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await send();
		} catch (error) {
			if (
				!(error instanceof ApiError) ||
				error.status !== 429 ||
				attempt >= MAX_RATE_LIMIT_RETRIES
			) {
				throw error;
			}
			const wait = discordRetryAfterMs(error) ?? 1000 * 2 ** attempt;
			if (wait > MAX_RATE_LIMIT_WAIT_MS) throw error;
			await sleep(wait);
		}
	}
}

/**
 * Sends one Discord API call. `key` is `ctx.key`: with a bot token the call
 * goes straight to Discord; with managed credentials it goes through Corsair
 * Hub, which holds the shared bot's token.
 */
export async function makeDiscordRequest<T>(
	endpoint: string,
	key: string,
	options: DiscordRequestOptions = {},
): Promise<T> {
	const credentials = unpackDiscordCredentials(key);
	const path = endpoint.replace(/^\/+/, '');
	if (credentials.mode === 'managed') {
		const managed = credentials.managed;
		return withRateLimitRetry(() => sendThroughHub<T>(managed, path, options));
	}
	const token = credentials.token;
	return withRateLimitRetry(() => sendDirect<T>(token, path, options));
}

async function sendDirect<T>(
	botToken: string,
	path: string,
	options: DiscordRequestOptions,
): Promise<T> {
	const { method = 'GET', body, query, formData, auth = true } = options;
	const config: OpenAPIConfig = {
		BASE: DISCORD_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			// With form data, fetch sets the multipart boundary itself.
			...(formData ? {} : { 'Content-Type': 'application/json' }),
			...(auth ? { Authorization: `Bot ${botToken}` } : {}),
		},
	};
	const sendsBody = method === 'POST' || method === 'PUT' || method === 'PATCH';
	const requestOptions: ApiRequestOptions = {
		method,
		url: `/${path}`,
		body: sendsBody && !formData ? body : undefined,
		formData: sendsBody ? formData : undefined,
		mediaType: formData ? undefined : 'application/json; charset=utf-8',
		query: compactQuery(query),
	};
	return request<T>(config, requestOptions, {
		rateLimitConfig: DISCORD_RATE_LIMIT_CONFIG,
	});
}

function compactQuery(
	query: DiscordQuery | undefined,
): Record<string, string | number | boolean | readonly string[]> | undefined {
	if (!query) return undefined;
	const out: Record<string, string | number | boolean | readonly string[]> = {};
	for (const [name, value] of Object.entries(query)) {
		if (value !== undefined) out[name] = value;
	}
	return Object.keys(out).length > 0 ? out : undefined;
}

// ── Managed: through Corsair Hub ───────────────────────────────────────────────

/** What the plugin POSTs to Hub's managed Discord route. */
export type DiscordManagedProxyRequest = {
	tenantId: string;
	method: DiscordHttpMethod;
	/** Relative to https://discord.com/api/v10/, no leading slash. */
	path: string;
	query?: Record<string, string | number | boolean>;
	body?: unknown;
};

/**
 * Hub's answer when it forwarded the call: Discord's status and body, and on
 * a 429 the wait in seconds.
 */
export const DiscordManagedProxyResponseSchema = z.object({
	status: z.number().int().min(100).max(599),
	body: z.unknown().optional(),
	retryAfter: z.number().nonnegative().optional(),
});

function managedQuery(
	query: DiscordQuery | undefined,
): Record<string, string | number | boolean> | undefined {
	const compact = compactQuery(query);
	if (!compact) return undefined;
	const out: Record<string, string | number | boolean> = {};
	for (const [name, value] of Object.entries(compact)) {
		if (Array.isArray(value)) {
			if (value.length === 0) continue;
			if (value.length > 1) {
				throw new DiscordAPIError(
					`Corsair's shared Discord bot takes one value per filter; "${name}" got ${value.length}. Run one call per value.`,
					'managed_query_array',
				);
			}
			out[name] = value[0] as string;
			continue;
		}
		out[name] = value as string | number | boolean;
	}
	return Object.keys(out).length > 0 ? out : undefined;
}

function hubHeaders(
	hub: DiscordManagedCredentials['hub'],
): Record<string, string> {
	// Same auth headers core's hubApiPost sends (corsair/hub does not export it).
	return {
		'content-type': 'application/json',
		authorization: `Bearer ${hub.projectApiKey}`,
		...(hub.instanceKey ? { 'x-corsair-instance-key': hub.instanceKey } : {}),
		...(hub.multiAccount ? { 'x-corsair-capabilities': 'multi-account' } : {}),
	};
}

async function readHubJson(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text) return null;
	try {
		return JSON.parse(text) as unknown;
	} catch {
		throw new DiscordAPIError(
			`Corsair Hub answered the Discord call with something other than JSON (HTTP ${response.status}). Check the Hub API URL.`,
			'hub_invalid_response',
			{ status: response.status },
		);
	}
}

function throwHubRefusal(payload: unknown, status: number): never {
	const body =
		typeof payload === 'object' && payload !== null
			? (payload as Record<string, unknown>)
			: {};
	const text = (value: unknown) =>
		typeof value === 'string' && value.length > 0 ? value : null;
	if (body.errorType === 'reconnect_required') {
		throw new ReconnectRequiredError({
			message: text(body.error) ?? undefined,
			connectUrl: text(body.connectUrl),
			plugin: text(body.plugin),
			tenantId: text(body.tenantId),
			reason: text(body.reason) ?? undefined,
		});
	}
	const headline =
		text(body.error) ?? text(body.message) ?? `HTTP ${status} from Hub`;
	const hint = text(body.hint);
	throw new DiscordAPIError(
		`Corsair Hub refused the Discord call (HTTP ${status}): ${headline}${hint ? ` ${hint}` : ''}`,
		'hub_refused',
		{ status },
	);
}

const STATUS_TEXT: Record<number, string> = {
	400: 'Bad Request',
	401: 'Unauthorized',
	403: 'Forbidden',
	404: 'Not Found',
	405: 'Method Not Allowed',
	429: 'Too Many Requests',
	500: 'Internal Server Error',
	502: 'Bad Gateway',
	503: 'Service Unavailable',
	504: 'Gateway Timeout',
};

/** Discord's own reason from an error body, one line. */
function discordReason(body: unknown): string | undefined {
	if (typeof body !== 'object' || body === null) return undefined;
	const message = (body as { message?: unknown }).message;
	if (typeof message !== 'string' || !message.trim()) return undefined;
	return message.replace(/\s+/g, ' ').trim().slice(0, 300);
}

/**
 * How long a managed call may take, Hub's answer and its body included.
 * Discord itself answers in well under a second; past this Hub or the
 * network is stuck.
 */
export const DISCORD_MANAGED_TIMEOUT_MS = 30_000;

/**
 * Runs the Hub round trip under one deadline (the request and reading the
 * answer). A timed-out call is never sent again: a write may already have
 * reached Discord.
 */
async function withHubDeadline<T>(
	method: DiscordHttpMethod,
	run: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
	const controller = new AbortController();
	let timer: ReturnType<typeof setTimeout> | undefined;
	const deadline = new Promise<never>((_resolve, reject) => {
		timer = setTimeout(() => {
			controller.abort();
			const seconds = Math.round(DISCORD_MANAGED_TIMEOUT_MS / 1000);
			reject(
				new DiscordAPIError(
					method === 'GET'
						? `Corsair Hub did not answer the Discord call within ${seconds} seconds. Try again.`
						: `Corsair Hub did not answer the Discord call within ${seconds} seconds. It may still have reached Discord, so check before sending it again.`,
					'hub_timeout',
				),
			);
		}, DISCORD_MANAGED_TIMEOUT_MS);
	});
	try {
		return await Promise.race([run(controller.signal), deadline]);
	} finally {
		clearTimeout(timer);
	}
}

async function sendThroughHub<T>(
	managed: DiscordManagedCredentials,
	path: string,
	options: DiscordRequestOptions,
): Promise<T> {
	const { method = 'GET', body, query, formData } = options;
	if (formData) {
		throw new DiscordAPIError(
			"File uploads aren't available through Corsair's shared Discord bot yet. Connect your own bot token to upload files.",
			'managed_multipart_unsupported',
		);
	}
	const sendsBody = method === 'POST' || method === 'PUT' || method === 'PATCH';
	const scalarQuery = managedQuery(query);
	const proxyRequest: DiscordManagedProxyRequest = {
		tenantId: managed.tenantId,
		method,
		path,
		...(scalarQuery ? { query: scalarQuery } : {}),
		...(sendsBody && body !== undefined ? { body } : {}),
	};

	const apiUrl = managed.hub.apiUrl.replace(/\/+$/, '');
	const { response, payload } = await withHubDeadline(
		method,
		async (signal) => {
			const answer = await fetch(`${apiUrl}${DISCORD_MANAGED_REQUEST_PATH}`, {
				method: 'POST',
				headers: hubHeaders(managed.hub),
				body: JSON.stringify(proxyRequest),
				signal,
			});
			return { response: answer, payload: await readHubJson(answer) };
		},
	);
	if (response.status !== 200) {
		throwHubRefusal(payload, response.status);
	}

	const envelope = DiscordManagedProxyResponseSchema.safeParse(payload);
	if (!envelope.success) {
		throw new DiscordAPIError(
			'Corsair Hub answered the Discord call in an unexpected shape.',
			'hub_invalid_response',
			{ status: response.status },
		);
	}
	const { status, body: discordBody, retryAfter } = envelope.data;
	if (status >= 400) {
		const url = `${DISCORD_API_BASE}/${path}`;
		const statusText = STATUS_TEXT[status] ?? '';
		const reason = discordReason(discordBody);
		// Discord's body retry_after (seconds, with decimals) first, as with
		// your own bot; Hub's retryAfter when the body has none.
		const retrySeconds = readRetryAfterSeconds(discordBody) ?? retryAfter;
		throw new ApiError(
			{
				method,
				url,
				query: scalarQuery,
				body: proxyRequest.body,
			},
			{ url, ok: false, status, statusText, body: discordBody },
			reason
				? `${statusText || `HTTP ${status}`}: ${reason}`
				: statusText || `Discord returned HTTP ${status}`,
			retrySeconds !== undefined
				? { retryAfter: Math.ceil(retrySeconds * 1000) }
				: undefined,
		);
	}
	return (discordBody ?? undefined) as T;
}
