import type { EntityChange } from 'corsair/core';
import { applyChanges } from 'corsair/core';

export async function saveChanges(
	ctx: Parameters<typeof applyChanges>[0],
	changes: EntityChange[],
): Promise<
	| { corsairEntityId: string }
	| { success: false; statusCode: 500; error: string }
> {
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
