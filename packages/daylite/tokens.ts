import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

const RENEW = 'https://api.marketcircle.net/v1/personal_token/refresh_token';
const pair = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	refresh_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive(),
});
export type Token = { access: string; refresh: string; until: number };

async function renew(refresh: string): Promise<Token> {
	const url = new URL(RENEW);
	url.searchParams.set('refresh_token', refresh);
	let response: Response;
	try {
		response = await fetch(url, {
			headers: { Accept: 'application/json' },
			redirect: 'manual',
			signal: AbortSignal.timeout(30_000),
		});
	} catch {
		// The address holds the token, so the error of fetch stays out.
		throw new Error(
			'Daylite could not be reached to renew the personal token.',
		);
	}
	if (!response.ok) {
		// Daylite answers 400 invalid_grant for a token that was used or revoked.
		const gone =
			response.status >= 400 &&
			response.status < 500 &&
			response.status !== 429;
		const status = gone ? 401 : response.status;
		const message = gone
			? 'The Daylite personal token was used elsewhere or taken back. Make a new one and connect again.'
			: 'Daylite could not renew the personal token (' + response.status + ').';
		throw new ApiError(
			{ method: 'GET', url: 'personal token' },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: 'personal token',
				body: { message },
			},
			message,
		);
	}
	const found = pair.safeParse(
		await response.json().catch(() => undefined),
	).data;
	if (!found)
		throw new Error(
			'Daylite answered the renewal in a way it does not document. Make a new personal token.',
		);
	return {
		access: found.access_token,
		refresh: found.refresh_token,
		until: Date.now() + found.expires_in * 1000,
	};
}

/** What the account holds: the refresh token, and an access token when it is still good. */
export type Saved = { refresh?: string; access?: string };
export type TokenStore = {
	read: () => Promise<Saved>;
	/** Saves the refresh token first. Losing that one would lose the account. */
	save: (next: Token) => Promise<void>;
};
// About two seconds, for a renewal of another process to reach the database.
export const WAITS = [50, 100, 200, 400, 600, 700];
const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));
const DAY = 86_400_000;
type Spent = { next: Token; saved: boolean };
const usable = (token: Token) => token.until > Date.now() + 60_000;

/**
 * Turns the refresh token of a personal token into an access token. Each refresh
 * token works once. So the next one is kept in memory as soon as it is here and
 * saved right after. Calls that arrive together share one renewal, and each of them
 * saves it where it read the old one. Everything is filed by the refresh token, never by the workspace, which can hold two accounts.
 */
export function createPersonalTokens(waits: readonly number[] = WAITS) {
	const asking = new Map<string, Promise<Spent>>();
	// By the refresh token that Daylite has spent: what it gave for it.
	const spent = new Map<string, Spent>();

	/** One renewal for everyone who holds this token, kept as soon as it is here. */
	function renewed(refresh: string): Promise<Spent> {
		const known = spent.get(refresh);
		if (known) return Promise.resolve(known);
		const other = asking.get(refresh);
		if (other) return other;
		const run = renew(refresh)
			.then((next) => {
				for (const [old, entry] of spent)
					if (entry.saved && entry.next.until + DAY < Date.now())
						spent.delete(old);
				const entry = { next, saved: false };
				spent.set(refresh, entry);
				return entry;
			})
			.finally(() => asking.delete(refresh));
		asking.set(refresh, run);
		return run;
	}
	/** A database that stumbles once must not cost the account. */
	async function insist<T>(run: () => Promise<T>) {
		for (const wait of waits.slice(0, 3)) {
			try {
				return await run();
			} catch {
				await sleep(wait);
			}
		}
		return run();
	}
	async function follow(store: TokenStore, refresh: string): Promise<string> {
		let entry: Spent;
		try {
			entry = await renewed(refresh);
		} catch (error) {
			if (error instanceof ApiError && error.status === 401)
				return afterRefusal(store, refresh, error);
			throw error;
		}
		const { next } = entry;
		const now = await insist(store.read);
		if (now.refresh === refresh) await insist(() => store.save(next));
		else if (now.refresh !== next.refresh) {
			// Someone can have connected again meanwhile. Their token stays.
			spent.delete(refresh);
			if (!now.refresh)
				throw new Error('The Daylite account was disconnected.');
			return now.access ?? follow(store, now.refresh);
		}
		entry.saved = true;
		return usable(next) ? next.access : follow(store, next.refresh);
	}
	/** Another process may have used the token a moment ago and be saving the next one. */
	async function afterRefusal(
		store: TokenStore,
		refresh: string,
		error: ApiError,
	) {
		let newer: string | undefined;
		for (const wait of waits) {
			await sleep(wait);
			const now = await store.read();
			if (now.access && now.refresh !== refresh) return now.access;
			// Its access token is saved last. Give it one more look before renewing again.
			if (newer && now.refresh === newer) return follow(store, newer);
			newer = now.refresh === refresh ? undefined : now.refresh;
		}
		if (newer) return follow(store, newer);
		throw error;
	}
	return async (store: TokenStore): Promise<string | undefined> => {
		const { refresh, access } = await store.read();
		if (!refresh) return;
		return access ?? follow(store, refresh);
	};
}

// The end of the access token is saved with a mark of the two tokens it belongs to.
// Someone who connects again replaces the refresh token alone, and the access token
// of the old login must not go on from there.
const mark = (refresh: string, access: string) =>
	createHash('sha256')
		.update(refresh + ' ' + access)
		.digest('hex')
		.slice(0, 16);
export const endOf = ({ refresh, access, until }: Token) =>
	until + '.' + mark(refresh, access);
/** The saved access token, unless it is over or belongs to another login. */
export function stillGood(refresh?: string, access?: string, end?: string) {
	const [until, belongs] = end?.split('.') ?? [];
	if (!refresh || !access || belongs !== mark(refresh, access)) return;
	return usable({ refresh, access, until: Number(until) }) ? access : undefined;
}

/** A saved value, or nothing when the account has none yet. */
export async function stored(get?: () => Promise<string | null | undefined>) {
	try {
		return (await get?.()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
