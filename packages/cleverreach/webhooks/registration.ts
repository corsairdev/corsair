import { randomBytes } from 'node:crypto';
import type { CleverReachContext } from '../index';
import { parseCleverReachWebhookSecret } from './index';

/**
 * What webhooks.register keeps on the tenant (REVIEW-X7 X71). CleverReach
 * checks the endpoint with a GET during the registration, so the verify token
 * the endpoint answers with is stored before the call; the call token and
 * encryption secret the registration returns are stored after it and never
 * returned. Everything is one space-separated value, the tenant's webhook
 * secret (`verify=<token> call=<call_token> secret=<secret>`), which the
 * webhook check reads.
 */

/** The keys this module reads and writes (`ctx.keys` is absent without a database). */
type WebhookKeys = {
	get_webhook_signature: () => Promise<string | null | undefined>;
	set_webhook_signature: (value: string) => Promise<unknown>;
};

/** Field names in a registration's answer that hold CleverReach's tokens. */
const TOKEN_FIELDS = ['call_token', 'calltoken', 'secret', 'verify'] as const;

function keysOf(ctx: CleverReachContext): WebhookKeys | undefined {
	const keys = (ctx as { keys?: Partial<WebhookKeys> }).keys;
	return keys?.get_webhook_signature && keys.set_webhook_signature
		? (keys as WebhookKeys)
		: undefined;
}

function words(value: string | null | undefined): string[] {
	return (value ?? '').split(/\s+/).filter((word) => word.length > 0);
}

// `unknown` because a provider answer is untrusted JSON until a schema parses it.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * The verify token webhooks.register sends: the one the webhook check answers
 * with (the default tenant's `webhookSecret` option first, then the stored
 * value, as the key builder reads them), else a new one stored on the tenant
 * before CleverReach's check arrives. Throws when there is none and storing
 * one fails, since CleverReach would then refuse the registration.
 */
export async function cleverreachVerifyToken(
	ctx: CleverReachContext,
): Promise<string> {
	const keys = keysOf(ctx);
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	let stored: string | null | undefined;
	let unreadable = false;
	try {
		stored = await keys?.get_webhook_signature();
	} catch {
		unreadable = true;
	}
	const option = isDefaultTenant ? ctx.options.webhookSecret : undefined;
	const existing = parseCleverReachWebhookSecret(
		[option, stored].filter(Boolean).join(' '),
	).verifyToken;
	if (existing) return existing;
	// Writing a new value now would replace the stored call tokens and secrets
	// with the verify token alone, and every existing registration would get 401s.
	if (unreadable) {
		throw new Error(
			"CleverReach webhooks.register couldn't read this tenant's stored webhook secret, so it can't add a verify token without losing the stored tokens; nothing was registered",
		);
	}

	// 32 hex characters: within CleverReach's 10-50, and never a call token.
	const token = randomBytes(16).toString('hex');
	try {
		if (!keys) throw new Error('no key store');
		await keys.set_webhook_signature(
			[`verify=${token}`, ...words(stored)].join(' '),
		);
	} catch {
		throw new Error(
			"CleverReach webhooks.register couldn't store a verify token for this tenant, so CleverReach's endpoint check would fail; nothing was registered",
		);
	}
	return token;
}

/** Removes CleverReach's tokens from one object (in place) and returns them by field. */
function takeTokens(holder: unknown): Record<string, string> {
	const found: Record<string, string> = {};
	if (!isRecord(holder)) return found;
	for (const field of TOKEN_FIELDS) {
		if (!(field in holder)) continue;
		const value = holder[field];
		if (typeof value === 'string' && value.trim()) found[field] = value.trim();
		delete holder[field];
	}
	return found;
}

/** Removes CleverReach's tokens at every level of a listing (in place). */
// `unknown` because the listing's shape is undocumented.
function dropTokens(value: unknown, depth = 0): void {
	if (depth > 6) return;
	if (Array.isArray(value)) {
		for (const item of value) dropTokens(item, depth + 1);
		return;
	}
	if (!isRecord(value)) return;
	takeTokens(value);
	for (const inner of Object.values(value)) dropTokens(inner, depth + 1);
}

/**
 * Keeps the tokens CleverReach returns out of an answer. webhooks.register's
 * call token and secret are stored on the tenant (`tokens_stored` says
 * whether they were); a webhooks.list entry that carries one (undocumented)
 * loses it.
 */
// `unknown` because the answer is untrusted until the output schema parses it.
export async function keepCleverReachWebhookTokens(
	ctx: CleverReachContext,
	id: string,
	response: unknown,
): Promise<unknown> {
	if (id === 'webhooks.list') {
		dropTokens(response);
		return response;
	}
	if (id !== 'webhooks.register' || !isRecord(response)) return response;
	const tokens = takeTokens(response);
	const callToken = tokens.call_token ?? tokens.calltoken;
	const added = [
		callToken ? `call=${callToken}` : undefined,
		tokens.secret ? `secret=${tokens.secret}` : undefined,
	].filter((word): word is string => word !== undefined);
	let stored = false;
	const keys = keysOf(ctx);
	if (callToken && keys) {
		try {
			const current = words(await keys.get_webhook_signature());
			const fresh = added.filter((word) => !current.includes(word));
			if (fresh.length > 0) {
				await keys.set_webhook_signature([...current, ...fresh].join(' '));
			}
			stored = true;
		} catch {
			stored = false;
		}
	}
	return { ...response, tokens_stored: stored };
}
