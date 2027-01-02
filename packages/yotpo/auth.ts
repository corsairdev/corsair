import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { retryAfter } from './client';
import type { Token } from './tokens';
import { tokenStore } from './tokens';

/** One store. The loyalty program has a GUID and a key of its own. */
export type Store = {
	secret: string;
	storeId: string;
	loyaltyGuid?: string;
	loyaltyKey?: string;
};
// One token per store and secret, shared by calls that start at the same time.
const tokens = tokenStore(500);
const nameOf = ({ secret, storeId }: Store) =>
	createHash('sha256')
		.update(JSON.stringify([storeId, secret]))
		.digest('hex');
// Yotpo names no end for a token and asks for a new one about once a day.
const DAY = 24 * 60 * 60 * 1000;

async function exchange({ secret, storeId }: Store): Promise<Token> {
	let response: Response;
	try {
		response = await fetch(
			'https://api.yotpo.com/core/v3/stores/' +
				encodeURIComponent(storeId) +
				'/access_tokens',
			{
				method: 'POST',
				headers: {
					Accept: 'application/json',
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ secret }),
				redirect: 'error',
				signal: AbortSignal.timeout(30_000),
			},
		);
	} catch {
		// fetch errors can repeat the request, which holds the secret.
		throw new Error(
			'Yotpo sign-in failed: the service did not answer. Nothing was changed.',
		);
	}
	if (!response.ok) {
		// A store ID that Yotpo does not know gives a 404. That is a failed sign-in too.
		const status = response.status === 404 ? 401 : response.status;
		const message =
			(status === 401 ? 'Check the store ID and the API secret. ' : '') +
			'Nothing was changed.';
		throw new ApiError(
			{ method: 'POST', url: 'sign-in' },
			{
				url: 'sign-in',
				ok: false,
				status,
				statusText: 'Request failed',
				body: { message },
			},
			`Yotpo sign-in failed (${status}). ${message}`,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	const reply = (await response.json().catch(() => null)) as {
		// Checked below, whatever the service sent.
		access_token?: unknown;
	} | null;
	const token = reply?.access_token;
	if (typeof token !== 'string' || !token || /[^!-~]/.test(token))
		throw new Error(
			'Yotpo sign-in returned no access token. Nothing was changed.',
		);
	return { value: token, until: Date.now() + DAY };
}

export const accessToken = (store: Store) =>
	tokens.get(nameOf(store), () => exchange(store));

/** Drops a token the service refused, unless a newer one has replaced it. */
export const forget = (store: Store, value: string) =>
	tokens.forget(nameOf(store), value);
