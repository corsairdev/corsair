import { logEventFromContext } from 'corsair/core';
import type { DungeonFighterOnlineContext } from '..';
import type { DungeonFighterOnlineQuery } from '../client';
import {
	DUNGEON_FIGHTER_ONLINE_API_BASE,
	makeDungeonFighterOnlineRequest,
	NEOPLE_KOREA_API_BASE,
} from '../client';
import type {
	DungeonFighterOnlineEndpointOutputs,
	DungeonFighterOnlineResponse,
} from './types';
import { DungeonFighterOnlineEndpointOutputSchemas } from './types';

export function requireKoreanApiRegion(ctx: DungeonFighterOnlineContext): void {
	if (ctx.options.region !== 'korea') {
		throw new Error(
			'This route is available only with region: korea and a Neople Korea application key',
		);
	}
}

export async function executeDungeonFighterOnlineGet<
	K extends keyof DungeonFighterOnlineEndpointOutputs,
>(
	ctx: DungeonFighterOnlineContext,
	operation: K,
	eventName: string,
	path: string,
	query?: DungeonFighterOnlineQuery,
	baseUrl?: string,
): Promise<DungeonFighterOnlineEndpointOutputs[K]> {
	const response =
		await makeDungeonFighterOnlineRequest<DungeonFighterOnlineResponse>(
			path,
			ctx.key,
			{
				query,
				baseUrl:
					baseUrl ??
					(ctx.options.region === 'korea'
						? NEOPLE_KOREA_API_BASE
						: DUNGEON_FIGHTER_ONLINE_API_BASE),
			},
		);
	const parsed =
		DungeonFighterOnlineEndpointOutputSchemas[operation].parse(response);
	await logEventFromContext(ctx, eventName, {}, 'completed');
	return parsed;
}
