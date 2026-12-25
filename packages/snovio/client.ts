import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Account = { clientId: string; clientSecret: string };

const HOST = 'https://api.snov.io';
const granted = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive().catch(3600),
});
type Token = { value: string; until: number };
/** One token for each account. Calls at the same time wait for the same request. */
const tokens = new Map<string, Promise<Token>>();

const failure = (id: string, status: number, words: string) =>
	new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`Snov.io ${id} failed (${status}): ${words}.`,
	);

async function signIn(id: Id, account: Account): Promise<Token> {
	const response = await fetch(`${HOST}/v1/oauth/access_token`, {
		method: 'POST',
		headers: { Accept: 'application/json' },
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: account.clientId,
			client_secret: account.clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request. Nothing has been changed yet.
		throw new Error(
			`Snov.io ${id}: the sign-in did not get an answer. Nothing was changed.`,
		);
	});
	if (response.status === 429 || response.status >= 500)
		throw failure(
			id,
			response.status,
			'the sign-in was refused for now. Nothing was changed, so try again later',
		);
	if (!response.ok)
		throw failure(id, 401, 'the API user ID or secret was not accepted');
	const token = granted.safeParse(await response.json().catch(() => undefined));
	if (!token.success)
		throw new Error(
			`Snov.io ${id}: the sign-in gave no token. Nothing was changed.`,
		);
	return {
		value: token.data.access_token,
		until: Date.now() + (token.data.expires_in - 60) * 1000,
	};
}

const place = ({ clientId, clientSecret }: Account) =>
	createHash('sha256')
		.update(JSON.stringify([clientId, clientSecret]))
		.digest('hex');

async function tokenFor(id: Id, account: Account) {
	const key = place(account);
	const kept = tokens.get(key);
	const saved = await kept?.catch(() => undefined);
	if (saved && saved.until > Date.now()) return saved.value;
	// Another call may have asked for a new one while this one waited. Nothing waits between here and the new entry.
	const newer = tokens.get(key);
	if (newer && newer !== kept) return (await newer).value;
	const next = signIn(id, account);
	tokens.set(key, next);
	next.catch(() => {
		if (tokens.get(key) === next) tokens.delete(key);
	});
	return (await next).value;
}

/** Forgets a refused token, unless another call has replaced it already. */
async function forget(account: Account, value: string) {
	const key = place(account);
	const saved = tokens.get(key);
	if ((await saved?.catch(() => undefined))?.value === value)
		if (tokens.get(key) === saved) tokens.delete(key);
}

// The body of a failed reply can be anything. Its text can hold customer data, so only field names are used.
function problem(_status: number, body: unknown): Problem {
	const { errors } = Object(body);
	return {
		fields:
			errors && typeof errors === 'object' && !Array.isArray(errors)
				? Object.keys(errors)
				: undefined,
	};
}

/** The address of a webhook can hold a token in its path, so only its host is shown. */
// Replies have passed no schema yet, so anything can come in.
function hostOnly(value: unknown) {
	if (typeof value !== 'string') return value;
	try {
		return `${new URL(value).origin}/***`;
	} catch {
		return '***';
	}
}

async function request(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	const call = (token: string) =>
		run(
			id,
			routes[id],
			{
				base: HOST,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, account.clientSecret],
			},
			args,
			problem,
		);
	const token = await tokenFor(id, account);
	try {
		return await call(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused token ran nothing, so the call is sent once more with a new one.
		await forget(account, token);
		return call(await tokenFor(id, account));
	}
}

/** Sends one operation with a token of the account. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'webhooks.create' && String(args.endpoint_url).includes('***'))
		throw new Error(
			'*** stands for a part of an address that this plugin does not show. Give the whole address.',
		);
	const reply = await request(resolved, id, args);
	return id.startsWith('webhooks.')
		? JSON.parse(JSON.stringify(reply), (name, value) =>
				name === 'end_point' ? hostOnly(value) : value,
			)
		: reply;
}
