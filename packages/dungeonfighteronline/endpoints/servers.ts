import type { DungeonFighterOnlineEndpoints } from '..';
import { executeDungeonFighterOnlineGet } from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

export const getServers: DungeonFighterOnlineEndpoints['serversGet'] = async (
	ctx,
	input,
) => {
	DungeonFighterOnlineEndpointInputSchemas.serversGet.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'serversGet',
		'dungeonfighteronline.servers.get',
		'/df/servers',
	);
};
