import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs } from './types';

export const listEmojis: DiscordEndpoints['emojisList'] = async (
	ctx,
	input,
) => {
	const result = await makeDiscordRequest<DiscordEndpointOutputs['emojisList']>(
		discordPath`guilds/${input.guild_id}/emojis`,
		ctx.key,
	);
	await logEventFromContext(
		ctx,
		'discord.emojis.list',
		{ guild_id: input.guild_id },
		'completed',
	);
	return result;
};

export const listStickers: DiscordEndpoints['stickersList'] = async (
	ctx,
	input,
) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['stickersList']
	>(discordPath`guilds/${input.guild_id}/stickers`, ctx.key);
	await logEventFromContext(
		ctx,
		'discord.stickers.list',
		{ guild_id: input.guild_id },
		'completed',
	);
	return result;
};

export const listAuditLog: DiscordEndpoints['auditLogList'] = async (
	ctx,
	input,
) => {
	const { guild_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['auditLogList']
	>(discordPath`guilds/${guild_id}/audit-logs`, ctx.key, { query });
	await logEventFromContext(
		ctx,
		'discord.auditLog.list',
		{ guild_id },
		'completed',
	);
	return result;
};
