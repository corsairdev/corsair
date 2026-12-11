import type { DungeonFighterOnlineEndpoints } from '..';
import { executeDungeonFighterOnlineGet } from './helpers';
import { DungeonFighterOnlineEndpointInputSchemas } from './types';

export const listJobs: DungeonFighterOnlineEndpoints['jobsList'] = async (
	ctx,
	input,
) => {
	DungeonFighterOnlineEndpointInputSchemas.jobsList.parse(input);
	return executeDungeonFighterOnlineGet(
		ctx,
		'jobsList',
		'dungeonfighteronline.jobs.list',
		'/df/jobs',
	);
};
