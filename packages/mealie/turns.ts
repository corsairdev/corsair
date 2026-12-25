import type { Route } from './transport';

const turns = new Map<string, Promise<unknown>>();

/**
 * Runs changes to one record one after another. Many of them first read the record and
 * send it back whole, so two at the same time would undo each other. This holds for the
 * calls of this process only.
 */
export async function inTurn<T>(
	server: string,
	id: string,
	{ path, riskLevel }: Route,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, unknown>,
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
	const name = JSON.stringify([
		server,
		...(together ? [together] : [id.split('.')[0], ...record]),
	]);
	const mine = (turns.get(name) ?? Promise.resolve()).then(work);
	// The next one waits for the end, good or bad.
	const over = mine.then(
		() => undefined,
		() => undefined,
	);
	turns.set(name, over);
	try {
		return await mine;
	} finally {
		if (turns.get(name) === over) turns.delete(name);
	}
}
