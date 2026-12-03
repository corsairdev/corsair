import type { CorsairWebhook } from 'corsair/core';
import type { CalContext } from '../index';
import { persistCalBookingEvent } from '../persist';
import type { CalWebhookTrigger } from './triggers';
import type { CalWebhookEvent } from './types';
import {
	calWebhookSchema,
	createCalMatch,
	parseCalWebhookBody,
	verifyCalWebhookSignature,
} from './types';

export function webhook<T extends CalWebhookTrigger>(
	trigger: T,
): CorsairWebhook<CalContext, CalWebhookEvent<T>, CalWebhookEvent<T>> {
	return {
		match: createCalMatch(trigger),
		handler: async (ctx, request) => {
			const verification = verifyCalWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return { success: false, statusCode: 401, error: verification.error };
			}
			const signedPayload = parseCalWebhookBody(request.rawBody);
			const event = calWebhookSchema(trigger).safeParse(signedPayload);
			if (!event.success || !signedPayload) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Cal webhook payload',
				};
			}
			const corsairEntityId = await persistCalBookingEvent(
				ctx,
				trigger,
				signedPayload,
			);
			return { success: true, corsairEntityId, data: event.data };
		},
	};
}

export function schema<T extends CalWebhookTrigger>(
	trigger: T,
	description: string,
) {
	return {
		description,
		get payload() {
			return calWebhookSchema(trigger);
		},
		get response() {
			return calWebhookSchema(trigger);
		},
	};
}
