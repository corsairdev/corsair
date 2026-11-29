import { logEventFromContext } from 'corsair/core';
import type { ProductlaneWebhooks } from '..';
import { createProductlaneMatch, verifyProductlaneWebhookSignature } from './types';

export const example: ProductlaneWebhooks['example'] = {
	match: createProductlaneMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyProductlaneWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'productlane.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
