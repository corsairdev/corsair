import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import type { RestliExpression, RestliQuery } from '../restli';
import { encodeUrnPath, restli, restliList } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

type TimeRange = { start?: number; end?: number } | undefined;

/**
 * timeIntervals=(timeRange:(start:..,end:..),timeGranularityType:DAY) in
 * Rest.li 2.0 form, or undefined for lifetime statistics. Either bound may be
 * left out: LinkedIn reads from the beginning or until now.
 */
function timeIntervals(
	range: TimeRange,
	granularity: string | undefined,
): RestliExpression | undefined {
	if (range?.start === undefined && range?.end === undefined) {
		return undefined;
	}
	return restli({
		timeRange: { start: range?.start, end: range?.end },
		timeGranularityType: granularity ?? 'DAY',
	});
}

export const getCompanyInfo: LinkedInEndpoints['GetCompanyInfo'] = async (
	ctx,
	input,
) => {
	// q=roleAssignee always answers for the authenticated member, so no
	// member lookup is needed. LinkedIn takes a single role filter.
	const role = Array.isArray(input.role) ? input.role[0] : input.role;
	const query: RestliQuery = {
		q: 'roleAssignee',
		role,
		state: input.state ?? 'APPROVED',
		// organizationAcls is paginated; without start/count LinkedIn returns
		// only the first page.
		start: input.start,
		count: input.count,
	};

	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetCompanyInfo']
	>('/rest/organizationAcls', ctx, { method: 'GET', query });

	await logEventFromContext(
		ctx,
		'linkedin.organizations.getCompanyInfo',
		{ ...input },
		'completed',
	);
	return result;
};

export const getNetworkSize: LinkedInEndpoints['GetNetworkSize'] = async (
	ctx,
	input,
) => {
	// Follower statistics no longer return a total; LinkedIn points to
	// networkSizes with edgeType COMPANY_FOLLOWED_BY_MEMBER (202305 onward).
	const result = await makeAuthenticatedLinkedInRequest<{
		firstDegreeSize?: number;
	}>(`/rest/networkSizes/${encodeUrnPath(input.organization_urn)}`, ctx, {
		method: 'GET',
		query: { edgeType: 'COMPANY_FOLLOWED_BY_MEMBER' },
	});

	await logEventFromContext(
		ctx,
		'linkedin.organizations.getNetworkSize',
		{ ...input },
		'completed',
	);

	return {
		...result,
		totalFollowerCount: result.firstDegreeSize,
	};
};

export const getFollowerStats: LinkedInEndpoints['GetFollowerStats'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetFollowerStats']
	>('/rest/organizationalEntityFollowerStatistics', ctx, {
		method: 'GET',
		query: {
			q: 'organizationalEntity',
			organizationalEntity: input.organization_urn,
			timeIntervals: timeIntervals(
				input.time_integrated,
				input.time_granularity,
			),
		},
	});

	await logEventFromContext(
		ctx,
		'linkedin.organizations.getFollowerStats',
		{ ...input },
		'completed',
	);
	return result;
};

export const getOrgPageStats: LinkedInEndpoints['GetOrgPageStats'] = async (
	ctx,
	input,
) => {
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetOrgPageStats']
	>('/rest/organizationPageStatistics', ctx, {
		method: 'GET',
		query: {
			q: 'organization',
			organization: input.organization_urn,
			timeIntervals: timeIntervals(
				input.time_integrated,
				input.time_granularity,
			),
			start: input.start,
			count: input.count,
		},
	});

	await logEventFromContext(
		ctx,
		'linkedin.organizations.getPageStats',
		{ ...input },
		'completed',
	);
	return result;
};

export const getShareStats: LinkedInEndpoints['GetShareStats'] = async (
	ctx,
	input,
) => {
	// This finder does not page; it returns every matching entry at once.
	const query: RestliQuery = {
		q: 'organizationalEntity',
		organizationalEntity: input.organization_urn,
		timeIntervals: timeIntervals(input.time_integrated, input.time_granularity),
	};
	if (input.shares && input.shares.length > 0) {
		query.shares = restliList(input.shares);
	}
	if (input.ugc_posts && input.ugc_posts.length > 0) {
		query.ugcPosts = restliList(input.ugc_posts);
	}

	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetShareStats']
	>('/rest/organizationalEntityShareStatistics', ctx, {
		method: 'GET',
		query,
	});

	await logEventFromContext(
		ctx,
		'linkedin.organizations.getShareStats',
		{ ...input },
		'completed',
	);
	return result;
};
