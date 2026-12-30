import type { RizamoEndpoints } from '../index';
import { call } from './call';
import { logCall } from './log';
import { keepProfiles } from './store';

/** GET /v1/profiles */
export const list: RizamoEndpoints['profilesList'] = async (ctx, input) => {
	const answer = await call(ctx, 'profilesList', input, () => ({
		method: 'GET',
		url: 'profiles',
	}));
	await keepProfiles(ctx, answer.items);
	await logCall(ctx, 'profiles.list', input);
	return answer;
};

/** GET /v1/profiles/{id}/queue */
export const getQueue: RizamoEndpoints['profilesGetQueue'] = async (
	ctx,
	input,
) => {
	const answer = await call(
		ctx,
		'profilesGetQueue',
		input,
		({ id, ...query }) => ({
			method: 'GET',
			url: 'profiles/{id}/queue',
			path: { id },
			query,
		}),
	);
	await logCall(ctx, 'profiles.getQueue', input);
	return answer;
};
