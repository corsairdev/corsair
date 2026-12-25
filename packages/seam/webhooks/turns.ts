const last = new Map<string, Promise<void>>();

/** Setups for one address take turns, so a second one finds the webhook that the first one made. */
export async function inTurn<T>(address: string, work: () => Promise<T>) {
	const before = last.get(address);
	const result = before ? before.then(work) : work();
	// The next one starts after this one, whether it worked or not.
	const over = result.then(
		() => undefined,
		() => undefined,
	);
	last.set(address, over);
	try {
		return await result;
	} finally {
		if (last.get(address) === over) last.delete(address);
	}
}
