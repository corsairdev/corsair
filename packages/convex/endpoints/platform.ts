import { logEventFromContext } from 'corsair/core';
import type { ConvexEndpoints } from '..';
import { ConvexAPIError, makeConvexRequest } from '../client';
import type { ConvexEndpointOutputs } from './types';

/**
 * `/token_details` answers for team tokens and sign-ins only. It refuses a
 * personal access token with this code, and a deploy key pasted without its
 * prefix too, so a call that takes nothing but a personal token tells which.
 */
async function personalToken(
	key: string,
	// `unknown` because anything can be thrown.
	refusal: unknown,
): Promise<ConvexEndpointOutputs['tokenDetails']> {
	if (
		!(refusal instanceof ConvexAPIError) ||
		refusal.code !== 'NotOAuthTeamToken'
	)
		throw refusal;
	try {
		await makeConvexRequest('/list_personal_access_tokens', key, {
			query: { limit: 1 },
		});
	} catch (error) {
		// Convex being busy says nothing about the token.
		const refused =
			error instanceof ConvexAPIError &&
			(error.status === 401 || error.status === 403);
		throw refused ? refusal : error;
	}
	return { type: 'personalToken' };
}

export const getTokenDetails: ConvexEndpoints['tokenDetails'] = async (
	ctx,
	input,
) => {
	const response = await makeConvexRequest<
		ConvexEndpointOutputs['tokenDetails']
	>('/token_details', ctx.key, { method: 'GET' }).catch((refusal) =>
		personalToken(ctx.key, refusal),
	);

	await logEventFromContext(
		ctx,
		'convex.platform.tokenDetails',
		{ ...input },
		'completed',
	);
	return response;
};

export const listDeploymentClasses: ConvexEndpoints['deploymentClassesList'] =
	async (ctx, input) => {
		const response = await makeConvexRequest<
			ConvexEndpointOutputs['deploymentClassesList']
		>('/teams/{team_id}/list_deployment_classes', ctx.key, {
			path: { team_id: input.team_id },
			method: 'GET',
		});

		await logEventFromContext(
			ctx,
			'convex.platform.deploymentClasses',
			{ team_id: input.team_id },
			'completed',
		);
		return response;
	};

export const listDeploymentRegions: ConvexEndpoints['deploymentRegionsList'] =
	async (ctx, input) => {
		const response = await makeConvexRequest<
			ConvexEndpointOutputs['deploymentRegionsList']
		>('/teams/{team_id}/list_deployment_regions', ctx.key, {
			path: { team_id: input.team_id },
			method: 'GET',
		});

		await logEventFromContext(
			ctx,
			'convex.platform.deploymentRegions',
			{ team_id: input.team_id },
			'completed',
		);
		return response;
	};

export const PlatformEndpoints = {
	getTokenDetails,
	listDeploymentClasses,
	listDeploymentRegions,
} as const;
