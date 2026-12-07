import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoCreatorContext } from '../index';

const signatureHeader = 'x-corsair-zoho-creator-signature';

export const recordChangedSchema = z.object({
	event: z.literal('record.changed'),
	action: z.enum(['created', 'updated', 'deleted']),
	appLinkName: z.string().min(1),
	formLinkName: z.string().min(1),
	recordId: z.string().min(1),
});

type RecordChanged = z.infer<typeof recordChangedSchema>;

export function matchesCreatorWorkflow(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, signatureHeader));
}

export const recordChanged: CorsairWebhook<
	ZohoCreatorContext,
	RecordChanged,
	RecordChanged
> = {
	match: matchesCreatorWorkflow,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, signatureHeader);
		if (
			!ctx.key ||
			!request.rawBody ||
			!signature ||
			!/^[0-9a-f]{64}$/i.test(signature)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Webhook signature required',
			};
		}
		const expected = createHmac('sha256', ctx.key)
			.update(request.rawBody)
			.digest();
		if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid webhook signature',
			};
		}
		let payload: unknown;
		try {
			payload = JSON.parse(request.rawBody);
		} catch {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Zoho Creator webhook JSON',
			};
		}
		const parsed = recordChangedSchema.safeParse(payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Zoho Creator record event',
			};
		}
		await logEventFromContext(
			ctx,
			'zohocreator.webhook.record.changed',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};
