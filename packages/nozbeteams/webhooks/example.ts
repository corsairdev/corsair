import { logEventFromContext } from 'corsair/core';
import type { NozbeTeamsWebhooks } from '..';
import { createNozbeTeamsMatch, verifyNozbeTeamsWebhookSignature } from './types';

export const example: NozbeTeamsWebhooks['example'] = {
	match: createNozbeTeamsMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyNozbeTeamsWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'nozbeteams.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
