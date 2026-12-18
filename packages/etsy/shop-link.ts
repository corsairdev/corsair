import { etsyAppCredentials, tryGetStoredKey } from './client';

/** The shop lookup's deadline, so a slow answer can't hold the caller's call. */
export const ETSY_SHOP_LOOKUP_TIMEOUT_MS = 10_000;

/**
 * When each shop lookup last ran in this process, by tenant, the user id that
 * starts the access token (`<user_id>.<token>`) and the user the stored link
 * was made for, so no token is kept. The tenant keeps one account's lookup
 * from holding back another account connected as the same Etsy user.
 */
const lookedUp = new Map<string, number>();

/** A user without a shop is checked again after an access token's lifetime, in case they open one. */
const RECHECK_MS = 60 * 60 * 1000;

/** What the lookup needs from an OAuth account's keys. */
export type EtsyShopLinkKeys = {
	get_shop_id: () => Promise<string | null | undefined>;
	set_shop_id: (value: string | null) => Promise<void>;
	get_shop_link: () => Promise<string | null | undefined>;
	set_shop_link: (value: string | null) => Promise<void>;
	get_access_token: () => Promise<string | null | undefined>;
	get_integration_credentials: () => Promise<{
		client_id: string | null;
		client_secret: string | null;
	}>;
};

/**
 * The Etsy user an access token belongs to: Etsy's tokens start with the
 * user's id (`<user_id>.<token>`). Undefined for a token without that prefix.
 */
export function etsyTokenUser(
	token: string | null | undefined,
): string | undefined {
	if (!token) return undefined;
	const dot = token.indexOf('.');
	return dot > 0 ? token.slice(0, dot) : undefined;
}

/** A stored shop link: the Etsy user it was made for and the shop. */
export type EtsyShopLink = { user: string | undefined; shop: string };

/**
 * The stored link value, `<user_id>:<shop_id>` (the user is empty for a token
 * without the user prefix). One value holds both, so they change together.
 */
export function etsyShopLinkValue(
	user: string | undefined,
	shop: string,
): string {
	return `${user ?? ''}:${shop}`;
}

/** Reads a stored link value; undefined when there is none or it is malformed. */
export function parseEtsyShopLink(
	value: string | null | undefined,
): EtsyShopLink | undefined {
	if (!value) return undefined;
	const colon = value.lastIndexOf(':');
	const shop = colon < 0 ? '' : value.slice(colon + 1);
	if (!shop) return undefined;
	return { user: colon > 0 ? value.slice(0, colon) : undefined, shop };
}

/**
 * Webhooks route by `shop_id`, but Etsy's token response names only the user
 * (the `<user_id>.` prefix of the access token). A call whose token belongs to
 * a user the stored link wasn't made for reads `GET /users/me` ("Returns basic
 * info for the user making the request": `user_id` and `shop_id`) and stores
 * the shop with that user in one value (`shop_link`, `<user_id>:<shop_id>`),
 * which deliveries are checked against, then `shop_id`, which routes them. So
 * a reconnect as another Etsy user looks the shop up again: the new user's
 * shop replaces the old one, and a user without a shop clears it, so the
 * previous seller's deliveries stop routing here. A lookup whose user the
 * account no longer holds a token for (it reconnected meanwhile) stores
 * nothing. A failed lookup never fails the caller's call; the account's next
 * call after an hour looks again (nothing retries without a call). A link
 * stored without its `shop_id` (the second write failed) is repaired by the
 * account's next call.
 */
export async function rememberEtsyShop(
	keys: EtsyShopLinkKeys,
	accessToken: string,
	base: string,
	tenantId: string | undefined,
): Promise<void> {
	const user = etsyTokenUser(accessToken);
	try {
		const link = parseEtsyShopLink(
			await tryGetStoredKey(() => keys.get_shop_link()),
		);
		const owner = link?.user;
		if (user && owner === user) {
			// The link is written first; if the `shop_id` write after it failed,
			// webhooks still route by the old (or no) shop. Set it again here,
			// so the next call repairs it.
			if (
				link &&
				(await tryGetStoredKey(() => keys.get_shop_id())) !== link.shop
			) {
				await keys.set_shop_id(link.shop);
			}
			return;
		}
		// Keyed by the tenant and the stored owner too, so neither another
		// account connected as the same user nor a switch to a user another
		// account linked holds this account's lookup back.
		const attempt = `${tenantId ?? 'default'}|${user ?? 'unprefixed'}|${owner ?? ''}`;
		const last = lookedUp.get(attempt);
		if (last !== undefined && Date.now() - last < RECHECK_MS) return;
		// Before the attempt is noted: an account without the app's key sends no
		// lookup, and the sign-in that brings the key must not wait out the hour.
		const app = await etsyAppCredentials(keys);
		if (!app?.client_id || !app.client_secret) return;
		lookedUp.set(attempt, Date.now());
		const response = await fetch(`${base}/users/me`, {
			headers: {
				Accept: 'application/json',
				'x-api-key': `${app.client_id}:${app.client_secret}`,
				Authorization: `Bearer ${accessToken}`,
			},
			signal: AbortSignal.timeout(ETSY_SHOP_LOOKUP_TIMEOUT_MS),
		});
		if (!response.ok) return;
		// `unknown` because the body is untrusted until checked below.
		const me: unknown = await response.json();
		const shopId =
			typeof me === 'object' && me !== null
				? (me as { shop_id?: unknown }).shop_id
				: undefined;
		// The account may have reconnected as another user while this ran: a
		// result for a user it no longer holds a token for is dropped, so it
		// can't overwrite the newer user's link.
		const current = etsyTokenUser(
			await tryGetStoredKey(() => keys.get_access_token()),
		);
		if (current !== user) return;
		if (typeof shopId === 'number' && Number.isInteger(shopId) && shopId > 0) {
			// The link (user and shop in one update) first: deliveries are
			// checked against it, so a delivery routed by the old `shop_id`
			// meanwhile is refused.
			await keys.set_shop_link(etsyShopLinkValue(user, String(shopId)));
			await keys.set_shop_id(String(shopId));
			return;
		}
		// This user has no shop: drop a link an earlier user left, and look
		// again later in case they open one.
		if (link || (await tryGetStoredKey(() => keys.get_shop_id()))) {
			await keys.set_shop_link(null);
			await keys.set_shop_id(null);
		}
	} catch {
		// The link only routes webhooks; the caller's own call goes on.
	}
}

/** Forgets which users were looked up (tests). */
export function resetEtsyShopLookups(): void {
	lookedUp.clear();
}
