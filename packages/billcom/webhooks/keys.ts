/**
 * BILL signs each subscription's notifications with that subscription's own
 * `securityKey`, returned once when the subscription is created and again
 * when it is rotated. The plugin keeps them in the account's
 * `webhook_signature` value, one word per subscription:
 * `<subscriptionId>=<securityKey>`. A bare word (no subscription id) is a key
 * set by hand, tried for any subscription.
 */

/** BILL subscription ids are UUID-shaped (`f6d06930-e3e2-4509-be37-4dbda29efc6i`). */
const SUBSCRIPTION_WORD =
	/^([0-9a-z]{8}-[0-9a-z]{4}-[0-9a-z]{4}-[0-9a-z]{4}-[0-9a-z]{12})=(.+)$/i;

export type BillcomSigningKeys = {
	/** Keys by subscription id. */
	bySubscription: Map<string, string>;
	/** Keys stored without a subscription id. */
	any: string[];
};

export function parseBillcomSigningKeys(
	stored: string | null | undefined,
): BillcomSigningKeys {
	const bySubscription = new Map<string, string>();
	const any: string[] = [];
	for (const word of (stored ?? '').split(/\s+/).filter(Boolean)) {
		const match = SUBSCRIPTION_WORD.exec(word);
		if (match?.[1] && match[2]) {
			bySubscription.set(match[1].toLowerCase(), match[2]);
		} else {
			any.push(word);
		}
	}
	return { bySubscription, any };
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
	if (/\s/.test(securityKey) || /\s/.test(subscriptionId)) {
		throw new Error('BILL securityKey or subscription id holds whitespace');
	}
	const id = subscriptionId.toLowerCase();
	const kept = (stored ?? '')
		.split(/\s+/)
		.filter(Boolean)
		.filter((word) => SUBSCRIPTION_WORD.exec(word)?.[1]?.toLowerCase() !== id);
	return [...kept, `${subscriptionId}=${securityKey}`].join(' ');
}

/** The stored value without `subscriptionId`'s key (after the subscription is deleted). */
export function withoutBillcomSigningKey(
	stored: string | null | undefined,
	subscriptionId: string,
): string {
	const id = subscriptionId.toLowerCase();
	return (stored ?? '')
		.split(/\s+/)
		.filter(Boolean)
		.filter((word) => SUBSCRIPTION_WORD.exec(word)?.[1]?.toLowerCase() !== id)
		.join(' ');
}
