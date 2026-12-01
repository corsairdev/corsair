import { logEventFromContext } from 'corsair/core';
import type { DialMyCallsWebhooks } from '..';
import { createDialMyCallsMatch, verifyDialMyCallsWebhookSignature } from './types';

export const example: DialMyCallsWebhooks['example'] = {
	match: createDialMyCallsMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyDialMyCallsWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'dialmycalls.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
