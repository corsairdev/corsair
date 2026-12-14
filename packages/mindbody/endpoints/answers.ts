import type { MindbodyRequest } from '../client';
import { scrubMindbodyText } from '../client';
import type { MindbodyContext } from '../index';

/**
 * Fields left out of every answer (X68): they open or spend something for
 * whoever holds them. `CardNumber` is a stored credit card's number (the
 * answer keeps `LastFour`), `GiftCardBarcodeId` spends a gift card a client
 * bought, `VirtualStreamLink` opens a class's livestream, and
 * `messageSignatureKey` signs webhook events (webhookSubscriptions.create
 * stores it on the tenant instead).
 */
export const MINDBODY_DROPPED_FIELDS: ReadonlySet<string> = new Set([
	'CardNumber',
	'GiftCardBarcodeId',
	'VirtualStreamLink',
	'messageSignatureKey',
]);

/** How deep answers are walked; Mindbody's are a few levels deep. */
const MAX_DEPTH = 32;

// `unknown` because answers are untrusted JSON until the output schema parses them.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** A copy of the answer without the dropped fields, at any depth. */
// `unknown` because the walk goes through any JSON value.
export function withoutDroppedFields(value: unknown, depth = 0): unknown {
	if (depth > MAX_DEPTH) return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutDroppedFields(item, depth + 1));
	}
	if (!isRecord(value)) return value;
	const out: Record<string, unknown> = {};
	for (const [name, inner] of Object.entries(value)) {
		if (MINDBODY_DROPPED_FIELDS.has(name)) continue;
		out[name] = withoutDroppedFields(inner, depth + 1);
	}
	return out;
}

/**
 * The Webhooks API's reference models each answer as
 * `{ isSuccess, errorInformation, value }`; its examples show the value
 * alone, and its error bodies come in PascalCase, so both casings are read.
 * A wrapped answer is unwrapped, and one that says it failed throws. Its
 * text arrives in an HTTP 200, past the error-body scrub, so `scrub` takes
 * out what the call sent, email addresses and phone numbers first.
 */
// `unknown` because the answer is untrusted JSON.
export function unwrapPushAnswer(
	id: string,
	value: unknown,
	scrub: (text: string) => string,
): unknown {
	if (!isRecord(value)) return value;
	const pick = (name: string) =>
		Object.hasOwn(value, name)
			? value[name]
			: value[name.charAt(0).toUpperCase() + name.slice(1)];
	const hasField = (name: string) =>
		Object.hasOwn(value, name) ||
		Object.hasOwn(value, name.charAt(0).toUpperCase() + name.slice(1));
	if (!hasField('isSuccess') || !hasField('value')) return value;
	if (pick('isSuccess') === false) {
		const information = pick('errorInformation');
		const errors = Array.isArray(information)
			? information
					.filter(isRecord)
					.map((error) =>
						[
							error.errorType ?? error.ErrorType,
							error.errorMessage ?? error.ErrorMessage,
						]
							.filter((part) => typeof part === 'string' && part)
							.join(': '),
					)
					.filter(Boolean)
					.slice(0, 5)
			: [];
		throw new Error(
			`Mindbody ${id} failed${errors.length ? `: ${scrub(errors.join('; '))}` : ''}`,
		);
	}
	return pick('value');
}

/** The keys this module reads and writes (`ctx.keys` is absent without a database). */
type WebhookKeys = {
	get_webhook_signature: () => Promise<string | null | undefined>;
	set_webhook_signature: (value: string) => Promise<unknown>;
};

function keysOf(ctx: MindbodyContext): WebhookKeys | undefined {
	const keys = (ctx as { keys?: Partial<WebhookKeys> }).keys;
	return keys?.get_webhook_signature && keys.set_webhook_signature
		? (keys as WebhookKeys)
		: undefined;
}

function wordsOf(value: string | null | undefined): string[] {
	return (value ?? '').split(/\s+/).filter(Boolean);
}

/** How many times a key is written again after another writer replaced it. */
const STORE_ATTEMPTS = 3;

/**
 * Appends the key, then reads the value back: a write from elsewhere that
 * replaced it in between (another process) is merged and written again.
 */
async function appendSigningKey(
	keys: WebhookKeys,
	signingKey: string,
): Promise<boolean> {
	try {
		for (let attempt = 0; attempt < STORE_ATTEMPTS; attempt++) {
			const words = wordsOf(await keys.get_webhook_signature());
			if (words.includes(signingKey)) return true;
			await keys.set_webhook_signature([...words, signingKey].join(' '));
		}
		return wordsOf(await keys.get_webhook_signature()).includes(signingKey);
	} catch {
		return false;
	}
}

/**
 * Stores in flight per tenant. Each one starts after the last, so two creates
 * in one process never append to the same stale value.
 */
const storing = new Map<string, Promise<boolean>>();

/**
 * Adds a subscription's signing key to the tenant's webhook secret (keys
 * separated by spaces, one per subscription), where the webhook check reads
 * them. True only when a read after the write holds the key; false when the
 * tenant has no key store or the write failed.
 */
export async function storeMindbodySigningKey(
	ctx: MindbodyContext,
	signingKey: string,
): Promise<boolean> {
	const keys = keysOf(ctx);
	if (!keys || /\s/.test(signingKey)) return false;
	const tenant = ctx.tenantId ?? 'default';
	const next = (storing.get(tenant) ?? Promise.resolve(true)).then(() =>
		appendSigningKey(keys, signingKey),
	);
	storing.set(tenant, next);
	try {
		return await next;
	} finally {
		if (storing.get(tenant) === next) storing.delete(tenant);
	}
}

/**
 * What an operation returns from Mindbody's answer: Webhooks API answers
 * unwrapped, webhookSubscriptions.create's signing key stored on the tenant
 * (`signatureKeyStored` says whether it was), and the dropped fields left out.
 */
// `unknown` because the answer is untrusted JSON until the output schema parses it.
export async function mindbodyAnswer(
	ctx: MindbodyContext,
	id: string,
	response: unknown,
	request: MindbodyRequest,
): Promise<unknown> {
	const value = id.startsWith('webhookSubscriptions.')
		? unwrapPushAnswer(id, response, (text) => scrubMindbodyText(text, request))
		: response;
	if (id === 'webhookSubscriptions.create' && isRecord(value)) {
		const signingKey = value.messageSignatureKey;
		const stored =
			typeof signingKey === 'string' && signingKey.length > 0
				? await storeMindbodySigningKey(ctx, signingKey)
				: false;
		return {
			...(withoutDroppedFields(value) as Record<string, unknown>),
			signatureKeyStored: stored,
		};
	}
	return withoutDroppedFields(value);
}
