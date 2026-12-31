import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedInstagramRequest } from '../client';
import type { InstagramEndpoints } from '../index';
import { messagingAccess, objectPath, pageToken } from './messaging-access';
import type { InstagramEndpointOutputs } from './types';

export const list: InstagramEndpoints['GetInstagramConversations'] = async (
	ctx,
	input,
) => {
	const access = messagingAccess(ctx, input);
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetInstagramConversations']
	>(
		`${access.owner}/conversations`,
		ctx,
		{
			method: 'GET',
			query: {
				platform: 'instagram',
				fields: input.q,
				after: input.after,
				before: input.before,
			},
		},
		access.getToken,
	);

	if (result.data) {
		for (const con of result.data) {
			try {
				await ctx.db.conversations.upsertByEntityId(con.id, {
					conversationId: con.id,
					pageId: input.page_id,
				});
			} catch (err) {
				console.warn('failed to save conversations into database', err);
			}
		}
	}

	await logEventFromContext(
		ctx,
		'instagram.conversations.list',
		{ ...input },
		'completed',
	);

	return result;
};

export const get: InstagramEndpoints['GetConversationMessages'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetConversationMessages']
	>(
		`${objectPath(input.conversation_id)}/messages`,
		ctx,
		{
			method: 'GET',
			query: {
				fields: input.q,
				after: input.after,
				before: input.before,
			},
		},
		pageToken(ctx, input.page_id),
	);

	if (result.data) {
		for (const msg of result.data) {
			try {
				await ctx.db.messages.upsertByEntityId(msg.id, {
					messageId: msg.id,
					conversationId: input.conversation_id,
					senderId: msg.from?.id,
					senderName: msg.from?.username,
					message: msg.message,
				});
			} catch (err) {
				console.warn('failed to save conversations into database', err);
			}
		}
	}

	await logEventFromContext(
		ctx,
		'instagram.conversations.get',
		{ ...input },
		'completed',
	);

	return result;
};

export const getConversation: InstagramEndpoints['GetConversation'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedInstagramRequest<
		InstagramEndpointOutputs['GetConversation']
	>(
		objectPath(input.conversation_id),
		ctx,
		{
			method: 'GET',
			query: {
				fields: input.fields,
			},
		},
		pageToken(ctx, input.page_id),
	);

	await logEventFromContext(
		ctx,
		'instagram.conversations.getConversation',
		{ ...input },
		'completed',
	);

	return result;
};
