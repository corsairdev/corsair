export type Token = {
	value: string;
	/** From this moment on the token is not used any more. */
	until: number;
};
/** A sign-in, and its token once it has come. */
type SignIn = { token: Promise<Token>; ready?: Token };

/** Keeps tokens while they work, each under its own key, and no more than `limit` of them. */
export function tokenStore(limit: number) {
	const kept = new Map<string, SignIn>();
	/** Drops every token that ran out, whoever it belongs to. */
	const dropExpired = () => {
		for (const [key, { ready }] of kept)
			if (ready && ready.until <= Date.now()) kept.delete(key);
	};
	/** The oldest tokens make room. A sign-in under way stays, because other calls can be waiting for it. */
	const makeRoom = (most: number) => {
		for (const [key, { ready }] of kept) {
			if (kept.size <= most) return;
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
			makeRoom(limit - 1);
			const next: SignIn = { token: signIn() };
			kept.set(key, next);
			next.token.then(
				(token) => {
					next.ready = token;
					// Many sign-ins at once can have filled the store past its limit.
					makeRoom(limit);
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
