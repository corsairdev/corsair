import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs } from './types';

export const create: DiscordEndpoints['invitesCreate'] = async (ctx, input) => {
	const { channel_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['invitesCreate']
	>(discordPath`channels/${channel_id}/invites`, ctx.key, {
		method: 'POST',
		// Discord wants a JSON object even when every field is left out.
		body,
	});
	await logEventFromContext(
		ctx,
		'discord.invites.create',
		{ channel_id },
		'completed',
	);
	return result;
};

export const list: DiscordEndpoints['invitesList'] = async (ctx, input) => {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['invitesList']
	>(discordPath`guilds/${input.guild_id}/invites`, ctx.key);
	await logEventFromContext(
		ctx,
		'discord.invites.list',
		{ guild_id: input.guild_id },
		'completed',
	);
	return result;
};
