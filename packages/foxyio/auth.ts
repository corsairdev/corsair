import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { retryAfter } from './client';

type Token = { value: string; expires: number };
// One token per credential, shared by calls that start at the same time.
const tokens = new Map<string, { token: Promise<Token>; expires: number }>();
const MAX_TOKENS = 500;

/** Drops what has run out, then the oldest, so accounts that are gone leave nothing behind. */
function makeRoom() {
	for (const [name, { expires }] of tokens)
		if (expires <= Date.now()) tokens.delete(name);
	for (const name of tokens.keys()) {
		if (tokens.size < MAX_TOKENS) break;
		tokens.delete(name);
	}
}

/** What Foxy's "Get Token" page shows once. The refresh token lasts ten years and never changes. */
export type Credentials = {
	clientId: string;
	clientSecret: string;
	refreshToken: string;
};

const TOKEN_URL = 'https://api.foxycart.com/token';

const nameOf = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

async function exchange(credentials: Credentials): Promise<Token> {
	let response: Response;
	try {
		response = await fetch(TOKEN_URL, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
				'FOXY-API-VERSION': '1',
			},
			body: new URLSearchParams({
				grant_type: 'refresh_token',
				refresh_token: credentials.refreshToken,
				client_id: credentials.clientId,
				client_secret: credentials.clientSecret,
			}).toString(),
			redirect: 'error',
			signal: AbortSignal.timeout(30_000),
		});
	} catch {
		// fetch errors can repeat the request, which holds the credentials.
		throw new Error('Foxy sign-in failed: the service did not answer.');
	}
	if (!response.ok) {
		const refusal = (await response.json().catch(() => null)) as {
			// Checked by String below, whatever the service sent.
			error?: unknown;
		} | null;
		// Some servers answer 400 to a wrong key. That is still a failed sign-in.
		const status = /^(invalid_client|invalid_grant|unauthorized_client)$/.test(
			String(refusal?.error),
		)
			? 401
			: response.status;
		throw new ApiError(
			{ method: 'POST', url: 'sign-in' },
			{
				url: 'sign-in',
				ok: false,
				status,
				statusText: 'Request failed',
				body: undefined,
			},
			`Foxy sign-in failed (${status}). Check the client ID, client secret and refresh token.`,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	const reply = (await response.json().catch(() => null)) as {
		// Both fields are checked below, whatever the service sent.
		access_token?: unknown;
		expires_in?: unknown;
	} | null;
	if (typeof reply?.access_token !== 'string' || !reply.access_token)
		throw new Error('Foxy sign-in returned no access token.');
	const seconds = Number(reply.expires_in) || 3600;
	// Renew a minute early, so a token can't run out on the way.
	return {
		value: reply.access_token,
		expires: Date.now() + Math.max(seconds - 60, 1) * 1000,
	};
}

export async function accessToken(credentials: Credentials) {
	const name = nameOf(credentials);
	const saved = tokens.get(name);
	const token = await saved?.token.catch(() => undefined);
	if (token && token.expires > Date.now()) return token.value;
	// Another call may have started an exchange while this one waited.
	let pending = tokens.get(name);
	if (!pending || pending === saved) {
		makeRoom();
		const entry = {
			token: exchange(credentials),
			expires: Number.POSITIVE_INFINITY,
		};
		pending = entry;
		tokens.set(name, entry);
		entry.token.then(
			({ expires }) => {
				entry.expires = expires;
			},
			() => {
				if (tokens.get(name) === entry) tokens.delete(name);
			},
		);
	}
	return (await pending.token).value;
}

/** Drops a token the service refused, unless a newer one has replaced it. */
export async function forget(credentials: Credentials, value: string) {
	const name = nameOf(credentials);
	const saved = tokens.get(name);
	const token = await saved?.token.catch(() => undefined);
	if (token?.value === value && tokens.get(name) === saved) tokens.delete(name);
}
