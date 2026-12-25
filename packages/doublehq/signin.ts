import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export type Credentials = { clientId: string; clientSecret: string };
type Token = { value: string; until: number };
type Slot = { promise: Promise<Token>; ready?: Token };
/** One token for each pair of credentials. Calls that need it at the same time wait for the same request. */
const slots = new Map<string, Slot>();

const place = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

export async function tokenFor(id: string, credentials: Credentials) {
	const key = place(credentials);
	const now = slots.get(key);
	if (now && (!now.ready || now.ready.until > Date.now()))
		return (await now.promise).value;
	const slot: Slot = { promise: signIn(id, credentials) };
	slots.set(key, slot);
	try {
		slot.ready = await slot.promise;
		return slot.ready.value;
	} catch (error) {
		if (slots.get(key) === slot) slots.delete(key);
		throw error;
	}
}

/** Forgets a refused token, unless another call has replaced it already. */
export function forget(credentials: Credentials, value: string) {
	const key = place(credentials);
	if (slots.get(key)?.ready?.value === value) slots.delete(key);
}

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
		`Double ${id} failed (${status}): ${words}.`,
		{
			retryAfter: Number.isFinite(seconds)
				? Math.max(0, seconds * 1000)
				: undefined,
		},
	);
}

const granted = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	// The reference says that a token lasts 24 hours.
	expires_in: z.coerce.number().positive().catch(3600),
});

async function signIn(
	id: string,
	{ clientId, clientSecret }: Credentials,
): Promise<Token> {
	const response = await fetch('https://api.doublehq.com/oauth/token', {
		method: 'POST',
		headers: { Accept: 'application/json' },
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request.
		throw new Error(
			`Double ${id}: the sign-in did not answer. Nothing was changed.`,
		);
	});
	if (response.status === 429 || response.status >= 500)
		throw failure(
			id,
			response.status,
			'the sign-in refused for now. Nothing was changed, so try again later',
			response.headers.get('Retry-After'),
		);
	// Double answers 400 invalid_client to a wrong pair. The status says what that is: a failed sign-in.
	if (!response.ok)
		throw failure(id, 401, 'the client ID or client secret was not accepted');
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new Error(
			`Double ${id}: the sign-in gave no token. Nothing was changed.`,
		);
	return {
		value: token.data.access_token,
		until: Date.now() + (token.data.expires_in - 60) * 1000,
	};
}
