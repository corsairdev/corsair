import { logEventFromContext } from 'corsair/core';
import type { IpinfoIoWebhooks } from '..';
import { createIpinfoIoMatch, verifyIpinfoIoWebhookSignature } from './types';

export const example: IpinfoIoWebhooks['example'] = {
	match: createIpinfoIoMatch('example'),

	handler: async (ctx, request) => {
		const verification = verifyIpinfoIoWebhookSignature(request, ctx.key);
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

		await logEventFromContext(ctx, 'ipinfoio.webhook.example', { ...event }, 'completed');

		return { success: true, data: event };
	},
};
