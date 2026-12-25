import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export type Credentials = { consumerKey: string; consumerSecret: string };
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
		`Swoogo ${id} failed (${status}): ${words}.`,
		{
			retryAfter: Number.isFinite(seconds)
				? Math.max(0, seconds * 1000)
				: undefined,
		},
	);
}

const granted = z.object({ access_token: z.string().regex(/^[!-~]+$/) });

/** Swoogo wants both parts encoded before they are joined: https://developer.swoogo.com/api-reference/introduction */
async function signIn(
	id: string,
	{ consumerKey, consumerSecret }: Credentials,
): Promise<Token> {
	const pair = [consumerKey, consumerSecret].map(encodeURIComponent).join(':');
	const response = await fetch('https://api.swoogo.com/api/v1/oauth2/token', {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			Authorization: `Basic ${Buffer.from(pair).toString('base64')}`,
		},
		body: new URLSearchParams({ grant_type: 'client_credentials' }),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => undefined);
	// Nothing but the sign-in ran, so a repeat is safe.
	if (!response)
		throw new Error(
			`Swoogo ${id}: no answer from the sign-in. Nothing was sent.`,
		);
	const { status } = response;
	if (status === 429)
		throw failure(
			id,
			429,
			'too many requests, wait before the next one',
			response.headers.get('X-Rate-Limit-Reset'),
		);
	if (status >= 500)
		throw failure(id, status, 'the sign-in had a fault. Nothing was sent');
	if (!response.ok)
		throw failure(
			id,
			401,
			'the consumer key and consumer secret were not accepted',
		);
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new Error(
			`Swoogo ${id}: the sign-in gave no token. Nothing was sent.`,
		);
	return {
		value: token.data.access_token,
		// A token works for 30 minutes. expires_at has no time zone, so it is not used.
		until: Date.now() + 28 * 60_000,
	};
}
