import { clientCanRunAs } from '../core/account-lookup';
import { BaseProviders } from '../core/constants';
import { tryGetCorsairInternal } from '../core/utils/corsair-instance';
import type {
	BoundWebhook,
	BoundWebhookTree,
	CorsairWebhookTenantMatcher,
	RawWebhookRequest,
	WebhookResponse,
} from '../core/webhooks';
import { isWebhookKeyMissing } from '../core/webhooks/bind';
import {
	accountsThatHandled,
	forgetHandled,
	rememberHandled,
	sharedEventKey,
} from './handled-events';
import { readWebhookBody } from './read-body';
import {
	AmbiguousWebhookAccountError,
	resolveAccountFromWebhookLink,
	resolveAccountsFromWebhookLink,
} from './tenant-links';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface WebhookHeaders {
	[key: string]: string | string[] | undefined;
}

export interface WebhookBody {
	[key: string]: unknown;
}

export type WebhookFilterResult = {
	/** The plugin that matched the webhook (e.g. 'slack', 'linear'), or null if no match */
	plugin: (typeof BaseProviders)[number] | null;
	/** The path to the matched webhook handler (e.g. 'channels.created'), or null if no match */
	action: string | null;
	/** The parsed request body */
	body: unknown;
	/** The response from the webhook handler, if one was executed */
	response?: WebhookResponse<unknown>;
	/** HTTP response headers to set on the outgoing HTTP response (e.g. for Asana X-Hook-Secret handshake) */
	responseHeaders?: Record<string, string>;
	/**
	 * What the handler asked to send back to the provider, unchanged (a
	 * challenge or verification handshake). `response` carries the same fields
	 * spread in; this keeps them apart so a caller can tell a bare
	 * `{ validationToken }`, which the provider wants as a plain-text body
	 * (Microsoft Graph, Instagram, PassSlot), from a JSON answer like Slack's
	 * `{ challenge }`.
	 */
	returnToSender?: Record<string, string>;
};

/**
 * A plugin namespace on the corsair instance that may have webhooks.
 */
type PluginWithWebhooks = {
	webhooks?: BoundWebhookTree;
	/** Plugin-level matcher to quickly check if a webhook is for this plugin */
	pluginWebhookMatcher?: (request: RawWebhookRequest) => boolean;
	/** Extracts the external tenant lookup key for this plugin's webhook */
	pluginTenantWebhookMatcher?: CorsairWebhookTenantMatcher;
};

/**
 * The corsair instance type - a record of plugin namespaces.
 */
type CorsairInstance = Record<string, PluginWithWebhooks | undefined> & {
	withTenant?: (
		tenantId: string,
		options?: { accounts?: Record<string, string | undefined> },
	) => CorsairInstance;
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Checks if a value is a bound webhook object with match and handler.
 */
function isBoundWebhook(value: unknown): value is BoundWebhook {
	return (
		value !== null &&
		typeof value === 'object' &&
		'match' in value &&
		'handler' in value &&
		typeof (value as Record<string, unknown>).match === 'function' &&
		typeof (value as Record<string, unknown>).handler === 'function'
	);
}

/**
 * Result from finding a matching webhook.
 */
type MatchedWebhook = {
	webhook: BoundWebhook;
	path: string[];
};

/**
 * Whether a matcher claims the delivery. One that throws doesn't: every plugin
 * is asked about every delivery, so its fault must not stop the others.
 */
function claims(
	matcher: (request: RawWebhookRequest) => boolean,
	request: RawWebhookRequest,
	name: string,
): boolean {
	try {
		return matcher(request);
	} catch (error) {
		// Many matchers parse a text body as JSON, so on unreadable text this is
		// expected. On a body that was read, the matcher itself is at fault.
		if (typeof request.body !== 'string') {
			console.error(`Webhook matcher for ${name} threw:`, error);
		}
		return false;
	}
}

/**
 * Recursively searches through a webhooks tree to find a matching webhook.
 * Returns the first webhook whose match function returns true.
 */
function findMatchingWebhook(
	webhooks: BoundWebhookTree,
	rawRequest: RawWebhookRequest,
	path: string[] = [],
): MatchedWebhook | null {
	for (const [key, value] of Object.entries(webhooks)) {
		if (isBoundWebhook(value)) {
			// It's a webhook - check if it matches
			if (claims(value.match, rawRequest, [...path, key].join('.'))) {
				return { webhook: value, path: [...path, key] };
			}
		} else if (value && typeof value === 'object') {
			// It's a nested object - recurse into it
			const found = findMatchingWebhook(value as BoundWebhookTree, rawRequest, [
				...path,
				key,
			]);
			if (found) {
				return found;
			}
		}
	}
	return null;
}

/**
 * Normalizes headers to lowercase keys with string values.
 */
function normalizeHeaders(
	headers: WebhookHeaders,
): Record<string, string | undefined> {
	const normalized: Record<string, string | undefined> = {};
	for (const [key, value] of Object.entries(headers)) {
		normalized[key.toLowerCase()] = Array.isArray(value) ? value[0] : value;
	}
	return normalized;
}

function buildGoogleChannelBody(
	headers: Record<string, string | undefined>,
): Record<string, unknown> | null {
	const resourceUri = headers['x-goog-resource-uri'];
	const channelId = headers['x-goog-channel-id'];
	if (!resourceUri || !channelId) return null;

	const notification: Record<string, string> = {
		resourceId: headers['x-goog-resource-id'] || '',
		resourceState: headers['x-goog-resource-state'] || '',
		resourceUri,
		channelId,
		channelExpiration: headers['x-goog-channel-expiration'] || '',
	};

	if (resourceUri.includes('/drive/')) {
		notification.kind = 'drive#change';
	}

	const data = Buffer.from(JSON.stringify(notification)).toString('base64');

	return {
		message: {
			data,
			messageId: headers['x-goog-message-number'] || '',
		},
	};
}

/**
 * The accounts a delivery is for, for the plugin that matched it, when its URL
 * names no tenant on a multi-tenant instance: the plugin's tenant matcher reads
 * the provider's account id from the delivery, and the stored webhook links map
 * it to accounts. Several can match, such as two users in one Slack workspace,
 * and each gets the event, as Hub's routing does. `failed` means the lookup
 * itself errored, which must not be read as "no link". With an explicit
 * `tenantId` the lookup finds one account within it.
 */
async function resolveReceivers(
	corsair: CorsairInstance,
	pluginId: string,
	request: RawWebhookRequest,
	tenantId?: string,
): Promise<{
	receivers: Receiver[];
	failed?: { error: string; statusCode: number };
}> {
	const internal = tryGetCorsairInternal(corsair);
	if (!internal?.multiTenancy || !internal.database) return { receivers: [] };
	const plugin = internal.plugins.find((p) => p.id === pluginId);
	try {
		const tenantMatch = plugin?.pluginTenantWebhookMatcher?.(request);
		if (!tenantMatch) return { receivers: [] };
		const link = {
			database: internal.database,
			kek: internal.kek,
			pluginId,
			linkType: tenantMatch.linkType,
			externalId: tenantMatch.externalId,
			requireUnique: plugin?.requireUniqueWebhookAccount,
			tenantId,
		};
		const accounts = tenantId
			? [await resolveAccountFromWebhookLink(link)]
			: await resolveAccountsFromWebhookLink(link);
		return {
			receivers: accounts.flatMap((account) =>
				account ? [{ tenantId: account.tenant_id, accountId: account.id }] : [],
			),
		};
	} catch (error) {
		// A 4xx: the same delivery would be just as ambiguous next time.
		if (error instanceof AmbiguousWebhookAccountError)
			return {
				receivers: [],
				failed: { error: error.message, statusCode: 409 },
			};
		// An explicit tenant normally allows a best-effort account lookup.
		if (tenantId && !plugin?.requireUniqueWebhookAccount)
			return { receivers: [] };
		return {
			receivers: [],
			failed: {
				error: 'Could not look up the tenant for this delivery',
				statusCode: 500,
			},
		};
	}
}

type Receiver = { tenantId: string; accountId?: string };

type Outcome = {
	result: WebhookFilterResult;
	/** Our side failed, so the sender should deliver again. */
	retry: boolean;
	/** The account can't handle webhooks at all until it gets a key. */
	noKey?: boolean;
};

/** One answer for a delivery several accounts received. */
function combineOutcomes(outcomes: Outcome[]): WebhookFilterResult {
	const chosen =
		// Our own failure for any account: the sender has to deliver again.
		outcomes.find((o) => o.retry) ??
		// Any other failure counts only when no account accepted the delivery.
		outcomes.find((o) => o.result.response?.success) ??
		outcomes[0]!;
	return chosen.result;
}

/**
 * Filters an incoming webhook request through all plugins in a corsair instance.
 *
 * Goes through each enabled plugin to find a matching webhook handler.
 * If a match is found, the handler is executed and the result is returned.
 *
 * @param corsair - The corsair instance (returned from createCorsair)
 * @param headers - The HTTP headers from the webhook request
 * @param body - The request body: the text as received (JSON or a form), or an object already parsed
 * @param query - The query parameters from the webhook request (optional)
 * @returns The filter result with plugin, action, body, and optional response
 *
 * @example
 * ```ts
 * const corsair = createCorsair({
 *   plugins: [slack({ ... }), linear({ ... })],
 * });
 *
 * // In your webhook endpoint handler:
 * const result = await processWebhook(corsair, req.headers, req.body, req.query);
 *
 * if (result.plugin) {
 *   console.log(`Handled by ${result.plugin}.${result.action}`);
 * }
 * ```
 */
export async function processWebhook(
	corsair: CorsairInstance,
	headers: WebhookHeaders,
	body: WebhookBody | string,
	query?: {
		tenantId?: string;
		[x: string]: string | string[] | undefined;
	},
	options?: {
		/**
		 * Authoritative plugin id for hub-verified deliveries (Hub routed the
		 * event by its per-plugin endpoint, so the id is trusted). Bypasses
		 * shape-matching, which cannot distinguish MS Graph siblings — their
		 * notification bodies are identical and some pluginWebhookMatchers are
		 * wildcards.
		 */
		plugin?: string;
		/** Hub already verified the provider signature; skip app-side re-verify. */
		hubVerified?: boolean;
		/** The account row the delivery matched; the handler runs as it. */
		accountId?: string;
		/** The delivery named `accountId`: if it is no longer the tenant's, fail rather than pick another. */
		accountRequired?: boolean;
	},
): Promise<WebhookFilterResult> {
	const normalizedHeaders = normalizeHeaders(headers);
	let parsedBody: WebhookBody | string =
		typeof body === 'string'
			? readWebhookBody(body, normalizedHeaders['content-type'])
			: body;

	const isEmptyBody =
		!parsedBody ||
		(typeof parsedBody === 'object' && Object.keys(parsedBody).length === 0);

	if (isEmptyBody && normalizedHeaders['x-goog-resource-uri']) {
		parsedBody = buildGoogleChannelBody(normalizedHeaders) || parsedBody;
	}

	const rawRequest = {
		headers: normalizedHeaders,
		body: parsedBody,
		...(query ? { query } : {}),
	} satisfies RawWebhookRequest;

	// Matching runs under the tenant the URL names, or `default`. When the URL
	// names none, the tenant is looked up below for the plugin that matched.
	const explicitTenantId = query?.tenantId;
	const tenantScopedCorsair = corsair.withTenant
		? corsair.withTenant(explicitTenantId || 'default')
		: corsair;

	// Known plugin IDs to check — or exactly the hub-identified one
	const hintedPlugin = options?.plugin as
		| (typeof BaseProviders)[number]
		| undefined;
	const pluginIds = hintedPlugin ? [hintedPlugin] : BaseProviders;

	for (const pluginId of pluginIds) {
		const plugin = tenantScopedCorsair[pluginId];

		// Skip if plugin is not enabled or has no webhooks
		if (!plugin || !plugin.webhooks) {
			continue;
		}

		// First, check the plugin-level pluginWebhookMatcher if it exists
		// This is a quick check to see if the webhook is even for this plugin.
		// Skipped when hub already identified the plugin — Hub's routing is
		// authoritative; matchers only exist to guess.
		if (
			!hintedPlugin &&
			plugin.pluginWebhookMatcher &&
			!claims(plugin.pluginWebhookMatcher, rawRequest, pluginId)
		) {
			// Plugin has a matcher but it didn't match - skip to next plugin
			continue;
		}

		// If no pluginWebhookMatcher defined, or if it matched, search individual webhooks
		const matched = findMatchingWebhook(plugin.webhooks, rawRequest);

		if (!matched) continue;

		let receivers: Receiver[] = [];
		let boundAccountId = options?.accountId;
		if (explicitTenantId && boundAccountId) {
			const internal = tryGetCorsairInternal(corsair);
			const row = internal?.database
				? await internal.database.db
						.selectFrom('corsair_accounts')
						.select('tenant_id')
						.where('id', '=', boundAccountId)
						.executeTakeFirst()
				: undefined;
			const owned = row?.tenant_id === explicitTenantId;
			if (options?.accountRequired) {
				const refusal = !owned
					? 'The account this delivery names is not connected'
					: !(await clientCanRunAs(corsair, pluginId, boundAccountId))
						? 'This client runs as another account; choosing one needs multiTenancy'
						: undefined;
				if (refusal) {
					return {
						plugin: pluginId,
						action: matched.path.join('.'),
						body: parsedBody,
						response: { success: false, error: refusal, statusCode: 503 },
					};
				}
			}
			if (!owned) boundAccountId = undefined;
		}
		if (corsair.withTenant && (!explicitTenantId || !boundAccountId)) {
			const resolved = await resolveReceivers(
				corsair,
				pluginId,
				rawRequest,
				explicitTenantId,
			);
			if (resolved.failed) {
				// A failed lookup is not "no link": running the default tenant's
				// handler could act on, or acknowledge, another tenant's delivery.
				return {
					plugin: pluginId,
					action: matched.path.join('.'),
					body: parsedBody,
					response: { success: false, ...resolved.failed },
				};
			}
			// `?tenantId=` names no tenant, so an empty one gets every receiver too.
			receivers = resolved.receivers;
		} else if (explicitTenantId && boundAccountId && corsair.withTenant) {
			receivers = [{ tenantId: explicitTenantId, accountId: boundAccountId }];
		}

		const webhookRequest = {
			payload: parsedBody,
			headers: normalizedHeaders,
			rawBody: typeof body === 'string' ? body : JSON.stringify(body),
			...(query ? { query } : {}),
			...(options?.hubVerified ? { hubVerified: true } : {}),
		};

		const run = async (match: MatchedWebhook): Promise<Outcome> => {
			const action = match.path.join('.');
			try {
				const response = await match.webhook.handler(
					// One account's handler or hooks must not change what the next one reads.
					receivers.length > 1
						? structuredClone(webhookRequest)
						: webhookRequest,
				);

				const returnToSenderObjectExists = !!Object.keys(
					response.returnToSender || {},
				)?.length;

				// A handler that refused the delivery (a wrong secret, a failed
				// signature check) says so with success: false. Report that, with
				// its error and status, instead of a success the sender never earned.
				if (response.success === false) {
					return {
						retry: (response.statusCode ?? 0) >= 500,
						result: {
							plugin: pluginId,
							action,
							body: parsedBody,
							response: {
								success: false,
								...(response.error ? { error: response.error } : {}),
								...(response.statusCode
									? { statusCode: response.statusCode }
									: {}),
							},
							...(response.responseHeaders && {
								responseHeaders: response.responseHeaders,
							}),
						},
					};
				}

				return {
					retry: false,
					result: {
						plugin: pluginId,
						action,
						body: parsedBody,
						response: returnToSenderObjectExists
							? { ...response?.returnToSender, success: true }
							: { success: true },
						...(returnToSenderObjectExists && {
							returnToSender: response.returnToSender,
						}),
						...(response.responseHeaders && {
							responseHeaders: response.responseHeaders,
						}),
					},
				};
			} catch (error) {
				console.error(
					`Error executing webhook handler for ${pluginId}.${action}:`,
					error,
				);
				return {
					// Sending it again can't give the account a key.
					retry: !isWebhookKeyMissing(error),
					noKey: isWebhookKeyMissing(error),
					result: {
						plugin: pluginId,
						action,
						body: parsedBody,
						response: {
							success: false,
							error: error instanceof Error ? error.message : 'Unknown error',
							// A handler that threw failed on our side, not on the sender's:
							// a 5xx keeps the delivery retryable.
							statusCode: 500,
						},
					},
				};
			}
		};

		// No linked account: the tenant the URL names, or `default`.
		if (receivers.length === 0) return (await run(matched)).result;
		const database = tryGetCorsairInternal(corsair)?.database;
		const accountIds = receivers.flatMap((r) => r.accountId ?? []);
		// Named before any handler runs, while the body is as it arrived.
		const eventKey =
			// One account may be left of several that shared the event. A delivery
			// that names its tenant is only ever for one.
			database && !explicitTenantId && accountIds.length > 0
				? sharedEventKey(pluginId, rawRequest)
				: undefined;
		const handled =
			database && eventKey
				? await accountsThatHandled(database, eventKey, accountIds)
				: new Set<string>();

		const accepted: WebhookFilterResult = {
			plugin: pluginId,
			action: matched.path.join('.'),
			body: parsedBody,
			response: { success: true },
		};
		// An account that is done says nothing about this delivery, which may be a
		// forged copy. Only the accounts that run it decide the answer.
		const left = receivers.filter(
			({ accountId }) => !accountId || !handled.has(accountId),
		);
		if (left.length === 0) return accepted;

		const outcomes = await Promise.all(
			left.map(({ tenantId, accountId }) => {
				const scoped = corsair.withTenant?.(
					tenantId,
					accountId ? { accounts: { [pluginId]: accountId } } : undefined,
				)[pluginId];
				return run(
					(scoped?.webhooks &&
						findMatchingWebhook(scoped.webhooks, rawRequest)) ||
						matched,
				);
			}),
		);
		const done = left.flatMap(({ accountId }, i) =>
			accountId && outcomes[i]?.result.response?.success ? accountId : [],
		);

		if (database && eventKey) {
			if (outcomes.some((o) => o.retry)) {
				await rememberHandled(database, eventKey, done);
			} else if (handled.size > 0 && done.length > 0) {
				await forgetHandled(database, eventKey, [...handled]);
			}
		}
		if (handled.size > 0 && outcomes.every((o) => o.noKey)) return accepted;
		return combineOutcomes(outcomes);
	}

	return {
		plugin: null,
		action: null,
		body: null,
	};
}
