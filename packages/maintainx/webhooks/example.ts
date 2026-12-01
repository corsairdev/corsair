import { logEventFromContext } from 'corsair/core';
import type { MaintainxWebhooks } from '..';
import { createMaintainxMatch, verifyMaintainxWebhookSignature } from './types';

export const example: MaintainxWebhooks['example'] = {
	match: createMaintainxMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyMaintainxWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'maintainx.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
