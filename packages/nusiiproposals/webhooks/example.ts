import { logEventFromContext } from 'corsair/core';
import type { NusiiProposalsWebhooks } from '..';
import { createNusiiProposalsMatch, verifyNusiiProposalsWebhookSignature } from './types';

export const example: NusiiProposalsWebhooks['example'] = {
	match: createNusiiProposalsMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyNusiiProposalsWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'nusiiproposals.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
