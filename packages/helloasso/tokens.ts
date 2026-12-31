export type Token = {
	value: string;
	/** From this moment on the token is not used any more. */
	until: number;
	/** Gets the next token, for as long as this one is kept. */
	refresh?: string;
};
/** A sign-in, and its token once it has come. */
type SignIn = { token: Promise<Token>; ready?: Token };

/** How long an expired token stays, because its refresh token saves a whole sign-in. */
const GRACE = 60 * 60_000;

/**
 * Keeps tokens under their own key, and no more than `limit` of them, besides those still on their way.
 * `refused` tells a sign-in that was turned down from one that only has to wait.
 */
export function tokenStore(
	limit: number,
	refused: (error: unknown) => boolean,
) {
	const kept = new Map<string, SignIn>();
	/** Drops every token that ended a while ago, whoever it belongs to. */
	const dropOld = () => {
		for (const [key, { ready }] of kept)
			if (ready && ready.until + GRACE <= Date.now()) kept.delete(key);
	};
	/** Drops the oldest tokens until there is room. A sign-in that is under way stays, because calls wait for it. */
	const makeRoom = () => {
		for (const [key, { ready }] of kept) {
			if (kept.size < limit) return;
			if (ready) kept.delete(key);
		}
	};
	return {
		/** The token under this key, or a new one. Calls that need the same one wait for the same sign-in. */
		async get(key: string, signIn: (refresh?: string) => Promise<Token>) {
			dropOld();
			const known = kept.get(key);
			// A sign-in that is under way counts for every call that waits for it, however short its token lasts.
			if (known && (!known.ready || known.ready.until > Date.now()))
				return (await known.token).value;
			// Nothing waits between the look above and the new entry, so only one call signs in.
			if (!known) makeRoom();
			const next: SignIn = { token: signIn(known?.ready?.refresh) };
			kept.delete(key);
			kept.set(key, next);
			next.token.then(
				(token) => {
					next.ready = token;
				},
				(error) => {
					if (kept.get(key) !== next) return;
					// After a wait or a fault the refresh token is still good.
					if (known && !refused(error)) kept.set(key, known);
					else kept.delete(key);
				},
			);
			return (await next.token).value;
		},
		/** Ends a refused token, unless another call has replaced it already. Its refresh token still counts. */
		forget(key: string, value: string) {
			const entry = kept.get(key);
			if (entry?.ready?.value !== value) return;
			if (entry.ready.refresh)
				entry.ready = { ...entry.ready, until: Date.now() };
			else kept.delete(key);
		},
		keys: () => [...kept.keys()],
	};
}
