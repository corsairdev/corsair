import { logEventFromContext } from 'corsair/core';
import type { L2sWebhooks } from '..';
import { createL2sMatch, verifyL2sWebhookSignature } from './types';

export const example: L2sWebhooks['example'] = {
	match: createL2sMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyL2sWebhookSignature(request, ctx.key);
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

		await logEventFromContext(
			ctx,
			'l2s.webhook.example',
			{ ...event },
			'completed',
		);

		return { success: true, data: event };
	},
};
