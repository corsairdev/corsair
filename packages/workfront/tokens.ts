export type Token = {
	value: string;
	/** From this moment on the token is not used any more. */
	until: number;
};
/** Keeps tokens while they work, each under its own key, and no more than `limit` of them. */
export function tokenStore(limit: number) {
	const kept = new Map<string, Token>();
	// Sign-ins that are under way. They end by themselves and don't count for the limit.
	const pending = new Map<string, Promise<Token>>();
	/** Drops every token that ran out, whoever it belongs to. */
	const dropExpired = () => {
		for (const [key, { until }] of kept)
			if (until <= Date.now()) kept.delete(key);
	};
	return {
		/** The token under this key, or a new one. Calls that need the same one wait for the same sign-in. */
		async get(key: string, signIn: () => Promise<Token>) {
			dropExpired();
			const known = kept.get(key) ?? pending.get(key);
			// A sign-in that is under way counts for every call that waits for it, however short its token lasts.
			if (known) return (await known).value;
			// Nothing waits between the look above and the new entry, so only one call signs in.
			const next = signIn();
			pending.set(key, next);
			try {
				const token = await next;
				// The oldest makes room.
				const [oldest] = kept.keys();
				if (oldest !== undefined && kept.size >= limit) kept.delete(oldest);
				kept.set(key, token);
				return token.value;
			} finally {
				pending.delete(key);
			}
		},
		/** Forgets a refused token, unless another call has replaced it already. */
		forget(key: string, value: string) {
			if (kept.get(key)?.value === value) kept.delete(key);
		},
		keys: () => [...kept.keys()],
	};
}
