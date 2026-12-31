import type { Raw, Route } from './transport';

const turns = new Map<string, Promise<void>>();

/**
 * Runs changes to one record one after another. Many of them first read the record and
 * send it back whole, so two at the same time would undo each other. This holds for the
 * calls of this process only.
 */
export function inTurn<T>(
	server: string,
	id: string,
	{ path, riskLevel }: Route,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, Raw>,
	work: () => Promise<T>,
	/** Set when calls on different records change the same thing. */
	together?: string,
) {
	const record = [...path.matchAll(/\{(\w+)\}/g)].map(([, name]) =>
		// One id can be written with and without capitals and dashes.
		String(args[name!])
			.toLowerCase()
			.replaceAll('-', ''),
	);
	if (riskLevel === 'read' || !(together || record.length)) return work();
	return after(
		[
			JSON.stringify([
				server,
				...(together ? [together] : [id.split('.')[0], ...record]),
			]),
		],
		work,
	);
}

/** Runs one change to several records when no other change to any of them runs. */
export const inTurnAll = <T>(
	server: string,
	id: string,
	records: readonly string[],
	work: () => Promise<T>,
) =>
	after(
		records.map((record) =>
			JSON.stringify([
				server,
				id.split('.')[0],
				record.toLowerCase().replaceAll('-', ''),
			]),
		),
		work,
	);

async function after<T>(names: readonly string[], work: () => Promise<T>) {
	// All places are taken at once, so two such changes cannot wait for each other.
	const mine = Promise.all(names.map((name) => turns.get(name))).then(work);
	// The next one waits for the end, good or bad.
	const over = mine.then(
		() => undefined,
		() => undefined,
	);
	for (const name of names) turns.set(name, over);
	try {
		return await mine;
	} finally {
		for (const name of names) if (turns.get(name) === over) turns.delete(name);
	}
}
