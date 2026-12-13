import type { CorsairContext } from '../endpoints';

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Request & Response Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Raw incoming webhook data for matching (before full parsing).
 * Used by matcher functions to determine if a webhook should be handled.
 */
export type RawWebhookRequest = {
	/** HTTP headers from the webhook request */
	headers: Record<string, string | string[] | undefined>;
	/** Raw request body (string or already parsed object) */
	body: unknown;
	/** Query string parameters when available (e.g. Microsoft Graph validationToken). */
	query?: Record<string, string | string[] | undefined>;
};

/**
 * Raw incoming webhook request data after initial processing.
 * Contains the parsed payload, headers, and optional raw body string.
 * @template TPayload - The type of the parsed webhook payload
 */
export type WebhookRequest<TPayload = unknown> = {
	/** Parsed payload from the webhook request body */
	payload: TPayload;
	/** HTTP headers from the webhook request */
	headers: Record<string, string | string[] | undefined>;
	/** Raw request body string (for signature verification) */
	rawBody?: string;
	/** Query string parameters when available. */
	query?: Record<string, string | string[] | undefined>;
	/**
	 * Set by processWebhook when the Hub already verified the provider
	 * signature (delivery arrived under a valid x-corsair-signature). When
	 * true, per-plugin webhook signature verification is skipped.
	 */
	hubVerified?: boolean;
};

/**
 * Response from a webhook handler that can include acknowledgment data.
 * @template TData - The type of data to return in the response
 */
export type WebhookResponse<TData = unknown> = {
	/** Whether the webhook was processed successfully */
	success: boolean;
	/** The entity relevant to the webhook (note that this is corsair_entities.id) */
	corsairEntityId?: string;
	/** Return this object to the sender. Defaults to empty. Usually only necessary for webhook confirmation / challenge. */
	returnToSender?: Record<string, string>;
	/** Optional data to return in the HTTP response */
	data?: TData;
	/** Optional error message if processing failed */
	error?: string;
	/**
	 * HTTP status code to return. Defaults to 200 on success. A handler that
	 * returns `success: false` without one has refused the delivery (a bad
	 * signature, a wrong secret): it is not retried. Set a 5xx for a failure on
	 * your side that the sender should retry; a handler that throws gets 500.
	 */
	statusCode?: number;
	/** HTTP response headers to set on the outgoing response. Used for header-based handshakes (e.g. Asana X-Hook-Secret). */
	responseHeaders?: Record<string, string>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Handler Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A webhook matcher function that synchronously determines if a raw webhook
 * request should be handled by this webhook.
 * @param request - The raw webhook request data
 * @returns True if this webhook should handle the request
 */
export type CorsairWebhookMatcher = (request: RawWebhookRequest) => boolean;

/**
 * Identifies which external credential key should be used to resolve a tenant
 * for an incoming webhook. The `linkType` names the field stored on
 * `corsair_accounts` (for example `team_id`, `installation_id`).
 */
export type WebhookTenantMatch = {
	linkType: string;
	externalId: string;
};

/**
 * Extracts the tenant lookup key from a webhook after the plugin has been
 * identified. Return null when the payload does not contain a resolvable id
 * (for example URL verification challenges).
 */
export type CorsairWebhookTenantMatcher = (
	request: RawWebhookRequest,
) => WebhookTenantMatch | null;

/**
 * Resolves the webhook tenant link field after OAuth completes.
 * Return null when the provider does not expose a stable external id.
 */
export type CorsairOAuthWebhookTenantLinkResolver = (
	tokens: import('../auth/exchange').TokenResponse,
) => WebhookTenantMatch | null | Promise<WebhookTenantMatch | null>;

/**
 * A delivery as a plugin's webhook contract sees it. Headers are lower-case.
 * `url` is the address the vendor posted to, as the vendor saw it.
 */
export type WebhookContractRequest = {
	headers: Record<string, string | undefined>;
	rawBody: string;
	query: Record<string, string | string[] | undefined>;
	url: string;
};

/** What a vendor's first request (a handshake) is answered with. */
export type WebhookHandshakeResponse = {
	status: number;
	// A JSON answer whose shape each vendor sets (an echoed challenge, a token): Hub only serializes it, so no stricter type fits every vendor.
	body?: string | Record<string, unknown>;
	headers?: Record<string, string>;
};

/** Asks a plugin to arm its vendor-side webhook; Hub owns `target` and `secret`. */
export type WebhookSubscribeRequest = {
	target: string;
	secret: string;
	resource: string;
	current?: { vendorId: string; expiresAt?: string };
};

/** `secret` is set only when the vendor made it; otherwise Hub keeps the one it sent. */
export type WebhookSubscription = {
	vendorId: string;
	secret?: string;
	expiresAt?: string;
};

export type WebhookSubscribeErrorCode =
	| 'missing_scope'
	| 'needs_admin'
	| 'limit'
	| 'not_supported';

export type WebhookSubscriptionHandle = {
	subscribe?: (
		request: WebhookSubscribeRequest,
	) => Promise<WebhookSubscription>;
	unsubscribe?: (subscription: {
		vendorId: string;
		resource: string;
	}) => Promise<void>;
};

/**
 * A plugin's subscribe/unsubscribe, kept beside its client object and not on it:
 * nothing a script or probe can enumerate or index reaches them, and arming a vendor
 * webhook is the hub's call alone.
 */
const subscriptionHandles = new WeakMap<object, WebhookSubscriptionHandle>();

export function setWebhookSubscription(
	pluginApi: object,
	handle: WebhookSubscriptionHandle,
): void {
	subscriptionHandles.set(pluginApi, handle);
}

export function getWebhookSubscription(
	pluginApi: object | undefined,
): WebhookSubscriptionHandle | undefined {
	return pluginApi ? subscriptionHandles.get(pluginApi) : undefined;
}

export class WebhookSubscribeError extends Error {
	constructor(
		readonly code: WebhookSubscribeErrorCode,
		readonly scope?: string,
		message?: string,
	) {
		super(message ?? `Webhook subscribe failed: ${code}`);
		this.name = 'WebhookSubscribeError';
	}
}

/**
 * What a plugin tells Hub about its webhooks, so Hub runs the plugin's own
 * checks instead of keeping a copy of them per app. `secret` is the
 * per-connection value Hub generated for this subscription; the plugin
 * decides what it means (an HMAC key, a token in the URL).
 */
export type PluginWebhookContract = {
	/** True only when the delivery really came from the vendor. */
	verify(
		request: WebhookContractRequest,
		secret: string,
	): boolean | Promise<boolean>;
	/**
	 * Answers the vendor's one-off check of a new subscription (a challenge),
	 * or returns null when the request is not one. A handshake that cannot
	 * prove it belongs to this subscription must answer a refusal itself.
	 */
	handshake?(
		request: WebhookContractRequest,
		secret: string,
	): WebhookHandshakeResponse | null;
	/**
	 * The event's name as the plugin's webhook tree spells it (`contact.add`),
	 * the same path `processWebhook` reports as `action`; null when the request
	 * is not an event the plugin knows.
	 */
	eventName(request: WebhookContractRequest): string | null;
	/**
	 * Arms the vendor side. `ctx` is the plugin's endpoint context with the
	 * account's key resolved (`any`, like CorsairKeyBuilderBase, for array variance).
	 */
	subscribe?(
		ctx: any,
		request: WebhookSubscribeRequest,
	): Promise<WebhookSubscription>;
	/** A vendor 404 is success; every other failure throws. */
	unsubscribe?(
		ctx: any,
		subscription: { vendorId: string; resource: string },
	): Promise<void>;
};

/**
 * Bivariance hack for webhook function types to ensure proper type inference.
 * @template Args - The function arguments
 * @template R - The function return type
 */
type Bivariant<Args extends unknown[], R> = {
	bivarianceHack(...args: Args): R;
}['bivarianceHack'];

/**
 * A webhook handler function definition that processes incoming webhooks.
 * Takes context + webhook request, returns a webhook response.
 * @template Ctx - The context type passed to the handler
 * @template TPayload - The type of the webhook payload
 * @template TResponseData - The type of data returned in the response
 */
export type CorsairWebhookHandler<
	Ctx extends CorsairContext = CorsairContext,
	TPayload = unknown,
	TResponseData = unknown,
> = Bivariant<
	[ctx: Ctx, request: WebhookRequest<TPayload>],
	Promise<WebhookResponse<TResponseData>>
>;

/**
 * A complete webhook definition with both matcher and handler.
 * The matcher synchronously determines if this webhook handles the incoming request.
 * The handler processes the webhook after matching.
 * @template Ctx - The context type passed to the handler
 * @template TPayload - The type of the webhook payload
 * @template TResponseData - The type of data returned in the response
 */
export type CorsairWebhook<
	Ctx extends CorsairContext = CorsairContext,
	TPayload = unknown,
	TResponseData = unknown,
> = {
	/** Synchronously determines if this webhook handles the incoming request */
	match: CorsairWebhookMatcher;
	/** Handles the webhook request after matching */
	handler: CorsairWebhookHandler<Ctx, TPayload, TResponseData>;
};

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Tree Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A tree of webhooks that can be nested arbitrarily deep.
 * Similar to EndpointTree but for webhook handlers.
 *
 * @example
 * ```ts
 * // Flat structure
 * webhooks: {
 *   issueCreated: { match: (req) => ..., handler: async (ctx, req) => ... },
 *   issueClosed: { match: (req) => ..., handler: async (ctx, req) => ... },
 * }
 *
 * // Nested structure
 * webhooks: {
 *   issues: {
 *     created: { match: (req) => ..., handler: async (ctx, req) => ... },
 *     updated: { match: (req) => ..., handler: async (ctx, req) => ... },
 *   },
 *   pull_requests: {
 *     opened: { match: (req) => ..., handler: async (ctx, req) => ... },
 *   },
 * }
 * ```
 */
export type WebhookTree = {
	[key: string]: CorsairWebhook | WebhookTree;
};

// ─────────────────────────────────────────────────────────────────────────────
// Bound Webhook Types (Context Applied)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A bound webhook - the user-facing API after context is applied.
 * Contains both the matcher (unchanged) and the bound handler.
 * @template TPayload - The type of the webhook payload
 * @template TResponseData - The type of data returned in the response
 */
export type BoundWebhook<TPayload = unknown, TResponseData = unknown> = {
	/** Synchronously determines if this webhook handles the incoming request */
	match: CorsairWebhookMatcher;
	/** Handles the webhook request (context already applied) */
	handler: (
		request: WebhookRequest<TPayload>,
	) => Promise<WebhookResponse<TResponseData>>;
};

/**
 * A tree of bound webhooks (context already applied).
 * This is what the end user interacts with after client initialization.
 */
export type BoundWebhookTree = {
	[key: string]: BoundWebhook<any, any> | BoundWebhookTree;
};

/**
 * Recursively transforms webhook definitions to their bound (context-free) signatures.
 * Handles both flat and nested webhook structures.
 * @template T - The webhook tree to bind
 */
export type BindWebhooks<T extends WebhookTree> = {
	[K in keyof T]: T[K] extends CorsairWebhook<any, infer P, infer R>
		? BoundWebhook<P, R>
		: T[K] extends WebhookTree
			? BindWebhooks<T[K]>
			: never;
};

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Path Types (for Schema Registry)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Derives all dot-notation webhook paths from a WebhookTree as a string literal union.
 * Used to provide compile-time validation for webhook schema registry keys.
 * Passing an invalid path to any config that accepts WebhookPathsOf<T> is a type error.
 *
 * Design note: Same recursive constraint relaxation as EndpointPathsOf — see that type
 * for a full explanation of why we use `extends object` rather than `extends WebhookTree`
 * on the recursive call. We also check `{ match: any; handler: any }` before `object`
 * because webhook leaves are objects themselves.
 *
 * @example
 * Given: `{ messages: { message: { match: fn, handler: fn } }, channels: { created: { match: fn, handler: fn } } }`
 * Result: `'messages.message' | 'channels.created'`
 *
 * @template T - The webhook tree to extract paths from (unconstrained to allow recursion through as-const types)
 * @template Prefix - Internal accumulator for the current path prefix (do not supply manually)
 */
export type WebhookPathsOf<T, Prefix extends string = ''> = {
	[K in keyof T & string]: T[K] extends { match: any; handler: any }
		? // Leaf: it's a webhook — emit the full dot-notation path
			Prefix extends ''
			? K
			: `${Prefix}.${K}`
		: T[K] extends object
			? // Non-leaf: it's a nested subtree — recurse with the accumulated prefix
				WebhookPathsOf<T[K], Prefix extends '' ? K : `${Prefix}.${K}`>
			: never;
}[keyof T & string];
