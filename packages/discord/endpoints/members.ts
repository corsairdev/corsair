import { logEventFromContext } from 'corsair/core';
import { DiscordAPIError, discordPath, makeDiscordRequest } from '../client';
import type { DiscordEndpoints } from '../index';
import type { DiscordEndpointOutputs, GuildMember } from './types';
import { MAX_TIMEOUT_MS } from './types';

type MemberCtx = Parameters<DiscordEndpoints['membersList']>[0];

async function saveMember(
	ctx: MemberCtx,
	guild_id: string,
	member: GuildMember,
	userId = member.user?.id,
): Promise<void> {
	if (!ctx.db.members || !userId) return;
	try {
		await ctx.db.members.upsertByEntityId(userId, {
			id: userId,
			guild_id,
			nick: member.nick,
			roles: member.roles,
			joined_at: member.joined_at ?? undefined,
			premium_since: member.premium_since,
			deaf: member.deaf,
			mute: member.mute,
			pending: member.pending,
		});
	} catch (error) {
		console.warn('Failed to save member to database:', error);
	}
}

export const list: DiscordEndpoints['membersList'] = async (ctx, input) => {
	const { guild_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['membersList']
	>(discordPath`guilds/${guild_id}/members`, ctx.key, { query });
	for (const member of result) {
		await saveMember(ctx, guild_id, member);
	}
	await logEventFromContext(
		ctx,
		'discord.members.list',
		{ guild_id },
		'completed',
	);
	return result;
};

export const get: DiscordEndpoints['membersGet'] = async (ctx, input) => {
	const { guild_id, user_id } = input;
	const result = await makeDiscordRequest<DiscordEndpointOutputs['membersGet']>(
		discordPath`guilds/${guild_id}/members/${user_id}`,
		ctx.key,
	);
	await saveMember(ctx, guild_id, result, user_id);
	await logEventFromContext(
		ctx,
		'discord.members.get',
		{ guild_id, user_id },
		'completed',
	);
	return result;
};

export const search: DiscordEndpoints['membersSearch'] = async (ctx, input) => {
	const { guild_id, ...query } = input;
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['membersSearch']
	>(discordPath`guilds/${guild_id}/members/search`, ctx.key, { query });
	for (const member of result) {
		await saveMember(ctx, guild_id, member);
	}
	await logEventFromContext(
		ctx,
		'discord.members.search',
		{ guild_id },
		'completed',
	);
	return result;
};

export const addRole: DiscordEndpoints['membersAddRole'] = async (
	ctx,
	input,
) => {
	await makeDiscordRequest<void>(
		discordPath`guilds/${input.guild_id}/members/${input.user_id}/roles/${input.role_id}`,
		ctx.key,
		{ method: 'PUT' },
	);
	await logEventFromContext(
		ctx,
		'discord.members.addRole',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const removeRole: DiscordEndpoints['membersRemoveRole'] = async (
	ctx,
	input,
) => {
	await makeDiscordRequest<void>(
		discordPath`guilds/${input.guild_id}/members/${input.user_id}/roles/${input.role_id}`,
		ctx.key,
		{ method: 'DELETE' },
	);
	await logEventFromContext(
		ctx,
		'discord.members.removeRole',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

function assertTimeoutEnd(until: string | null): void {
	if (until === null) return;
	const end = Date.parse(until);
	if (Number.isNaN(end)) {
		throw new DiscordAPIError(
			'communication_disabled_until must be an ISO8601 time, e.g. 2026-01-31T12:00:00Z, or null to lift the timeout',
			'invalid_timeout',
		);
	}
	if (end - Date.now() > MAX_TIMEOUT_MS) {
		throw new DiscordAPIError(
			'Discord timeouts last at most 28 days; pick an earlier end time',
			'invalid_timeout',
		);
	}
}

export const timeout: DiscordEndpoints['membersTimeout'] = async (
	ctx,
	input,
) => {
	const { guild_id, user_id, communication_disabled_until } = input;
	assertTimeoutEnd(communication_disabled_until);
	const result = await makeDiscordRequest<
		DiscordEndpointOutputs['membersTimeout']
	>(discordPath`guilds/${guild_id}/members/${user_id}`, ctx.key, {
		method: 'PATCH',
		body: { communication_disabled_until },
	});
	await logEventFromContext(
		ctx,
		'discord.members.timeout',
		{ guild_id, user_id, lifted: communication_disabled_until === null },
		'completed',
	);
	return result;
};

export const kick: DiscordEndpoints['membersKick'] = async (ctx, input) => {
	await makeDiscordRequest<void>(
		discordPath`guilds/${input.guild_id}/members/${input.user_id}`,
		ctx.key,
		{ method: 'DELETE' },
	);
	await logEventFromContext(
		ctx,
		'discord.members.kick',
		{ ...input },
		'completed',
	);
	return { success: true as const };
};

export const ban: DiscordEndpoints['membersBan'] = async (ctx, input) => {
	const { guild_id, user_id, ...body } = input;
	await makeDiscordRequest<void>(
		discordPath`guilds/${guild_id}/bans/${user_id}`,
		ctx.key,
		{ method: 'PUT', body },
	);
	await logEventFromContext(
		ctx,
		'discord.members.ban',
		{ guild_id, user_id },
		'completed',
	);
	return { success: true as const };
};
