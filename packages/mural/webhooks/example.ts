import { logEventFromContext } from 'corsair/core';
import type { MuralWebhooks } from '..';
import { createMuralMatch, verifyMuralWebhookSignature } from './types';

export const example: MuralWebhooks['example'] = {
	match: createMuralMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyMuralWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'mural.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
