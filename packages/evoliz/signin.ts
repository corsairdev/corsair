import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export type Credentials = { publicKey: string; secretKey: string };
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
		`Evoliz ${id} failed (${status}): ${words}.`,
		{
			retryAfter: Number.isFinite(seconds)
				? Math.max(0, seconds * 1000)
				: undefined,
		},
	);
}

const granted = z.object({ access_token: z.string().regex(/^[!-~]+$/) });
// Evoliz lets a token live for 20 minutes. Its docs show the end of it with and without a time zone, so the plugin counts by itself.
const LIFE = 18 * 60_000;

async function signIn(
	id: string,
	{ publicKey, secretKey }: Credentials,
): Promise<Token> {
	const started = Date.now();
	const response = await fetch('https://www.evoliz.io/api/v1/login', {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ public_key: publicKey, secret_key: secretKey }),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request.
		throw new Error(
			`Evoliz ${id}: the sign-in did not answer. Nothing was changed.`,
		);
	});
	if (response.status === 429 || response.status >= 500)
		throw failure(
			id,
			response.status,
			'the sign-in refused for now. Nothing was changed, so try again later',
			response.headers.get('Retry-After'),
		);
	if (!response.ok)
		throw failure(id, 401, 'the public key or secret key was not accepted');
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new Error(
			`Evoliz ${id}: the sign-in gave no token. Nothing was changed.`,
		);
	return { value: token.data.access_token, until: started + LIFE };
}
