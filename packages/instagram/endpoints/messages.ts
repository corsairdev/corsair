import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedInstagramRequest } from '../client';
import type { InstagramEndpoints } from '../index';
import { messagingAccess, objectPath, pageToken } from './messaging-access';
import type { InstagramEndpointOutputs } from './types';

export const get: InstagramEndpoints['GetMessage'] = async (ctx, input) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetMessage']
	>(
		objectPath(input.message_id),
		ctx,
		{
			method: 'GET',
			query: {
				fields: input.q,
			},
		},
		pageToken(ctx, input.page_id),
	);

	if (result.id) {
		try {
			await ctx.db.messages.upsertByEntityId(result.id, {
				messageId: result.id,
				senderId: result.from?.id,
				senderName: result.from?.username,
				message: result.message,
			});
		} catch (err) {
			console.warn('failed to save messages into database', err);
		}
	}

	await logEventFromContext(
		ctx,
		'instagram.messages.get',
		{ ...input },
		'completed',
	);

	return result;
};

export const send: InstagramEndpoints['SendMessage'] = async (ctx, input) => {
	const body: Record<string, unknown> = {
		recipient: {
			id: input.recipient,
		},
		message: input.message,
	};

	if (input.messaging_type) {
		body.messaging_type = input.messaging_type;
	}

	if (input.tag) {
		body.tag = input.tag;
	}

	const access = messagingAccess(ctx, input);
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['SendMessage']
	>(
		`/${access.node}/messages`,
		ctx,
		{
			method: 'POST',
			body,
		},
		access.getToken,
	);

	await logEventFromContext(
		ctx,
		'instagram.messages.send',
		{ ...input },
		'completed',
	);

	return result;
};

export const markSeen: InstagramEndpoints['MarkSeen'] = async (ctx, input) => {
	const access = messagingAccess(ctx, input);
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['MarkSeen']
	>(
		`/${access.node}/messages`,
		ctx,
		{
			method: 'POST',
			body: {
				recipient: {
					id: input.recipient_id,
				},
				sender_action: 'mark_seen',
			},
		},
		access.getToken,
	);

	await logEventFromContext(
		ctx,
		'instagram.messages.markSeen',
		{ ...input },
		'completed',
	);

	return result;
};

export const sendImage: InstagramEndpoints['SendImage'] = async (
	ctx,
	input,
) => {
	const access = messagingAccess(ctx, input);
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['SendImage']
	>(
		`/${access.node}/messages`,
		ctx,
		{
			method: 'POST',
			body: {
				recipient: {
					id: input.recipient_id,
				},
				message: {
					attachment: {
						type: 'image',
						payload: {
							url: input.image_url,
						},
					},
				},
			},
		},
		access.getToken,
	);

	await logEventFromContext(
		ctx,
		'instagram.messages.sendImage',
		{ ...input },
		'completed',
	);

	return result;
};
