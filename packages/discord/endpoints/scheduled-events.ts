import { logEventFromContext } from 'corsair/core';
import { DiscordAPIError, discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs } from './types';

/** GUILD_ONLY, the only privacy level Discord has. */
const GUILD_ONLY = 2;

/** https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-status */
const COMPLETED = 3;
const CANCELED = 4;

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
	// Ending or cancelling can't be undone, so it is its own (destructive)
	// operation; modify only changes details or starts an event.
	const status: unknown = (body as { status?: unknown }).status;
	if (status !== undefined && status !== 2) {
		throw new DiscordAPIError(
			status === COMPLETED || status === CANCELED
				? 'Ending or cancelling an event cannot be undone, so modify does not do it: use scheduledEvents.end (active event) or scheduledEvents.cancel (scheduled event).'
				: 'modify only takes status 2 (start the event); use scheduledEvents.end or scheduledEvents.cancel to finish one.',
			'status_needs_own_operation',
		);
	}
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

async function finishEvent(
	ctx: Parameters<DiscordEndpoints['scheduledEventsEnd']>[0],
	input: { guild_id: string; event_id: string },
	status: typeof COMPLETED | typeof CANCELED,
	event: string,
) {
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['scheduledEventsEnd']
	>(
		discordPath`guilds/${input.guild_id}/scheduled-events/${input.event_id}`,
		ctx.key,
		{ method: 'PATCH', body: { status } },
	);
	await logEventFromContext(ctx, event, { ...input }, 'completed');
	return result;
}

export const end: DiscordEndpoints['scheduledEventsEnd'] = (ctx, input) =>
	finishEvent(ctx, input, COMPLETED, 'discord.scheduledEvents.end');

export const cancel: DiscordEndpoints['scheduledEventsCancel'] = (ctx, input) =>
	finishEvent(ctx, input, CANCELED, 'discord.scheduledEvents.cancel');
