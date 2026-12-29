import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Token } from './tokens';
import { tokenStore } from './tokens';

export type Credentials = {
	clientId: string;
	clientSecret: string;
	environment?: string;
};
/** The servers of an environment. */
export function server(environment?: string) {
	const name = environment?.trim().toLowerCase() || 'production';
	if (name !== 'production' && name !== 'sandbox')
		throw new Error('The HelloAsso environment is production or sandbox.');
	const domain = name === 'sandbox' ? 'helloasso-sandbox.com' : 'helloasso.com';
	return { api: `https://api.${domain}`, documents: `https://docs.${domain}` };
}

const place = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

const tokens = tokenStore(
	500,
	(error) => error instanceof ApiError && error.status === 401,
);

/**
 * A token for this key. HelloAsso allows 50 sign-ins an hour, and asks for the refresh token
 * instead of a new sign-in: https://dev.helloasso.com/docs/getting-started
 */
export const tokenFor = (id: string, credentials: Credentials) =>
	tokens.get(place(credentials), (refresh) => signIn(id, credentials, refresh));

/** Forgets a refused token, unless another call has replaced it already. */
export const forget = (credentials: Credentials, value: string) =>
	tokens.forget(place(credentials), value);

function failure(
	id: string,
	status: number,
	words: string,
	wait?: string | null,
) {
	const seconds = wait
		? Number.isFinite(Number(wait))
			? Number(wait)
			: (Date.parse(wait) - Date.now()) / 1000
		: Number.NaN;
	return new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`HelloAsso ${id} failed (${status}): ${words}.`,
		{
			retryAfter: Number.isFinite(seconds)
				? Math.max(0, seconds * 1000)
				: undefined,
		},
	);
}

const granted = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	refresh_token: z.string().nullish(),
	expires_in: z.coerce.number().positive().catch(1799),
});

async function signIn(
	id: string,
	{ clientId, clientSecret, environment }: Credentials,
	refresh?: string,
): Promise<Token> {
	const ask = (fields: Record<string, string>) =>
		fetch(`${server(environment).api}/oauth2/token`, {
			method: 'POST',
			headers: { Accept: 'application/json' },
			body: new URLSearchParams(fields),
			redirect: 'error',
			signal: AbortSignal.timeout(30_000),
		}).catch(() => undefined);
	const renewed =
		refresh &&
		(await ask({
			grant_type: 'refresh_token',
			client_id: clientId,
			client_secret: clientSecret,
			refresh_token: refresh,
		}));
	// Only a refresh token that was refused leads to a new sign-in. A wait or a fault is passed on.
	const refused =
		renewed &&
		renewed.status >= 400 &&
		renewed.status < 500 &&
		renewed.status !== 429;
	const response =
		refresh && !refused
			? renewed || undefined
			: await ask({
					grant_type: 'client_credentials',
					client_id: clientId,
					client_secret: clientSecret,
				});
	// Nothing but the sign-in ran, so a repeat is safe.
	if (!response)
		throw new Error(
			`HelloAsso ${id}: no answer from the sign-in. Nothing was sent.`,
		);
	const { status } = response;
	if (status === 429)
		throw failure(
			id,
			429,
			'too many sign-ins with this key, wait before the next one',
			response.headers.get('Retry-After'),
		);
	if (status >= 500)
		throw failure(id, status, 'the sign-in had a fault. Nothing was sent');
	if (!response.ok)
		throw failure(
			id,
			401,
			'the client ID and client secret were not accepted. Keys from helloasso-sandbox.com need the environment sandbox',
		);
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new Error(
			`HelloAsso ${id}: the sign-in gave no token. Nothing was sent.`,
		);
	const { access_token, refresh_token, expires_in } = token.data;
	return {
		value: access_token,
		// A minute early, so a token does not end on its way.
		until: Date.now() + Math.max(30, expires_in - 60) * 1000,
		refresh: refresh_token ?? undefined,
	};
}
