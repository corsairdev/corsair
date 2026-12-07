import type { CorsairEvent } from 'corsair/core';
import { applyEvents } from 'corsair/core';

export async function saveEvents(
	ctx: Parameters<typeof applyEvents>[0],
	events: CorsairEvent[],
): Promise<
	| { corsairEntityId: string }
	| { success: false; statusCode: 500; error: string }
> {
	try {
		const result = await applyEvents(ctx, events);
		return { corsairEntityId: result.ids[0] ?? '' };
	} catch (error) {
		return {
			success: false,
			statusCode: 500,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}
