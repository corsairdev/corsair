import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import { slug } from './slug';
import type { Problem, Route } from './transport';
import { retryAfter, run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Account = { clientId: string; clientSecret: string; orgSlug: string };

const SIGN_IN = 'https://identity.officernd.com/oauth/token';
const granted = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive().catch(3600),
});
type Token = { value: string; until: number };
/** A sign-in, and its token once it has come. */
type SignIn = { token: Promise<Token>; ready?: Token };
/** One sign-in for each application and scope. Calls that need the same one wait for the same request. */
const tokens = new Map<string, SignIn>();

const failure = (id: string, status: number, words: string, wait?: number) =>
	new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: undefined,
		},
		`OfficeRnD Flex ${id} failed (${status}): ${words}.`,
		{ retryAfter: wait },
	);

async function signIn(id: Id, account: Account, scope: string): Promise<Token> {
	const response = await fetch(SIGN_IN, {
		method: 'POST',
		headers: { Accept: 'application/json' },
		body: new URLSearchParams({
			client_id: account.clientId,
			client_secret: account.clientSecret,
			grant_type: 'client_credentials',
			scope,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		// The cause can hold the request. Nothing has been changed yet.
		throw new Error(
			`OfficeRnD Flex ${id}: the sign-in server did not answer. Nothing was changed.`,
		);
	});
	// The sign-in server can answer anything.
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		if (response.status === 429 || response.status >= 500)
			throw failure(
				id,
				response.status,
				'the sign-in server refused for now. Nothing was changed, so try again later',
				retryAfter(response),
			);
		if (/scope/.test(String(Object(body).error)))
			throw failure(
				id,
				403,
				`the application lacks the scope ${scope}. Add it in Settings > Data & Extensibility > Developer Tools`,
			);
		throw failure(id, 401, 'the client ID or client secret was not accepted');
	}
	const token = granted.safeParse(body);
	if (!token.success)
		throw new Error(
			`OfficeRnD Flex ${id}: the sign-in server gave no token. Nothing was changed.`,
		);
	return {
		value: token.data.access_token,
		until: Date.now() + (token.data.expires_in - 60) * 1000,
	};
}

const place = ({ clientId, clientSecret }: Account, scope: string) =>
	createHash('sha256')
		.update(JSON.stringify([clientId, clientSecret, scope]))
		.digest('hex');

async function tokenFor(id: Id, account: Account, scope: string) {
	const key = place(account, scope);
	const kept = tokens.get(key);
	// A sign-in that is under way counts for every call that waits for it, however short its token lasts.
	if (kept && (!kept.ready || kept.ready.until > Date.now()))
		return (await kept.token).value;
	// Nothing waits between the look above and the new entry, so only one call signs in.
	const next: SignIn = { token: signIn(id, account, scope) };
	tokens.set(key, next);
	next.token.then(
		(token) => {
			next.ready = token;
		},
		() => {
			if (tokens.get(key) === next) tokens.delete(key);
		},
	);
	return (await next.token).value;
}

/** Forgets a refused token, unless another call has replaced it already. */
function forget(account: Account, scope: string, value: string) {
	const key = place(account, scope);
	if (tokens.get(key)?.ready?.value === value) tokens.delete(key);
}

// The body of a failed reply can be anything. Its message can hold customer data, so it is not repeated.
function problem(status: number, body: unknown): Problem {
	const { code } = Object(body);
	return {
		code,
		text:
			status === 404
				? 'there is no such record, or the organization slug is wrong'
				: undefined,
	};
}

/** Signing secrets come back only from the call that creates a webhook. */
// Replies have passed no schema yet, so anything can come in.
function clean(id: Id, reply: unknown): unknown {
	const hooks = id.startsWith('webhooks.');
	if (!hooks && id !== 'integrations.get') return reply;
	return JSON.parse(JSON.stringify(reply), (name, value) =>
		name === 'secret' && id !== 'webhooks.create'
			? undefined
			: hooks && name === 'url'
				? hidden(value)
				: value,
	);
}

/** Sends one operation and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	const space = slug(account.orgSlug);
	if (!space)
		throw new Error(
			`OfficeRnD Flex ${id}: the organization slug is not valid. Give the short name, such as my-space.`,
		);
	const route: Route = routes[id];
	const scope = route.scope ?? '';
	const call = async (token: string) =>
		run(
			id,
			route,
			{
				base: `https://app.officernd.com/api/v2/organizations/${space}`,
				headers: { Authorization: `Bearer ${token}` },
				secrets: [token, account.clientSecret],
			},
			args,
			problem,
		);
	const token = await tokenFor(id, account, scope);
	try {
		return await call(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused token ran nothing, so the call is sent once more with a new one.
		forget(account, scope, token);
		return call(await tokenFor(id, account, scope));
	}
}

export async function send(resolved: string, id: Id, args: Loose) {
	if (id.startsWith('webhooks.')) refuseHidden(args.url);
	return clean(id, await request(resolved, id, args));
}
