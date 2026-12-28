import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { retryAfter } from './client';
import type { Token } from './tokens';
import { tokenStore } from './tokens';

// One token per credential, shared by calls that start at the same time.
const tokens = tokenStore(500);

export type Credentials = {
	subdomain: string;
	clientId: string;
	clientSecret: string;
};

export const base = ({ subdomain }: { subdomain: string }) =>
	'https://' + subdomain + '.onelogin.com';

const nameOf = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

async function exchange(credentials: Credentials): Promise<Token> {
	let response: Response;
	try {
		response = await fetch(base(credentials) + '/auth/oauth2/v2/token', {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				Authorization:
					'Basic ' +
					Buffer.from(
						credentials.clientId + ':' + credentials.clientSecret,
					).toString('base64'),
			},
			body: JSON.stringify({ grant_type: 'client_credentials' }),
			redirect: 'error',
			signal: AbortSignal.timeout(30_000),
		});
	} catch {
		// fetch errors can repeat the request, which holds the credentials.
		throw new Error(
			'OneLogin sign-in failed: the service did not answer. Nothing was changed.',
		);
	}
	if (!response.ok) {
		// A wrong ID or secret is a 401. The request always has the documented form, so a
		// 400 or 404 is about the account too, such as a wrong subdomain.
		const status = [400, 404].includes(response.status) ? 401 : response.status;
		// Only a refused credential is a reason to check it.
		const message =
			status === 401 || status === 403
				? 'Check the subdomain, the client ID and the client secret. Nothing was changed.'
				: status === 429 || status >= 500
					? 'The sign-in service is busy or not available. Nothing was changed. Try again later.'
					: 'The sign-in was refused. Nothing was changed.';
		throw new ApiError(
			{ method: 'POST', url: 'sign-in' },
			{
				url: 'sign-in',
				ok: false,
				status,
				statusText: 'Request failed',
				body: { message },
			},
			`OneLogin sign-in failed (${status}). ${message}`,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	const reply = (await response.json().catch(() => null)) as {
		// Both fields are checked below, whatever the service sent.
		access_token?: unknown;
		expires_in?: unknown;
	} | null;
	if (typeof reply?.access_token !== 'string' || !reply.access_token)
		throw new Error(
			'OneLogin sign-in returned no access token. Nothing was changed.',
		);
	const seconds = Number(reply.expires_in) || 36_000;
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
