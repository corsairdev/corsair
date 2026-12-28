/** The end of the last change that had a record to itself, and the end of everything that was begun. */
type Turn = { alone: Promise<unknown>; all: Promise<unknown> };
const turns = new Map<string, Turn>();

/**
 * Runs changes to one record one after another. Many of them first read the record and
 * send it back whole, so two at the same time would undo each other. A change of several
 * records waits for all of them. Changes that only share something run side by side, and
 * wait for one that needs it to itself. This holds for the calls of this process only.
 */
export async function inTurn<T>(
	records: readonly string[],
	work: () => Promise<T>,
	shared: readonly string[] = [],
) {
	// All places are taken at once, so two changes can never wait for each other.
	const mine = Promise.all([
		...records.map((name) => turns.get(name)?.all),
		...shared.map((name) => turns.get(name)?.alone),
	]).then(work);
	// The next one waits for the end, good or bad.
	const over = mine.then(
		() => undefined,
		() => undefined,
	);
	const take = (name: string, turn: Turn) => {
		turns.set(name, turn);
		void turn.all.then(() => {
			if (turns.get(name) === turn) turns.delete(name);
		});
	};
	for (const name of records) take(name, { alone: over, all: over });
	for (const name of shared) {
		const before = turns.get(name);
		take(name, {
			alone: before?.alone ?? Promise.resolve(),
			all: Promise.all([before?.all, over]),
		});
	}
	return mine;
}
