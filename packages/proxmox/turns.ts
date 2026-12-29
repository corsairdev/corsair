const turns = new Map<string, Promise<void>>();

/**
 * Runs changes to one record one after another. Many of them first read the record and
 * send it back whole, so two at the same time would undo each other. A change of several
 * records waits for all of them. This holds for the calls of this process only.
 */
export async function inTurn<T>(
	records: readonly string[],
	work: () => Promise<T>,
) {
	// All places are taken at once, so two changes can never wait for each other.
	const mine = Promise.all(records.map((name) => turns.get(name))).then(work);
	// The next one waits for the end, good or bad.
	const over = mine.then(
		() => undefined,
		() => undefined,
	);
	for (const name of records) turns.set(name, over);
	try {
		return await mine;
	} finally {
		for (const name of records)
			if (turns.get(name) === over) turns.delete(name);
	}
}
