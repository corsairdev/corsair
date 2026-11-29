import { logEventFromContext } from 'corsair/core';
import type { OutlineWebhooks } from '..';
import { createOutlineMatch, verifyOutlineWebhookSignature } from './types';

export const example: OutlineWebhooks['example'] = {
	match: createOutlineMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyOutlineWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'outline.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
