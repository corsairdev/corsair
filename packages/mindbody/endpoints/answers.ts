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
 * A wrapped answer is unwrapped, and one that says it failed throws.
 */
// `unknown` because the answer is untrusted JSON.
export function unwrapPushAnswer(id: string, value: unknown): unknown {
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
			`Mindbody ${id} failed${errors.length ? `: ${errors.join('; ')}` : ''}`,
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

/**
 * Adds a subscription's signing key to the tenant's webhook secret (keys
 * separated by spaces, one per subscription), where the webhook check reads
 * them. False when the tenant has no key store or the write failed.
 */
export async function storeMindbodySigningKey(
	ctx: MindbodyContext,
	signingKey: string,
): Promise<boolean> {
	const keys = keysOf(ctx);
	if (!keys || /\s/.test(signingKey)) return false;
	try {
		const current = (await keys.get_webhook_signature()) ?? '';
		const words = current.split(/\s+/).filter(Boolean);
		if (!words.includes(signingKey)) {
			await keys.set_webhook_signature([...words, signingKey].join(' '));
		}
		return true;
	} catch {
		return false;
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
): Promise<unknown> {
	const value = id.startsWith('webhookSubscriptions.')
		? unwrapPushAnswer(id, response)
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
