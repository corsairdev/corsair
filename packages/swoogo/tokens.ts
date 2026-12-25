export type Token = {
	value: string;
	/** From this moment on the token is not used any more. */
	until: number;
};
/** A sign-in, and its token once it has come. */
type SignIn = { token: Promise<Token>; ready?: Token };

/** Keeps tokens while they work, each under its own key, and no more than `limit` of them, besides those still on their way. */
export function tokenStore(limit: number) {
	const kept = new Map<string, SignIn>();
	/** Drops every token that ran out, whoever it belongs to. */
	const dropExpired = () => {
		for (const [key, { ready }] of kept)
			if (ready && ready.until <= Date.now()) kept.delete(key);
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
		async get(key: string, signIn: () => Promise<Token>) {
			dropExpired();
			const known = kept.get(key);
			// A sign-in that is under way counts for every call that waits for it, however short its token lasts.
			if (known) return (await known.token).value;
			// Nothing waits between the look above and the new entry, so only one call signs in.
			makeRoom();
			const next: SignIn = { token: signIn() };
			kept.set(key, next);
			next.token.then(
				(token) => {
					next.ready = token;
				},
				() => {
					if (kept.get(key) === next) kept.delete(key);
				},
			);
			return (await next.token).value;
		},
		/** Forgets a refused token, unless another call has replaced it already. */
		forget(key: string, value: string) {
			if (kept.get(key)?.ready?.value === value) kept.delete(key);
		},
		keys: () => [...kept.keys()],
	};
}
