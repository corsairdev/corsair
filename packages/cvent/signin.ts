import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Token } from './tokens';
import { tokenStore } from './tokens';
import { CventAPIError, notSent, told } from './transport';

/** One token for each pair of credentials. */
const tokens = tokenStore(500);

export type Credentials = {
	clientId: string;
	clientSecret: string;
	region?: string;
};

const HOSTS: Partial<Record<string, string>> = {
	north_america: 'https://api-platform.cvent.com',
	europe: 'https://api-platform-eur.cvent.com',
};

/** The data center of the account. An account is in one of the two, and the other does not know it. */
export function host(id: string, { region }: Credentials) {
	const name = (region?.trim() || 'north_america')
		.toLowerCase()
		.replace(/[\s-]+/g, '_');
	const found = HOSTS[name];
	if (!found)
		throw notSent(
			id,
			'The Cvent region has to be north_america or europe. Correct it in the connection.',
		);
	return found;
}

const place = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

export const tokenFor = (id: string, credentials: Credentials) =>
	tokens.get(place(credentials), () => signIn(id, credentials));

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
			body: told(`${words}.`),
		},
		`Cvent ${id} failed (${status}): ${words}.`,
		{
			retryAfter: Number.isFinite(seconds)
				? Math.max(0, seconds * 1000)
				: undefined,
		},
	);
}

const granted = z.looseObject({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.coerce.number().positive().catch(300),
});

async function signIn(id: string, credentials: Credentials): Promise<Token> {
	const { clientId, clientSecret } = credentials;
	const response = await fetch(`${host(id, credentials)}/ea/oauth2/token`, {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request.
		throw new CventAPIError(
			`Cvent ${id}: the sign-in did not answer. Nothing was changed.`,
		);
	});
	if (response.status === 429 || response.status >= 500)
		throw failure(
			id,
			response.status,
			'the sign-in refused for now. Nothing was changed, so try again later',
			response.headers.get('Retry-After'),
		);
	// Any other refusal means that the sign-in failed.
	if (!response.ok)
		throw failure(
			id,
			401,
			'the client ID or client secret was not accepted. An account in Europe needs the region europe',
		);
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new CventAPIError(
			`Cvent ${id}: the sign-in gave no token. Nothing was changed.`,
		);
	return {
		value: token.data.access_token,
		// A little early, so that a token does not run out on its way.
		until: Date.now() + Math.max(token.data.expires_in - 60, 1) * 1000,
	};
}
