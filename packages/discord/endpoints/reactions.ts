import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs } from './types';

export const add: DiscordEndpoints['reactionsAdd'] = async (ctx, input) => {
	const { channel_id, message_id, emoji } = input;

	await makeDiscordRequest<void>(
		discordPath`channels/${channel_id}/messages/${message_id}/reactions/${emoji}/@me`,
		ctx.key,
		{ method: 'PUT' },
	);

	await logEventFromContext(
		ctx,
		'discord.reactions.add',
		{ channel_id, message_id, emoji },
		'completed',
	);
	return { success: true as const };
};

export const remove: DiscordEndpoints['reactionsRemove'] = async (
	ctx,
	input,
) => {
	const { channel_id, message_id, emoji } = input;

	await makeDiscordRequest<void>(
		discordPath`channels/${channel_id}/messages/${message_id}/reactions/${emoji}/@me`,
		ctx.key,
		{ method: 'DELETE' },
	);

	await logEventFromContext(
		ctx,
		'discord.reactions.remove',
		{ channel_id, message_id, emoji },
		'completed',
	);
	return { success: true as const };
};

export const list: DiscordEndpoints['reactionsList'] = async (ctx, input) => {
	const { channel_id, message_id, emoji, ...query } = input;

	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['reactionsList']
	>(
		discordPath`channels/${channel_id}/messages/${message_id}/reactions/${emoji}`,
		ctx.key,
		{ query },
	);

	await logEventFromContext(
		ctx,
		'discord.reactions.list',
		{ channel_id, message_id, emoji },
		'completed',
	);
	return result;
};
