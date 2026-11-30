import { logEventFromContext } from 'corsair/core';
import type { ScheduleonceWebhooks } from '..';
import {
	createScheduleonceMatch,
	verifyScheduleonceWebhookSignature,
} from './types';

export const example: ScheduleonceWebhooks['example'] = {
	match: createScheduleonceMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyScheduleonceWebhookSignature(request, ctx.key);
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
			'scheduleonce.webhook.example',
			{ ...event },
			'completed',
		);

		return { success: true, data: event };
	},
};
