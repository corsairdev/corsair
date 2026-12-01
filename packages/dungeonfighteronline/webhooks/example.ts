import { logEventFromContext } from 'corsair/core';
import type { DungeonFighterOnlineWebhooks } from '..';
import { createDungeonFighterOnlineMatch, verifyDungeonFighterOnlineWebhookSignature } from './types';

export const example: DungeonFighterOnlineWebhooks['example'] = {
	match: createDungeonFighterOnlineMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyDungeonFighterOnlineWebhookSignature(request, ctx.key);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event = request.payload;
		if (event.type !== 'example') {
			return { success: true, data: undefined };
		}

		await logEventFromContext(ctx, 'dungeonfighteronline.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
