import { makeRizamoRequest } from '../client';
import type { RizamoEndpoints } from '../index';
import { logCall } from './log';
import type {
	AnalyticsGetOverviewResponse,
	AnalyticsListPostsResponse,
} from './types';

/** GET /v1/analytics/overview */
export const getOverview: RizamoEndpoints['analyticsGetOverview'] = async (
	ctx,
	input,
) => {
	const answer = await makeRizamoRequest<AnalyticsGetOverviewResponse>(
		ctx.key,
		{ method: 'GET', url: 'analytics/overview', query: input },
	);
	await logCall(ctx, 'analytics.getOverview', input);
	return answer;
};

/** GET /v1/analytics/posts */
export const listPosts: RizamoEndpoints['analyticsListPosts'] = async (
	ctx,
	input,
) => {
	const answer = await makeRizamoRequest<AnalyticsListPostsResponse>(ctx.key, {
		method: 'GET',
		url: 'analytics/posts',
		query: input,
	});
	await logCall(ctx, 'analytics.listPosts', input);
	return answer;
};
