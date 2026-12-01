import { logEventFromContext } from 'corsair/core';
import type { DungeonFighterOnlineEndpoints } from '..';
import type { DungeonFighterOnlineEndpointOutputs } from './types';
import { makeDungeonFighterOnlineRequest } from '../client';

export const get: DungeonFighterOnlineEndpoints['exampleGet'] = async (ctx, input) => {
	const response = await makeDungeonFighterOnlineRequest<DungeonFighterOnlineEndpointOutputs['exampleGet']>(
		`example/${input.id}`,
		ctx.key,
		{ method: 'GET' },
	);

	await logEventFromContext(ctx, 'dungeonfighteronline.example.get', { ...input }, 'completed');
	return response;
};
