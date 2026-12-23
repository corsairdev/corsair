import type { CorsairWebhook, CorsairWebhookMatcher } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ScheduleonceContext } from '..';
import type { ScheduleonceWebhookEnvelope } from './types';
import {
	createScheduleonceFamilyMatch,
	createScheduleonceMatch,
	ScheduleonceWebhookEventSchemas as Schemas,
	SCHEDULEONCE_WEBHOOK_TYPES as TYPES,
	verifyScheduleonceWebhook,
} from './types';

/**
 * One handler per Corsair webhook path: verify the Oncehub-Signature
 * header, parse the envelope and return the event. Every handler shares
 * the endpoint's signing secret through ctx.key (see the keyBuilder's
 * 'webhook' source in index.ts).
 */
function handlerFor<S extends z.ZodType<ScheduleonceWebhookEnvelope>>(
	event: string,
	schema: S,
	match: CorsairWebhookMatcher,
): CorsairWebhook<
	ScheduleonceContext,
	ScheduleonceWebhookEnvelope,
	z.output<S>
> {
	return {
		match,
		handler: async (ctx, request) => {
			const verification = verifyScheduleonceWebhook(request, ctx.key);
			if (!verification.valid) {
				// Throwing makes processWebhook answer 5xx, so a forged, stale or
				// malformed delivery is never acknowledged with 2xx (which would
				// stop OnceHub retrying it). Same rule fal's handlers follow.
				throw new Error(
					verification.error ??
						'ScheduleOnce webhook signature verification failed',
				);
			}

			const parsed = schema.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid OnceHub ${event} payload`,
				};
			}

			const data = parsed.data;
			await logEventFromContext(
				ctx,
				`scheduleonce.webhook.${event}`,
				{ type: data.type, id: data.id },
				'completed',
			);

			return { success: true, data };
		},
	};
}

function webhookFor(event: string, schema: keyof typeof Schemas) {
	return handlerFor(
		event,
		Schemas[schema],
		createScheduleonceMatch(TYPES[schema]),
	);
}

export const BookingWebhooks = {
	booking: handlerFor(
		'booking',
		Schemas.booking,
		createScheduleonceFamilyMatch('booking'),
	),
	scheduled: webhookFor('booking.scheduled', 'bookingScheduled'),
	rescheduled: webhookFor('booking.rescheduled', 'bookingRescheduled'),
	canceledThenRescheduled: webhookFor(
		'booking.canceled_then_rescheduled',
		'bookingCanceledThenRescheduled',
	),
	canceledRescheduleRequested: webhookFor(
		'booking.canceled_reschedule_requested',
		'bookingCanceledRescheduleRequested',
	),
	canceled: webhookFor('booking.canceled', 'bookingCanceled'),
	completed: webhookFor('booking.completed', 'bookingCompleted'),
	noShow: webhookFor('booking.no_show', 'bookingNoShow'),
	reassigned: webhookFor('booking.reassigned', 'bookingReassigned'),
};

export const ConversationWebhooks = {
	conversation: handlerFor(
		'conversation',
		Schemas.conversation,
		createScheduleonceFamilyMatch('conversation'),
	),
	started: webhookFor('conversation.started', 'conversationStarted'),
	closed: webhookFor('conversation.closed', 'conversationClosed'),
	abandoned: webhookFor('conversation.abandoned', 'conversationAbandoned'),
};
