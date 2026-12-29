import { logEventFromContext } from 'corsair/core';
import { discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import { prepareMessageBody } from './message-body';
import type { DiscordEndpointOutputs } from './types';

export const send: DiscordEndpoints['pollsSend'] = async (ctx, input) => {
	const { channel_id, ...body } = input;
	const result = await makeDiscordRequest<DiscordEndpointOutputs['pollsSend']>(
		discordPath`channels/${channel_id}/messages`,
		ctx.key,
		{ method: 'POST', body: prepareMessageBody(body) },
	);
	await logEventFromContext(
		ctx,
		'discord.polls.send',
		{ channel_id, message_id: result.id },
		'completed',
	);
	return result;
};

export const end: DiscordEndpoints['pollsEnd'] = async (ctx, input) => {
	const result = await makeDiscordRequest<DiscordEndpointOutputs['pollsEnd']>(
		discordPath`channels/${input.channel_id}/polls/${input.message_id}/expire`,
		ctx.key,
		{ method: 'POST' },
	);
	await logEventFromContext(
		ctx,
		'discord.polls.end',
		{ ...input },
		'completed',
	);
	return result;
};

export const listVoters: DiscordEndpoints['pollsListVoters'] = async (
	ctx,
	input,
) => {
	const { channel_id, message_id, answer_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['pollsListVoters']
	>(
		discordPath`channels/${channel_id}/polls/${message_id}/answers/${answer_id}`,
		ctx.key,
		{ query },
	);
	await logEventFromContext(
		ctx,
		'discord.polls.listVoters',
		{ channel_id, message_id, answer_id },
		'completed',
	);
	return result;
};
