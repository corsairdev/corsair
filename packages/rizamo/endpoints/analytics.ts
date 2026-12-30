import type { RizamoEndpoints } from '../index';
import { call } from './call';
import { logCall } from './log';

/** GET /v1/analytics/overview */
export const getOverview: RizamoEndpoints['analyticsGetOverview'] = async (
	ctx,
	input,
) => {
	const answer = await call(ctx, 'analyticsGetOverview', input, (query) => ({
		method: 'GET',
		url: 'analytics/overview',
		query,
	}));
	await logCall(ctx, 'analytics.getOverview', input);
	return answer;
};

/** GET /v1/analytics/posts */
export const listPosts: RizamoEndpoints['analyticsListPosts'] = async (
	ctx,
	input,
) => {
	const answer = await call(ctx, 'analyticsListPosts', input, (query) => ({
		method: 'GET',
		url: 'analytics/posts',
		query,
	}));
	await logCall(ctx, 'analytics.listPosts', input);
	return answer;
};
