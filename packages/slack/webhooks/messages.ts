import { logEventFromContext } from 'corsair/core';
import type { SlackWebhooks } from '../index';
import { toMessageChanges } from './changes';
import { saveChanges } from './save';
import { createSlackEventMatch, verifySlackWebhookSignature } from './types';

export const message: SlackWebhooks['message'] = {
	match: createSlackEventMatch('message'),

	handler: async (ctx, request) => {
		const signingSecret = ctx.key;
		const verification = verifySlackWebhookSignature(request, signingSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event =
			request.payload.type === 'event_callback' ? request.payload.event : null;

		if (!event || event?.type !== 'message') {
			return {
				success: true,
				data: undefined,
			};
		}

		const saved = await saveChanges(ctx, toMessageChanges(request.payload));
		if ('error' in saved) return saved;

		await logEventFromContext(
			ctx,
			'slack.webhook.message',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};
