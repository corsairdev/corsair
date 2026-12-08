export type EntityChange = {
	/** Entity type as the plugin db names it ('messages', 'issues'). */
	type: string;
	id: string;
	/** Full record; required unless `deleted`. Each plugin's entity schema validates it on upsert, so core keeps it untyped. */
	data?: unknown;
	deleted?: true;
	/** Field in `data` holding the provider's time or version; the write is skipped when the stored copy's value is newer. */
	newerBy?: string;
};

export type ApplyChangesResult = {
	written: number;
	deleted: number;
	skipped: number;
	/** Corsair entity ids of the rows written, in change order. */
	ids: string[];
};

// The narrow slice of a plugin's entity client that applyChanges uses; record data is plugin-specific (see EntityChange.data).
type EntityStore = {
	findByEntityId(id: string): Promise<{ data: unknown } | null>;
	upsertByEntityId(id: string, data: unknown): Promise<{ id: string }>;
	deleteByEntityId(id: string): Promise<boolean>;
};

export class ApplyChangesError extends Error {
	constructor(readonly failed: { type: string; id: string; reason: string }[]) {
		super(
			`${failed.length} webhook change(s) failed: ${failed
				.map((f) => `${f.type}:${f.id} (${f.reason})`)
				.join('; ')}`,
		);
		this.name = 'ApplyChangesError';
	}
}

const finite = (n: number) => (Number.isFinite(n) ? n : undefined);

// `value` is whatever the plugin stored in its `newerBy` field (Date, ISO string, epoch, Slack ts), so it is untyped.
function toMillis(value: unknown): number | undefined {
	if (value instanceof Date) return finite(value.getTime());
	const numeric =
		typeof value === 'number' ||
		(typeof value === 'string' && /^\d+(\.\d+)?$/.test(value));
	if (numeric) {
		const n = Number(value);
		// below 1e11 a bare number is epoch seconds (Slack ts), not milliseconds
		return finite(n < 1e11 ? n * 1000 : n);
	}
	if (typeof value !== 'string') return undefined;
	return finite(Date.parse(value));
}

/** True only when both sides parse as times and `a` is strictly later than `b`. */
export function isNewerTime(a: unknown, b: unknown): boolean {
	const left = toMillis(a);
	const right = toMillis(b);
	return left !== undefined && right !== undefined && left > right;
}

const field = (data: unknown, name: string) =>
	typeof data === 'object' && data !== null
		? (data as Record<string, unknown>)[name]
		: undefined;

export async function applyChanges(
	ctx: { db: Record<string, EntityStore> },
	changes: EntityChange[],
): Promise<ApplyChangesResult> {
	const result: ApplyChangesResult = {
		written: 0,
		deleted: 0,
		skipped: 0,
		ids: [],
	};
	const failed: ApplyChangesError['failed'] = [];

	for (const change of changes) {
		try {
			const store = ctx.db[change.type];
			if (!store)
				throw new Error(`no entity type "${change.type}" on this plugin`);
			if (change.deleted) {
				if (await store.deleteByEntityId(change.id)) result.deleted++;
				else result.skipped++;
				continue;
			}
			if (change.data === undefined) {
				throw new Error('change has neither data nor deleted');
			}
			if (change.newerBy) {
				const stored = await store.findByEntityId(change.id);
				if (
					stored &&
					isNewerTime(
						field(stored.data, change.newerBy),
						field(change.data, change.newerBy),
					)
				) {
					result.skipped++;
					continue;
				}
			}
			const row = await store.upsertByEntityId(change.id, change.data);
			result.ids.push(row.id);
			result.written++;
		} catch (err) {
			failed.push({
				type: change.type,
				id: change.id,
				reason: (err instanceof Error ? err.message : String(err)).slice(
					0,
					200,
				),
			});
		}
	}

	if (failed.length) throw new ApplyChangesError(failed);
	return result;
}

export type SaveChangesResult =
	| { corsairEntityId: string }
	| { success: false; statusCode: 500; error: string };

/**
 * applyChanges for webhook handlers. With no database configured (ctx.database
 * is undefined, so ctx.db holds throwing stubs) nothing is persisted and the
 * delivery still succeeds; a failure with a database configured returns 500.
 */
export async function saveChanges(
	ctx: { database?: unknown; db: Record<string, EntityStore> },
	changes: EntityChange[],
): Promise<SaveChangesResult> {
	if (!ctx.database) return { corsairEntityId: '' };
	try {
		const result = await applyChanges(ctx, changes);
		return { corsairEntityId: result.ids[0] ?? '' };
	} catch (error) {
		return {
			success: false,
			statusCode: 500,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}
