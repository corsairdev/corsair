import { logEventFromContext } from 'corsair/core';
import { makeAuthenticatedLinkedInRequest } from '../client';
import type { LinkedInEndpoints } from '../index';
import type { RestliQuery } from '../restli';
import { restli, restliList } from '../restli';
import type { LinkedInEndpointOutputs } from './types';

const FACET_URN_PREFIX = 'urn:li:adTargetingFacet:';

/** Accepts a facet name (locations) or URN (urn:li:adTargetingFacet:locations). */
function toFacetUrn(facet: string): string {
	return facet.startsWith(FACET_URN_PREFIX)
		? facet
		: `${FACET_URN_PREFIX}${facet}`;
}

/** Accepts a numeric ID or a URN; wraps an ID as urn:li:{type}:{id}. */
function toUrn(value: string, type: string): string {
	return value.startsWith('urn:li:') ? value : `urn:li:${type}:${value}`;
}

/** The numeric ID of an ad account given as an ID or sponsoredAccount URN. */
function adAccountId(value: string): string {
	const prefix = 'urn:li:sponsoredAccount:';
	return value.startsWith(prefix) ? value.slice(prefix.length) : value;
}

/**
 * search=(status:(values:List(ACTIVE)),type:(values:List(BUSINESS))) for the
 * adAccounts and adCampaigns search finders; undefined when nothing is set.
 */
function searchCriteria(
	criteria: Record<string, ReadonlyArray<string> | undefined>,
) {
	const fields: Record<string, { values: string[] }> = {};
	for (const [field, values] of Object.entries(criteria)) {
		if (values && values.length > 0) fields[field] = { values: [...values] };
	}
	return Object.keys(fields).length > 0 ? restli(fields) : undefined;
}

export const getAdTargetingFacets: LinkedInEndpoints['GetAdTargetingFacets'] =
	async (ctx, input) => {
		const result = await makeAuthenticatedLinkedInRequest<
			LinkedInEndpointOutputs['GetAdTargetingFacets']
		>('/rest/adTargetingFacets', ctx, { method: 'GET' });

		await logEventFromContext(
			ctx,
			'linkedin.ads.getTargetingFacets',
			{ ...input },
			'completed',
		);
		return result;
	};

export const getAudienceCounts: LinkedInEndpoints['GetAudienceCounts'] = async (
	ctx,
	input,
) => {
	// GET with the criteria inline in Rest.li 2.0, e.g.
	// targetingCriteria=(include:(and:List((or:(urn%3Ali%3AadTargetingFacet%3Alocations:List(urn%3Ali%3Ageo%3A102221843))))))
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetAudienceCounts']
	>('/rest/audienceCounts', ctx, {
		method: 'GET',
		query: {
			q: 'targetingCriteriaV2',
			targetingCriteria: restli(input.target),
		},
	});

	await logEventFromContext(
		ctx,
		'linkedin.ads.getAudienceCounts',
		{ ...input },
		'completed',
	);
	return result;
};

export const searchAdTargetingEntities: LinkedInEndpoints['SearchAdTargetingEntities'] =
	async (ctx, input) => {
		// `type` is the older name of this input; facet wins when both are set.
		const facet = input.facet ?? input.type ?? '';
		const query: RestliQuery = {
			q: 'typeahead',
			queryVersion: 'QUERY_USES_URNS',
			facet: toFacetUrn(facet),
			query: input.query,
			entityType: input.entity_type,
			locale: input.locale ? restli(input.locale) : undefined,
		};

		const result = await makeAuthenticatedLinkedInRequest<
			LinkedInEndpointOutputs['SearchAdTargetingEntities']
		>('/rest/adTargetingEntities', ctx, { method: 'GET', query });

		await logEventFromContext(
			ctx,
			'linkedin.ads.searchTargetingEntities',
			{ ...input },
			'completed',
		);
		return result;
	};

export const listAdAccounts: LinkedInEndpoints['ListAdAccounts'] = async (
	ctx,
	input,
) => {
	// Without search criteria LinkedIn returns every account the member can
	// access. Paging is by cursor: metadata.nextPageToken -> pageToken.
	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['ListAdAccounts']
	>('/rest/adAccounts', ctx, {
		method: 'GET',
		query: {
			q: 'search',
			search: searchCriteria({ status: input.status, type: input.type }),
			sortOrder: input.sort_order,
			pageSize: input.page_size,
			pageToken: input.page_token,
		},
	});

	await logEventFromContext(
		ctx,
		'linkedin.ads.listAccounts',
		{ ...input },
		'completed',
	);
	return result;
};

// The campaign search finder requires at least one criterion; without one
// this lists every campaign that is not being deleted.
const DEFAULT_CAMPAIGN_STATUSES = [
	'ACTIVE',
	'PAUSED',
	'ARCHIVED',
	'COMPLETED',
	'CANCELED',
	'DRAFT',
] as const;

export const listAdCampaigns: LinkedInEndpoints['ListAdCampaigns'] = async (
	ctx,
	input,
) => {
	// LinkedIn's search needs a criterion; without a status, leave out the
	// campaigns being deleted or removed, whatever other filters are set.
	const hasStatus = (input.status?.length ?? 0) > 0;

	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['ListAdCampaigns']
	>(
		`/rest/adAccounts/${encodeURIComponent(adAccountId(input.ad_account))}/adCampaigns`,
		ctx,
		{
			method: 'GET',
			query: {
				q: 'search',
				search: searchCriteria({
					status: hasStatus ? input.status : DEFAULT_CAMPAIGN_STATUSES,
					type: input.type,
					campaignGroup: input.campaign_group,
				}),
				sortOrder: input.sort_order,
				pageSize: input.page_size,
				pageToken: input.page_token,
			},
		},
	);

	await logEventFromContext(
		ctx,
		'linkedin.ads.listCampaigns',
		{ ...input },
		'completed',
	);
	return result;
};

export const getAdAnalytics: LinkedInEndpoints['GetAdAnalytics'] = async (
	ctx,
	input,
) => {
	const query: RestliQuery = {
		q: 'analytics',
		pivot: input.pivot,
		timeGranularity: input.time_granularity,
		dateRange: restli(input.date_range),
	};
	if (input.accounts && input.accounts.length > 0) {
		query.accounts = restliList(
			input.accounts.map((a) => toUrn(a, 'sponsoredAccount')),
		);
	}
	if (input.campaign_groups && input.campaign_groups.length > 0) {
		query.campaignGroups = restliList(
			input.campaign_groups.map((g) => toUrn(g, 'sponsoredCampaignGroup')),
		);
	}
	if (input.campaigns && input.campaigns.length > 0) {
		query.campaigns = restliList(
			input.campaigns.map((c) => toUrn(c, 'sponsoredCampaign')),
		);
	}
	if (input.fields && input.fields.length > 0) {
		// fields is a projection: a plain comma-separated list of metric names.
		query.fields = {
			restli: input.fields.map((f) => encodeURIComponent(f)).join(','),
		};
	}

	const result = await makeAuthenticatedLinkedInRequest<
		LinkedInEndpointOutputs['GetAdAnalytics']
	>('/rest/adAnalytics', ctx, { method: 'GET', query });

	await logEventFromContext(
		ctx,
		'linkedin.ads.getAnalytics',
		{ ...input },
		'completed',
	);
	return result;
};
