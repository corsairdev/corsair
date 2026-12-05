import { logEventFromContext } from 'corsair/core';
import { DiscordAPIError, discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import {
	DEFAULT_REPLY_ALLOWED_MENTIONS,
	prepareMessageBody,
} from './message-body';
import type { DiscordEndpointOutputs, Message } from './types';

type MessageCtx = Parameters<DiscordEndpoints['messagesSend']>[0];

async function saveMessage(ctx: MessageCtx, message: Message): Promise<void> {
	if (!ctx.db.messages) return;
	try {
		await ctx.db.messages.upsertByEntityId(message.id, {
			...message,
			channel_id: message.channel_id,
			authorId: message.author.id,
			createdAt: new Date(message.timestamp),
		});
	} catch (error) {
		console.warn('Failed to save message to database:', error);
	}
}

export const send: DiscordEndpoints['messagesSend'] = async (ctx, input) => {
	const { channel_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesSend']
	>(discordPath`channels/${channel_id}/messages`, ctx.key, {
		method: 'POST',
		body: prepareMessageBody(body),
	});
	await saveMessage(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.messages.send',
		{ channel_id, message_id: result.id },
		'completed',
	);
	return result;
};

export const reply: DiscordEndpoints['messagesReply'] = async (ctx, input) => {
	const { channel_id, message_id, fail_if_not_exists = true, ...rest } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesReply']
	>(discordPath`channels/${channel_id}/messages`, ctx.key, {
		method: 'POST',
		body: {
			...prepareMessageBody(rest, DEFAULT_REPLY_ALLOWED_MENTIONS),
			message_reference: {
				type: 0,
				message_id,
				channel_id,
				fail_if_not_exists,
			},
		},
	});
	await saveMessage(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.messages.reply',
		{ channel_id, message_id },
		'completed',
	);
	return result;
};

export const get: DiscordEndpoints['messagesGet'] = async (ctx, input) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesGet']
	>(
		discordPath`channels/${input.channel_id}/messages/${input.message_id}`,
		ctx.key,
	);
	await logEventFromContext(
		ctx,
		'discord.messages.get',
		{ ...input },
		'completed',
	);
	return result;
};

export const list: DiscordEndpoints['messagesList'] = async (ctx, input) => {
	const { channel_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesList']
	>(discordPath`channels/${channel_id}/messages`, ctx.key, { query });
	await logEventFromContext(
		ctx,
		'discord.messages.list',
		{ channel_id },
		'completed',
	);
	return result;
};

export const edit: DiscordEndpoints['messagesEdit'] = async (ctx, input) => {
	const { channel_id, message_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesEdit']
	>(discordPath`channels/${channel_id}/messages/${message_id}`, ctx.key, {
		method: 'PATCH',
		// Discord re-parses mentions on every edit with its own defaults unless
		// the edit carries allowed_mentions, so the safe default goes here too.
		body: prepareMessageBody(body),
	});
	await saveMessage(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.messages.edit',
		{ channel_id, message_id },
		'completed',
	);
	return result;
};

export const del: DiscordEndpoints['messagesDelete'] = async (ctx, input) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/messages/${input.message_id}`,
		ctx.key,
		{ method: 'DELETE' },
	);
	if (ctx.db.messages) {
		try {
			await ctx.db.messages.deleteByEntityId(input.message_id);
		} catch (error) {
			console.warn('Failed to delete message from database:', error);
		}
	}
	await logEventFromContext(
		ctx,
		'discord.messages.delete',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const bulkDelete: DiscordEndpoints['messagesBulkDelete'] = async (
	ctx,
	input,
) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/messages/bulk-delete`,
		ctx.key,
		{ method: 'POST', body: { messages: input.messages } },
	);
	if (ctx.db.messages) {
		// Discord already deleted them all; one stale local row must not keep
		// the rest, or fail the call.
		for (const id of input.messages) {
			try {
				await ctx.db.messages.deleteByEntityId(id);
			} catch (error) {
				console.warn('Failed to delete message from database:', error);
			}
		}
	}
	await logEventFromContext(
		ctx,
		'discord.messages.bulkDelete',
		{ channel_id: input.channel_id, count: input.messages.length },
		'completed',
	);
	return { success: true as const };
};

export const crosspost: DiscordEndpoints['messagesCrosspost'] = async (
	ctx,
	input,
) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesCrosspost']
	>(
		discordPath`channels/${input.channel_id}/messages/${input.message_id}/crosspost`,
		ctx.key,
		{ method: 'POST' },
	);
	await logEventFromContext(
		ctx,
		'discord.messages.crosspost',
		{ ...input },
		'completed',
	);
	return result;
};

/** Discord's "index not ready yet" answer to a search (HTTP 202). */
const SEARCH_INDEXING_CODE = 110000;
const SEARCH_INDEX_RETRIES = 2;
const SEARCH_INDEX_MAX_WAIT_MS = 10_000;

function indexingRetryMs(body: unknown): number | undefined {
	if (typeof body !== 'object' || body === null) return undefined;
	const answer = body as { code?: unknown; retry_after?: unknown };
	if (answer.code !== SEARCH_INDEXING_CODE) return undefined;
	const seconds =
		typeof answer.retry_after === 'number' ? answer.retry_after : 0;
	// retry_after 0 means "shortly"; Discord leaves the exact wait to the client.
	return Math.max(1000, Math.ceil(seconds * 1000));
}

export const search: DiscordEndpoints['messagesSearch'] = async (
	ctx,
	input,
) => {
	const { guild_id, ...query } = input;
	for (let attempt = 0; ; attempt++) {
		const result = await makeDiscordRequest<
			DiscordEndpointOutputs['messagesSearch']
		>(discordPath`guilds/${guild_id}/messages/search`, ctx.key, { query });
		const wait = indexingRetryMs(result);
		if (wait === undefined) {
			await logEventFromContext(
				ctx,
				'discord.messages.search',
				{ guild_id },
				'completed',
			);
			return result;
		}
		if (attempt >= SEARCH_INDEX_RETRIES || wait > SEARCH_INDEX_MAX_WAIT_MS) {
			throw new DiscordAPIError(
				`Discord is still indexing this server's messages for search; try again in about ${Math.ceil(wait / 1000)} seconds.`,
				'search_index_not_ready',
			);
		}
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
};

export const listPins: DiscordEndpoints['messagesListPins'] = async (
	ctx,
	input,
) => {
	const { channel_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['messagesListPins']
	>(discordPath`channels/${channel_id}/messages/pins`, ctx.key, { query });
	await logEventFromContext(
		ctx,
		'discord.messages.listPins',
		{ channel_id },
		'completed',
	);
	return result;
};

export const pin: DiscordEndpoints['messagesPin'] = async (ctx, input) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/messages/pins/${input.message_id}`,
		ctx.key,
		{ method: 'PUT' },
	);
	await logEventFromContext(
		ctx,
		'discord.messages.pin',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const unpin: DiscordEndpoints['messagesUnpin'] = async (ctx, input) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/messages/pins/${input.message_id}`,
		ctx.key,
		{ method: 'DELETE' },
	);
	await logEventFromContext(
		ctx,
		'discord.messages.unpin',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};
