import type { CorsairWebhook } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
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

/** `BOOKING_NO_SHOW_UPDATED` is `bookingNoShowUpdated`, as in the registry. */
function eventName(trigger: CalWebhookTrigger): string {
	return trigger
		.toLowerCase()
		.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase());
}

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
			if (signedPayload?.triggerEvent !== trigger) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Cal webhook payload',
				};
			}
			// The cache is optional: an error there must not fail the delivery.
			let corsairEntityId: string | undefined;
			try {
				corsairEntityId = await persistCalBookingEvent(
					ctx,
					trigger,
					signedPayload,
				);
			} catch {
				console.warn(`Cal could not update the bookings cache for ${trigger}`);
			}
			// The event holds attendee details: log only what happened.
			if (ctx.database) {
				await logEventFromContext(
					ctx,
					`cal.webhook.${eventName(trigger)}`,
					{ triggerEvent: trigger },
					'completed',
				);
			}
			// Cal adds fields and payload shapes per trigger and version. A signed
			// delivery is genuine, so it is passed on as sent rather than refused.
			const event = calWebhookSchema(trigger).safeParse(signedPayload);
			return {
				success: true,
				corsairEntityId,
				data: event.success
					? event.data
					: (signedPayload as CalWebhookEvent<T>),
			};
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
