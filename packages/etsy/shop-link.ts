import { tryGetStoredKey } from './client';

/** The shop lookup's deadline, so a slow answer can't hold the caller's call. */
export const ETSY_SHOP_LOOKUP_TIMEOUT_MS = 10_000;

/**
 * When each shop lookup last ran in this process, by the user id that starts
 * the access token (`<user_id>.<token>`) and the user the stored link was
 * made for, so no token is kept.
 */
const lookedUp = new Map<string, number>();

/** A user without a shop is checked again after an access token's lifetime, in case they open one. */
const RECHECK_MS = 60 * 60 * 1000;

/** What the lookup needs from an OAuth account's keys. */
export type EtsyShopLinkKeys = {
	get_shop_id: () => Promise<string | null | undefined>;
	set_shop_id: (value: string | null) => Promise<void>;
	get_shop_user_id: () => Promise<string | null | undefined>;
	set_shop_user_id: (value: string | null) => Promise<void>;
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

/**
 * Webhooks route by `shop_id`, but Etsy's token response names only the user
 * (the `<user_id>.` prefix of the access token). A call whose token belongs to
 * a user the stored link wasn't made for reads `GET /users/me` ("Returns basic
 * info for the user making the request": `user_id` and `shop_id`) and stores
 * the shop with that user (`shop_user_id`). So a reconnect as another Etsy
 * user looks the shop up again: the new user's shop replaces the old one, and
 * a user without a shop clears it, so the previous seller's deliveries stop
 * routing here. A failed lookup never fails the caller's call, and a lookup
 * for the same user and stored link runs at most once an hour per process.
 */
export async function rememberEtsyShop(
	keys: EtsyShopLinkKeys,
	accessToken: string,
	base: string,
): Promise<void> {
	const user = etsyTokenUser(accessToken);
	try {
		const owner = await tryGetStoredKey(() => keys.get_shop_user_id());
		if (user && owner === user) return;
		// Keyed by the stored owner too, so an account that switched to a user
		// another account already linked in this process still looks up.
		const attempt = `${user ?? 'unprefixed'}|${owner ?? ''}`;
		const last = lookedUp.get(attempt);
		if (last !== undefined && Date.now() - last < RECHECK_MS) return;
		lookedUp.set(attempt, Date.now());
		const { client_id, client_secret } =
			await keys.get_integration_credentials();
		if (!client_id || !client_secret) return;
		const response = await fetch(`${base}/users/me`, {
			headers: {
				Accept: 'application/json',
				'x-api-key': `${client_id}:${client_secret}`,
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
		if (typeof shopId === 'number' && Number.isInteger(shopId) && shopId > 0) {
			await keys.set_shop_id(String(shopId));
			await keys.set_shop_user_id(user ?? null);
			return;
		}
		// This user has no shop: drop a link an earlier user left, and look
		// again later in case they open one.
		if (
			owner !== undefined ||
			(await tryGetStoredKey(() => keys.get_shop_id()))
		) {
			await keys.set_shop_id(null);
			await keys.set_shop_user_id(null);
		}
	} catch {
		// The link only routes webhooks; the caller's own call goes on.
	}
}

/** Forgets which users were looked up (tests). */
export function resetEtsyShopLookups(): void {
	lookedUp.clear();
}
