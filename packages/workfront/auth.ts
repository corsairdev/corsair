import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { retryAfter } from './client';
import type { Token } from './tokens';
import { tokenStore } from './tokens';

// One token per credential, shared by calls that start at the same time.
const tokens = tokenStore(500);

export type Credentials = {
	clientId: string;
	clientSecret: string;
	/** The list the credential shows. Adobe names none for Workfront. */
	scopes: string;
};

const TOKEN_URL = 'https://ims-na1.adobelogin.com/ims/token/v3';

const nameOf = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

/** Only a refused credential is a reason to check it. */
const signInAdvice = (status: number, check: string) =>
	status === 401 || status === 403
		? check
		: status === 429 || status >= 500
			? 'The sign-in service is busy or not available. Nothing was sent. Try again later.'
			: 'The sign-in was refused. Nothing was sent.';

async function exchange(credentials: Credentials): Promise<Token> {
	let response: Response;
	try {
		response = await fetch(TOKEN_URL, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				client_id: credentials.clientId,
				client_secret: credentials.clientSecret,
				scope: credentials.scopes,
			}).toString(),
			redirect: 'error',
			signal: AbortSignal.timeout(30_000),
		});
	} catch {
		// fetch errors can repeat the request, which holds the credentials.
		throw new Error(
			'Adobe Workfront sign-in failed: the service did not answer.',
		);
	}
	if (!response.ok) {
		const refusal = (await response.json().catch(() => null)) as {
			// Checked by String below, whatever the service sent.
			error?: unknown;
		} | null;
		// A server can answer 400 to a wrong key. That is still a failed sign-in.
		const status = /^(invalid_client|invalid_grant|unauthorized_client)$/.test(
			String(refusal?.error),
		)
			? 401
			: response.status;
		const message =
			refusal?.error === 'invalid_scope'
				? 'Adobe refused the scopes. Copy them from the cURL command of the credential in the Developer Console, where they stand after scope=.'
				: signInAdvice(status, 'Check the client ID and client secret.');
		throw new ApiError(
			{ method: 'POST', url: 'sign-in' },
			{
				url: 'sign-in',
				ok: false,
				status,
				statusText: 'Request failed',
				body: { message },
			},
			`Adobe Workfront sign-in failed (${status}). ${message}`,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	const reply = (await response.json().catch(() => null)) as {
		// Both fields are checked below, whatever the service sent.
		access_token?: unknown;
		expires_in?: unknown;
	} | null;
	if (typeof reply?.access_token !== 'string' || !reply.access_token)
		throw new Error('Adobe Workfront sign-in returned no access token.');
	const seconds = Number(reply.expires_in) || 3600;
	// Renew a minute early, so a token can't run out on the way.
	return {
		value: reply.access_token,
		until: Date.now() + Math.max(seconds - 60, 1) * 1000,
	};
}

export const accessToken = (credentials: Credentials) =>
	tokens.get(nameOf(credentials), () => exchange(credentials));

/** Drops a token the service refused, unless a newer one has replaced it. */
export const forget = (credentials: Credentials, value: string) =>
	tokens.forget(nameOf(credentials), value);
