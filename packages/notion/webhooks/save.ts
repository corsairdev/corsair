import type { EntityChange } from 'corsair/core';
import { applyChanges } from 'corsair/core';

export async function saveChanges(
	ctx: Parameters<typeof applyChanges>[0],
	changes: EntityChange[],
): Promise<{ success: false; statusCode: 500; error: string } | null> {
	try {
		await applyChanges(ctx, changes);
		return null;
	} catch (error) {
		return {
			success: false,
			statusCode: 500,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}
