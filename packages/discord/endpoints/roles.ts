import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs } from './types';

export const list: DiscordEndpoints['rolesList'] = async (ctx, input) => {
	const result = await makeDiscordRequest<DiscordEndpointOutputs['rolesList']>(
		discordPath`guilds/${input.guild_id}/roles`,
		ctx.key,
	);
	await logEventFromContext(
		ctx,
		'discord.roles.list',
		{ guild_id: input.guild_id },
		'completed',
	);
	return result;
};

export const create: DiscordEndpoints['rolesCreate'] = async (ctx, input) => {
	const { guild_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['rolesCreate']
	>(discordPath`guilds/${guild_id}/roles`, ctx.key, { method: 'POST', body });
	await logEventFromContext(
		ctx,
		'discord.roles.create',
		{ guild_id, role_id: result.id },
		'completed',
	);
	return result;
};

export const modify: DiscordEndpoints['rolesModify'] = async (ctx, input) => {
	const { guild_id, role_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['rolesModify']
	>(discordPath`guilds/${guild_id}/roles/${role_id}`, ctx.key, {
		method: 'PATCH',
		body,
	});
	await logEventFromContext(
		ctx,
		'discord.roles.modify',
		{ guild_id, role_id },
		'completed',
	);
	return result;
};
