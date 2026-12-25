import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';

type Token = { value: string; expires: number };
// One token per account, shared by calls that start at the same time.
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

export type Credentials = {
	server: string;
	clientId: string;
	clientSecret: string;
	username: string;
	password: string;
};

const nameOf = (credentials: Credentials) =>
	createHash('sha256').update(JSON.stringify(credentials)).digest('hex');

function failed(status: number, words: string) {
	return new ApiError(
		{ method: 'POST', url: 'sign-in' },
		{
			url: 'sign-in',
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`GLPI sign-in failed (${status}): ${words}.`,
	);
}

async function exchange(credentials: Credentials): Promise<Token> {
	let response: Response;
	try {
		response = await fetch(`${credentials.server}/api.php/token`, {
			method: 'POST',
			headers: { Accept: 'application/json' },
			body: new URLSearchParams({
				grant_type: 'password',
				client_id: credentials.clientId,
				client_secret: credentials.clientSecret,
				username: credentials.username,
				password: credentials.password,
				scope: 'api',
			}),
			redirect: 'error',
			signal: AbortSignal.timeout(30_000),
		});
	} catch {
		// fetch errors can repeat the request, which holds the password.
		throw new Error('GLPI sign-in failed: no answer from the server.');
	}
	// Whatever the server sent. Each field is checked before use.
	const reply: unknown = await response.json().catch(() => undefined);
	const { error, access_token, expires_in } = Object(reply);
	if (!response.ok) {
		// GLPI answers 400 to a wrong password. That is still a failed sign-in.
		if (error === 'invalid_grant')
			throw failed(
				401,
				'the username or password was not accepted, or the account needs a second factor',
			);
		if (error === 'invalid_client' || error === 'unauthorized_client')
			throw failed(
				401,
				'the client ID or client secret was not accepted, or the client lacks the grant type Password',
			);
		if (error === 'invalid_scope')
			throw failed(403, 'the OAuth client lacks the scope api');
		throw failed(
			response.status,
			response.status === 404
				? 'there is no GLPI 11 or later at this address'
				: 'the server did not sign the account in',
		);
	}
	if (typeof access_token !== 'string' || !/^[!-~]+$/.test(access_token))
		throw new Error(
			'GLPI sign-in gave no access token. Check that the server address is the one of GLPI.',
		);
	const seconds = Number(expires_in) || 3600;
	// Renewed a minute early, so a token cannot run out on the way.
	return {
		value: access_token,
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

/** Drops a token the server refused, unless a newer one has replaced it. */
export async function forget(credentials: Credentials, value: string) {
	const name = nameOf(credentials);
	const saved = tokens.get(name);
	const token = await saved?.token.catch(() => undefined);
	if (token?.value === value && tokens.get(name) === saved) tokens.delete(name);
}
