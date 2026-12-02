import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { screenshotRequest, toPublicResult } from '../client';
import type { ScreenshotfyiContext } from '../context';
import { ScreenshotEntity } from '../schema/database';
import type { ScreenshotResult } from './types';
import { ScreenshotResultSchema, TakeScreenshotInputSchema } from './types';

export const screenshotsTake: CorsairEndpoint<
	ScreenshotfyiContext,
	z.infer<typeof TakeScreenshotInputSchema>,
	ScreenshotResult
> = async (ctx, input) => {
	const parsed = TakeScreenshotInputSchema.parse(input);
	const query: Record<string, string> = {
		accessKey: ctx.key ?? '',
		url: parsed.url,
	};
	for (const [name, value] of Object.entries(parsed)) {
		if (value !== undefined) query[name] = String(value);
	}
	const result = ScreenshotResultSchema.parse(
		toPublicResult(await screenshotRequest(query), ctx.key),
	);
	const table = ctx.database ? ctx.db.screenshots : undefined;
	if (table) {
		for (const row of result.screenshots) {
			const parsedRow = ScreenshotEntity.safeParse({ id: row.id });
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Screenshot.fyi screenshot');
			}
		}
	}
	await logEventFromContext(
		ctx,
		'screenshotfyi.screenshots.take',
		{ count: result.screenshots.length },
		'completed',
	);
	return result;
};
