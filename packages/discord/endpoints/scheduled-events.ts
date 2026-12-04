import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs } from './types';

/** GUILD_ONLY, the only privacy level Discord has. */
const GUILD_ONLY = 2;

export const list: DiscordEndpoints['scheduledEventsList'] = async (
	ctx,
	input,
) => {
	const { guild_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['scheduledEventsList']
	>(discordPath`guilds/${guild_id}/scheduled-events`, ctx.key, { query });
	await logEventFromContext(
		ctx,
		'discord.scheduledEvents.list',
		{ guild_id },
		'completed',
	);
	return result;
};

export const get: DiscordEndpoints['scheduledEventsGet'] = async (
	ctx,
	input,
) => {
	const { guild_id, event_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['scheduledEventsGet']
	>(discordPath`guilds/${guild_id}/scheduled-events/${event_id}`, ctx.key, {
		query,
	});
	await logEventFromContext(
		ctx,
		'discord.scheduledEvents.get',
		{ guild_id, event_id },
		'completed',
	);
	return result;
};

export const create: DiscordEndpoints['scheduledEventsCreate'] = async (
	ctx,
	input,
) => {
	const { guild_id, privacy_level = GUILD_ONLY, ...rest } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['scheduledEventsCreate']
	>(discordPath`guilds/${guild_id}/scheduled-events`, ctx.key, {
		method: 'POST',
		body: { ...rest, privacy_level },
	});
	await logEventFromContext(
		ctx,
		'discord.scheduledEvents.create',
		{ guild_id, event_id: result.id },
		'completed',
	);
	return result;
};

export const modify: DiscordEndpoints['scheduledEventsModify'] = async (
	ctx,
	input,
) => {
	const { guild_id, event_id, ...body } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['scheduledEventsModify']
	>(discordPath`guilds/${guild_id}/scheduled-events/${event_id}`, ctx.key, {
		method: 'PATCH',
		body,
	});
	await logEventFromContext(
		ctx,
		'discord.scheduledEvents.modify',
		{ guild_id, event_id },
		'completed',
	);
	return result;
};

export const del: DiscordEndpoints['scheduledEventsDelete'] = async (
	ctx,
	input,
) => {
	await makeDiscordRequest<void>(
		discordPath`guilds/${input.guild_id}/scheduled-events/${input.event_id}`,
		ctx.key,
		{ method: 'DELETE' },
	);
	await logEventFromContext(
		ctx,
		'discord.scheduledEvents.delete',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};
