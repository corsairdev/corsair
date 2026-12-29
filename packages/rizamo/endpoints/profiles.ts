import { makeRizamoRequest } from '../client';
import type { RizamoEndpoints } from '../index';
import { logCall } from './log';
import { keepProfiles } from './store';
import type { ProfilesGetQueueResponse, ProfilesListResponse } from './types';

/** GET /v1/profiles */
export const list: RizamoEndpoints['profilesList'] = async (ctx, input) => {
	const answer = await makeRizamoRequest<ProfilesListResponse>(ctx.key, {
		method: 'GET',
		url: 'profiles',
	});
	await keepProfiles(ctx, answer.items);
	await logCall(ctx, 'profiles.list', input);
	return answer;
};

/** GET /v1/profiles/{id}/queue */
export const getQueue: RizamoEndpoints['profilesGetQueue'] = async (
	ctx,
	input,
) => {
	const { id, ...query } = input;
	const answer = await makeRizamoRequest<ProfilesGetQueueResponse>(ctx.key, {
		method: 'GET',
		url: 'profiles/{id}/queue',
		path: { id },
		query,
	});
	await logCall(ctx, 'profiles.getQueue', input);
	return answer;
};
