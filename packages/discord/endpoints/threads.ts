import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import { saveChannel } from './channels';
import { prepareMessageBody } from './message-body';
import type { DiscordEndpointOutputs } from './types';

export const create: DiscordEndpoints['threadsCreate'] = async (ctx, input) => {
	const { channel_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['threadsCreate']
	>(discordPath`channels/${channel_id}/threads`, ctx.key, {
		method: 'POST',
		body,
	});
	await saveChannel(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.threads.create',
		{ channel_id, thread_id: result.id },
		'completed',
	);
	return result;
};

export const createFromMessage: DiscordEndpoints['threadsCreateFromMessage'] =
	async (ctx, input) => {
		const { channel_id, message_id, ...body } = input;
		const result = await makeDiscordRequest<
			DiscordEndpointOutputs['threadsCreateFromMessage']
		>(
			discordPath`channels/${channel_id}/messages/${message_id}/threads`,
			ctx.key,
			{ method: 'POST', body },
		);
		await saveChannel(ctx, result);
		await logEventFromContext(
			ctx,
			'discord.threads.createFromMessage',
			{ channel_id, message_id, thread_id: result.id },
			'completed',
		);
		return result;
	};

export const createForumPost: DiscordEndpoints['threadsCreateForumPost'] =
	async (ctx, input) => {
		const { channel_id, message, ...rest } = input;
		const result = await makeDiscordRequest<
			DiscordEndpointOutputs['threadsCreateForumPost']
		>(discordPath`channels/${channel_id}/threads`, ctx.key, {
			method: 'POST',
			body: { ...rest, message: prepareMessageBody(message) },
		});
		const { message: _starter, ...thread } = result;
		await saveChannel(ctx, thread);
		await logEventFromContext(
			ctx,
			'discord.threads.createForumPost',
			{ channel_id, thread_id: result.id },
			'completed',
		);
		return result;
	};

export const join: DiscordEndpoints['threadsJoin'] = async (ctx, input) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/thread-members/@me`,
		ctx.key,
		{ method: 'PUT' },
	);
	await logEventFromContext(
		ctx,
		'discord.threads.join',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const leave: DiscordEndpoints['threadsLeave'] = async (ctx, input) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/thread-members/@me`,
		ctx.key,
		{ method: 'DELETE' },
	);
	await logEventFromContext(
		ctx,
		'discord.threads.leave',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const addMember: DiscordEndpoints['threadsAddMember'] = async (
	ctx,
	input,
) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/thread-members/${input.user_id}`,
		ctx.key,
		{ method: 'PUT' },
	);
	await logEventFromContext(
		ctx,
		'discord.threads.addMember',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const removeMember: DiscordEndpoints['threadsRemoveMember'] = async (
	ctx,
	input,
) => {
	await makeDiscordRequest<void>(
		discordPath`channels/${input.channel_id}/thread-members/${input.user_id}`,
		ctx.key,
		{ method: 'DELETE' },
	);
	await logEventFromContext(
		ctx,
		'discord.threads.removeMember',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const listMembers: DiscordEndpoints['threadsListMembers'] = async (
	ctx,
	input,
) => {
	const { channel_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['threadsListMembers']
	>(discordPath`channels/${channel_id}/thread-members`, ctx.key, { query });
	await logEventFromContext(
		ctx,
		'discord.threads.listMembers',
		{ channel_id },
		'completed',
	);
	return result;
};

export const modify: DiscordEndpoints['threadsModify'] = async (ctx, input) => {
	const { channel_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['threadsModify']
	>(discordPath`channels/${channel_id}`, ctx.key, { method: 'PATCH', body });
	await saveChannel(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.threads.modify',
		{ channel_id },
		'completed',
	);
	return result;
};

export const listActive: DiscordEndpoints['threadsListActive'] = async (
	ctx,
	input,
) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['threadsListActive']
	>(discordPath`guilds/${input.guild_id}/threads/active`, ctx.key);
	await logEventFromContext(
		ctx,
		'discord.threads.listActive',
		{ guild_id: input.guild_id },
		'completed',
	);
	return result;
};

export const listPublicArchived: DiscordEndpoints['threadsListPublicArchived'] =
	async (ctx, input) => {
		const { channel_id, ...query } = input;
		const result = await makeDiscordRequest<
			DiscordEndpointOutputs['threadsListPublicArchived']
		>(discordPath`channels/${channel_id}/threads/archived/public`, ctx.key, {
			query,
		});
		await logEventFromContext(
			ctx,
			'discord.threads.listPublicArchived',
			{ channel_id },
			'completed',
		);
		return result;
	};

export const listPrivateArchived: DiscordEndpoints['threadsListPrivateArchived'] =
	async (ctx, input) => {
		const { channel_id, ...query } = input;
		const result = await makeDiscordRequest<
			DiscordEndpointOutputs['threadsListPrivateArchived']
		>(discordPath`channels/${channel_id}/threads/archived/private`, ctx.key, {
			query,
		});
		await logEventFromContext(
			ctx,
			'discord.threads.listPrivateArchived',
			{ channel_id },
			'completed',
		);
		return result;
	};
