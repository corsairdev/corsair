import { logEventFromContext } from 'corsair/core';
import type { MXTechnologiesWebhooks } from '..';
import { createMXTechnologiesMatch, verifyMXTechnologiesWebhookSignature } from './types';

export const example: MXTechnologiesWebhooks['example'] = {
	match: createMXTechnologiesMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyMXTechnologiesWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'mxtechnologies.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
