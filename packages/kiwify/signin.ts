import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Token } from './tokens';
import { tokenStore } from './tokens';

/** One token for each pair of credentials. */
const tokens = tokenStore(500);

export type Credentials = {
	clientId: string;
	clientSecret: string;
	accountId: string;
};

const place = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

export const tokenFor = (id: string, credentials: Credentials) =>
	tokens.get(place(credentials), () => signIn(id, credentials));

/** Forgets a refused token, unless another call has replaced it already. */
export const forget = (credentials: Credentials, value: string) =>
	tokens.forget(place(credentials), value);

export function failure(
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
		`Kiwify ${id} failed (${status}): ${words}.`,
		{
			retryAfter: Number.isFinite(seconds)
				? Math.max(0, seconds * 1000)
				: undefined,
		},
	);
}

const granted = z.looseObject({
	access_token: z.string().regex(/^[!-~]+$/),
	// The reference sends it as text. Its pages say 24 hours in one place and 96 in another, so the answer decides.
	// Without a lifetime in it, the token serves the calls that wait for it and is not kept.
	expires_in: z.coerce.number().positive().catch(0),
});

async function signIn(
	id: string,
	{ clientId, clientSecret }: Credentials,
): Promise<Token> {
	const response = await fetch('https://public-api.kiwify.com/v1/oauth/token', {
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
		throw new Error(
			`Kiwify ${id}: the sign-in did not answer. Nothing was changed.`,
		);
	});
	if (response.status === 429 || response.status >= 500)
		throw failure(
			id,
			response.status,
			'the sign-in refused for now. Nothing was changed, so try again later',
			response.headers.get('Retry-After'),
		);
	// Another status, such as a 403 from a firewall, says nothing about the pair.
	if (!response.ok && response.status !== 400 && response.status !== 401)
		throw failure(
			id,
			response.status,
			'the sign-in was turned away, not because of the client ID or secret. Nothing was changed',
		);
	// Kiwify answers 400 auth_error to a wrong pair. The status says what that is: a failed sign-in.
	if (!response.ok)
		throw failure(id, 401, 'the client ID or client secret was not accepted');
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new Error(
			`Kiwify ${id}: the sign-in gave no token. Nothing was changed.`,
		);
	return {
		value: token.data.access_token,
		until: Date.now() + (token.data.expires_in - 60) * 1000,
	};
}
