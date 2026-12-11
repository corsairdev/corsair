/**
 * BILL signs each subscription's notifications with that subscription's own
 * `securityKey`, returned once when the subscription is created and again
 * when it is rotated. The plugin keeps them in the account's
 * `webhook_signature` value as JSON:
 * `{"billcomSigningKeys":1,"bySubscription":{"<subscriptionId>":"<securityKey>"},"any":[]}`.
 * Any other value is one key set by hand, used whole (never split on spaces
 * or commas, Y90) and tried for any subscription.
 */

/** Marks the JSON form the plugin writes. */
const FORMAT = 'billcomSigningKeys';

export type BillcomSigningKeys = {
	/** Keys by subscription id (lowercase). */
	bySubscription: Map<string, string>;
	/** Keys set by hand, without a subscription id. */
	any: string[];
};

// `unknown` because the stored value is parsed before it is trusted.
function stringsOf(value: unknown): string[] {
	return Array.isArray(value)
		? value.filter(
				(item): item is string => typeof item === 'string' && item !== '',
			)
		: [];
}

export function parseBillcomSigningKeys(
	stored: string | null | undefined,
): BillcomSigningKeys {
	const bySubscription = new Map<string, string>();
	const text = (stored ?? '').trim();
	if (text === '') return { bySubscription, any: [] };
	if (text.startsWith('{')) {
		try {
			// `unknown` because the stored value is checked field by field below.
			const parsed = JSON.parse(text) as Record<string, unknown>;
			if (parsed && typeof parsed === 'object' && parsed[FORMAT] === 1) {
				const keys = parsed.bySubscription;
				if (keys && typeof keys === 'object' && !Array.isArray(keys)) {
					for (const [id, key] of Object.entries(keys)) {
						if (typeof key === 'string' && key !== '') {
							bySubscription.set(id.toLowerCase(), key);
						}
					}
				}
				return { bySubscription, any: stringsOf(parsed.any) };
			}
		} catch {
			// Not the plugin's JSON: a key set by hand that starts with `{`.
		}
	}
	return { bySubscription, any: [text] };
}

function serialize(keys: BillcomSigningKeys): string {
	return JSON.stringify({
		[FORMAT]: 1,
		bySubscription: Object.fromEntries(keys.bySubscription),
		any: keys.any,
	});
}

/**
 * The keys a notification for `subscriptionId` may be signed with: that
 * subscription's key and the keys set by hand. When the subscription has no
 * key stored (BILL's test notifications carry made-up ids), every key the
 * account holds is tried: each belongs to this account.
 */
export function billcomKeysFor(
	keys: BillcomSigningKeys,
	subscriptionId: string | undefined,
): string[] {
	const own = subscriptionId
		? keys.bySubscription.get(subscriptionId.toLowerCase())
		: undefined;
	if (own) return [own, ...keys.any];
	return [...keys.bySubscription.values(), ...keys.any];
}

/** The stored value with `subscriptionId`'s key set to `securityKey` (replacing an older one). */
export function withBillcomSigningKey(
	stored: string | null | undefined,
	subscriptionId: string,
	securityKey: string,
): string {
	if (securityKey === '' || subscriptionId === '') {
		throw new Error('BILL securityKey or subscription id is empty');
	}
	const keys = parseBillcomSigningKeys(stored);
	keys.bySubscription.set(subscriptionId.toLowerCase(), securityKey);
	return serialize(keys);
}

/** The stored value without `subscriptionId`'s key (after the subscription is deleted). */
export function withoutBillcomSigningKey(
	stored: string | null | undefined,
	subscriptionId: string,
): string {
	const keys = parseBillcomSigningKeys(stored);
	keys.bySubscription.delete(subscriptionId.toLowerCase());
	return serialize(keys);
}
