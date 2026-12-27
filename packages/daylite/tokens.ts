import { ApiError } from 'corsair/http';
import { z } from 'zod';

const RENEW = 'https://api.marketcircle.net/v1/personal_token/refresh_token';
const pair = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	refresh_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive(),
});
type Token = { access: string; refresh: string; until: number };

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
		throw new ApiError(
			{ method: 'GET', url: 'personal token' },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: 'personal token',
				body: {},
			},
			gone
				? 'The Daylite personal token was used elsewhere or taken back. Make a new one and connect again.'
				: 'Daylite could not renew the personal token (' +
						response.status +
						').',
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

/**
 * Turns the refresh token of a personal token into an access token. Each refresh
 * token works once, so the next one is saved before anything else happens, and
 * calls that arrive together share one renewal.
 */
export function createPersonalTokens() {
	const live = new Map<string, { from: string; token: Promise<Token> }>();
	// Daylite has spent the old token by now, so a next one that could not be saved is
	// kept here and saved at the next call.
	const unsaved = new Map<string, { from: string; next: Token }>();
	return async (
		tenant: string,
		read: () => Promise<string | undefined>,
		save: (next: string) => Promise<void>,
	): Promise<string | undefined> => {
		const saved = await read();
		if (!saved) return;
		const last = live.get(tenant);
		if (last) {
			const token = await last.token.catch(() => undefined);
			if (
				token &&
				(saved === token.refresh || saved === last.from) &&
				token.until > Date.now() + 60_000
			)
				return token.access;
		}
		// Another call may have started a renewal while this one waited.
		const other = live.get(tenant);
		if (other && other !== last && other.from === saved)
			return (await other.token).access;
		const start = async (refresh: string): Promise<Token> => {
			const kept = unsaved.get(tenant);
			const next = kept?.from === refresh ? kept.next : await renew(refresh);
			// Someone can have connected again meanwhile. Their token stays.
			const now = await read();
			if (now !== refresh) {
				unsaved.delete(tenant);
				if (!now) throw new Error('The Daylite account was disconnected.');
				return start(now);
			}
			unsaved.set(tenant, { from: refresh, next });
			await save(next.refresh);
			unsaved.delete(tenant);
			return next.until > Date.now() + 60_000 ? next : start(next.refresh);
		};
		const token = start(saved).catch(async (error) => {
			// Another process may have used it a moment ago and saved the next one.
			const newer = await read();
			if (
				!(error instanceof ApiError && error.status === 401) ||
				!newer ||
				newer === saved
			)
				throw error;
			return start(newer);
		});
		const entry = { from: saved, token };
		live.set(tenant, entry);
		try {
			return (await token).access;
		} catch (error) {
			if (live.get(tenant) === entry) live.delete(tenant);
			throw error;
		}
	};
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
