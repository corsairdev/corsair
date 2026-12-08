import { createHash } from 'node:crypto';
import { tryGetStoredKey } from './client';

/** The shop lookup's deadline, so a slow answer can't hold the caller's call. */
export const ETSY_SHOP_LOOKUP_TIMEOUT_MS = 10_000;

/** Tokens whose shop lookup already ran in this process (a SHA-256 prefix, never the token). */
const lookedUp = new Set<string>();

/** What the lookup needs from an OAuth account's keys. */
export type EtsyShopLinkKeys = {
	get_shop_id: () => Promise<string | null | undefined>;
	set_shop_id: (value: string) => Promise<void>;
	get_integration_credentials: () => Promise<{
		client_id: string | null;
		client_secret: string | null;
	}>;
};

function fingerprint(token: string): string {
	return createHash('sha256').update(token).digest('hex').slice(0, 16);
}

/**
 * Webhooks route by `shop_id`, but Etsy's token response names only the user
 * (the `<user_id>.` prefix of the access token). The first call with a new
 * token reads `GET /users/me` ("Returns basic info for the user making the
 * request": `user_id` and `shop_id`) and stores the shop id on the account.
 * A user without a shop stores nothing. A failed lookup never fails the
 * caller's call, and each token is looked up once per process.
 */
export async function rememberEtsyShop(
	keys: EtsyShopLinkKeys,
	accessToken: string,
	base: string,
): Promise<void> {
	const seen = fingerprint(accessToken);
	if (lookedUp.has(seen)) return;
	lookedUp.add(seen);
	try {
		if (await tryGetStoredKey(() => keys.get_shop_id())) return;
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
		}
	} catch {
		// The link only routes webhooks; the caller's own call goes on.
	}
}

/** Forgets which tokens were looked up (tests). */
export function resetEtsyShopLookups(): void {
	lookedUp.clear();
}
