import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { Channel, DiscordEndpointOutputs } from './types';

type ChannelCtx = Parameters<DiscordEndpoints['channelsList']>[0];

export async function saveChannel(
	ctx: ChannelCtx,
	channel: Channel,
): Promise<void> {
	if (!ctx.db.channels) return;
	try {
		await ctx.db.channels.upsertByEntityId(channel.id, { ...channel });
	} catch (error) {
		console.warn('Failed to save channel to database:', error);
	}
}

export const list: DiscordEndpoints['channelsList'] = async (ctx, input) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['channelsList']
	>(discordPath`guilds/${input.guild_id}/channels`, ctx.key);
	for (const channel of result) {
		await saveChannel(ctx, channel);
	}
	await logEventFromContext(
		ctx,
		'discord.channels.list',
		{ guild_id: input.guild_id },
		'completed',
	);
	return result;
};

export const get: DiscordEndpoints['channelsGet'] = async (ctx, input) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['channelsGet']
	>(discordPath`channels/${input.channel_id}`, ctx.key);
	await saveChannel(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.channels.get',
		{ channel_id: input.channel_id },
		'completed',
	);
	return result;
};

export const create: DiscordEndpoints['channelsCreate'] = async (
	ctx,
	input,
) => {
	const { guild_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['channelsCreate']
	>(discordPath`guilds/${guild_id}/channels`, ctx.key, {
		method: 'POST',
		body,
	});
	await saveChannel(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.channels.create',
		{ guild_id, channel_id: result.id },
		'completed',
	);
	return result;
};

export const modify: DiscordEndpoints['channelsModify'] = async (
	ctx,
	input,
) => {
	const { channel_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['channelsModify']
	>(discordPath`channels/${channel_id}`, ctx.key, { method: 'PATCH', body });
	await saveChannel(ctx, result);
	await logEventFromContext(
		ctx,
		'discord.channels.modify',
		{ channel_id },
		'completed',
	);
	return result;
};

export const del: DiscordEndpoints['channelsDelete'] = async (ctx, input) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['channelsDelete']
	>(discordPath`channels/${input.channel_id}`, ctx.key, { method: 'DELETE' });
	if (ctx.db.channels) {
		try {
			await ctx.db.channels.deleteByEntityId(input.channel_id);
		} catch (error) {
			console.warn('Failed to delete channel from database:', error);
		}
	}
	await logEventFromContext(
		ctx,
		'discord.channels.delete',
		{ channel_id: input.channel_id },
		'completed',
	);
	return result;
};
