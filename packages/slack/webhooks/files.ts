import { logEventFromContext } from 'corsair/core';
import type { SlackWebhooks } from '../index';

import { toFileChanges } from './changes';
import { saveChanges } from './save';
import { createSlackEventMatch, verifySlackWebhookSignature } from './types';

export const created: SlackWebhooks['fileCreated'] = {
	match: createSlackEventMatch('file_created'),

	handler: async (ctx, request) => {
		const signingSecret = ctx.options?.signingSecret;
		const verification = verifySlackWebhookSignature(request, signingSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event =
			request.payload.type === 'event_callback' ? request.payload.event : null;

		if (!event || event.type !== 'file_created') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('📄 Slack File Created Event:', {
			fileId: event.file_id,
			userId: event.user_id,
		});

		const saved = await saveChanges(ctx, toFileChanges(request.payload));
		if ('error' in saved) return saved;

		await logEventFromContext(
			ctx,
			'slack.webhook.fileCreated',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const publicFile: SlackWebhooks['filePublic'] = {
	match: createSlackEventMatch('file_public'),

	handler: async (ctx, request) => {
		const signingSecret = ctx.options?.signingSecret;
		const verification = verifySlackWebhookSignature(request, signingSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event =
			request.payload.type === 'event_callback' ? request.payload.event : null;

		if (!event || event.type !== 'file_public') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('🌐 Slack File Public Event:', {
			fileId: event.file_id,
			userId: event.user_id,
		});

		const saved = await saveChanges(ctx, toFileChanges(request.payload));
		if ('error' in saved) return saved;

		await logEventFromContext(
			ctx,
			'slack.webhook.filePublic',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};

export const shared: SlackWebhooks['fileShared'] = {
	match: createSlackEventMatch('file_shared'),

	handler: async (ctx, request) => {
		const signingSecret = ctx.options?.signingSecret;
		const verification = verifySlackWebhookSignature(request, signingSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event =
			request.payload.type === 'event_callback' ? request.payload.event : null;

		if (!event || event.type !== 'file_shared') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('📎 Slack File Shared Event:', {
			fileId: event.file_id,
			userId: event.user_id,
			channelId: event.channel_id,
		});

		const saved = await saveChanges(ctx, toFileChanges(request.payload));
		if ('error' in saved) return saved;

		await logEventFromContext(
			ctx,
			'slack.webhook.fileShared',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId: saved.corsairEntityId,
			data: event,
		};
	},
};
