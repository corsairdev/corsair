import { logEventFromContext } from 'corsair/core';
import type { IpdataCoWebhooks } from '..';
import { createIpdataCoMatch, verifyIpdataCoWebhookSignature } from './types';

export const example: IpdataCoWebhooks['example'] = {
	match: createIpdataCoMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyIpdataCoWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'ipdataco.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
