import { logEventFromContext } from 'corsair/core';
import type { SlackWebhooks } from '../index';
import { toChannelChanges } from './changes';
import { saveChanges } from './save';
import { createSlackEventMatch, verifySlackWebhookSignature } from './types';

export const created: SlackWebhooks['channelCreated'] = {
	match: createSlackEventMatch('channel_created'),

	handler: async (ctx, request) => {
		const signingSecret = ctx.options?.signingSecret;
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

		if (!event || event.type !== 'channel_created') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('📢 Slack Channel Created Event:', {
			id: event.channel.id,
			name: event.channel.name,
			creator: event.channel.creator,
		});

		const saved = await saveChanges(ctx, toChannelChanges(request.payload));
		if ('error' in saved) return saved;

		await logEventFromContext(
			ctx,
			'slack.webhook.channelCreated',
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
