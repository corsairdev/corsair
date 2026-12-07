import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoMeetingContext } from '../index';

const signatureHeader = 'x-webinar-signature';

// Workflow authors choose the event fields included in the body.
export const workflowPayloadSchema = z.looseObject({
	webinarId: z.union([z.string(), z.number()]).nullish(),
	event: z.string().nullish(),
	email: z.string().nullish(),
});
type WorkflowPayload = z.infer<typeof workflowPayloadSchema>;

export function matchesWebinarWorkflow(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, signatureHeader));
}

export const workflowEvent: CorsairWebhook<
	ZohoMeetingContext,
	WorkflowPayload,
	WorkflowPayload
> = {
	match: matchesWebinarWorkflow,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, signatureHeader)?.trim();
		const raw = request.rawBody;
		if (!ctx.key || !raw || !signature || !/^[0-9a-f]{64}$/i.test(signature)) {
			return {
				success: false,
				statusCode: 401,
				error: 'Webhook signature required',
			};
		}
		const expected = createHmac('sha256', ctx.key).update(raw).digest();
		if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid webhook signature',
			};
		}

		const mediaType = getHeader(request.headers, 'content-type')
			?.split(';')[0]
			?.trim()
			.toLowerCase();
		let payload: unknown;
		if (mediaType === 'application/x-www-form-urlencoded') {
			payload = Object.fromEntries(new URLSearchParams(raw));
		} else if (mediaType === 'application/json') {
			try {
				payload = JSON.parse(raw);
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webinar webhook JSON',
				};
			}
		} else {
			return {
				success: false,
				statusCode: 415,
				error: 'Expected JSON or URL-encoded form data',
			};
		}

		const parsed = workflowPayloadSchema.safeParse(payload);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid webinar workflow payload',
			};
		}
		await logEventFromContext(
			ctx,
			'zohomeeting.webhook.webinars.event',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};
