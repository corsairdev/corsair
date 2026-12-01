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
	const query = new URLSearchParams({
		accessKey: ctx.key ?? '',
		url: parsed.url,
	});
	if (parsed.width !== undefined) query.set('width', String(parsed.width));
	if (parsed.height !== undefined) query.set('height', String(parsed.height));
	if (parsed.format !== undefined) query.set('format', parsed.format);
	if (parsed.fullPage !== undefined)
		query.set('fullPage', String(parsed.fullPage));
	if (parsed.darkMode !== undefined)
		query.set('darkMode', String(parsed.darkMode));
	if (parsed.disableCookieBanners !== undefined) {
		query.set('disableCookieBanners', String(parsed.disableCookieBanners));
	}
	const result = ScreenshotResultSchema.parse(
		toPublicResult(
			await screenshotRequest(ctx.key, `/api/take?${query}`),
			ctx.key,
		),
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
