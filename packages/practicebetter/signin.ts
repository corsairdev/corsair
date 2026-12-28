import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Token } from './tokens';
import { tokenStore } from './tokens';
import { PracticebetterAPIError, told } from './transport';

/** One token for each pair of credentials. */
const tokens = tokenStore(500);

export type Credentials = { clientId: string; clientSecret: string };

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
		`Practice Better ${id} failed (${status}): ${words}.`,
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

async function signIn(
	id: string,
	{ clientId, clientSecret }: Credentials,
): Promise<Token> {
	const response = await fetch('https://api.practicebetter.io/oauth2/token', {
		method: 'POST',
		headers: { Accept: 'application/json' },
		body: new URLSearchParams({
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request.
		throw new PracticebetterAPIError(
			`Practice Better ${id}: the sign-in did not answer. Nothing was changed.`,
		);
	});
	if (response.status === 429 || response.status >= 500)
		throw failure(
			id,
			response.status,
			'the sign-in refused for now. Nothing was changed, so try again later',
			response.headers.get('Retry-After'),
		);
	// The reference lists 400 and 401 for a refused pair. Either way the sign-in failed.
	if (!response.ok)
		throw failure(
			id,
			401,
			'the client ID or client secret was not accepted, or the key allows other IP addresses only',
		);
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new PracticebetterAPIError(
			`Practice Better ${id}: the sign-in gave no token. Nothing was changed.`,
		);
	return {
		value: token.data.access_token,
		// A little early, so that a token does not run out on its way.
		until: Date.now() + Math.max(token.data.expires_in - 60, 1) * 1000,
	};
}
