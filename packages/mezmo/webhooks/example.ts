import { logEventFromContext } from 'corsair/core';
import type { MezmoWebhooks } from '..';
import { createMezmoMatch, verifyMezmoWebhookSignature } from './types';

export const example: MezmoWebhooks['example'] = {
	match: createMezmoMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyMezmoWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'mezmo.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
