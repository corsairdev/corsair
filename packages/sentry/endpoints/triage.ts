import { logEventFromContext } from 'corsair/core';
import { makeSentryRequest } from '../client';
import type { SentryEndpoints } from '../index';
import type { SentryEndpointOutputs } from './types';

export const deploysList: SentryEndpoints['deploysList'] = async (
	ctx,
	input,
) => {
	const response = await makeSentryRequest<
		SentryEndpointOutputs['deploysList']
	>(
		`organizations/${encodeURIComponent(input.organizationSlug)}/releases/${encodeURIComponent(input.version)}/deploys/`,
		ctx.key,
		{ query: { cursor: input.cursor } },
	);
	await logEventFromContext(
		ctx,
		'sentry.deploys.list',
		{ ...input },
		'completed',
	);
	return response;
};

export const ownershipGet: SentryEndpoints['ownershipGet'] = async (
	ctx,
	input,
) => {
	const response = await makeSentryRequest<
		SentryEndpointOutputs['ownershipGet']
	>(
		`projects/${encodeURIComponent(input.organizationSlug)}/${encodeURIComponent(input.projectSlug)}/ownership/`,
		ctx.key,
	);
	await logEventFromContext(
		ctx,
		'sentry.ownership.get',
		{ ...input },
		'completed',
	);
	return response;
};

export const alertWorkflowsList: SentryEndpoints['alertWorkflowsList'] = async (
	ctx,
	input,
) => {
	const response = await makeSentryRequest<
		SentryEndpointOutputs['alertWorkflowsList']
	>(
		`organizations/${encodeURIComponent(input.organizationSlug)}/workflows/`,
		ctx.key,
		{
			query: {
				cursor: input.cursor,
				sortBy: input.sortBy,
				query: input.query,
				id: input.id,
				detector: input.detector,
				type: input.type,
				project: input.project,
				per_page: input.perPage,
			},
		},
	);
	await logEventFromContext(
		ctx,
		'sentry.alertWorkflows.list',
		{ ...input },
		'completed',
	);
	return response;
};

export const alertWorkflowsGet: SentryEndpoints['alertWorkflowsGet'] = async (
	ctx,
	input,
) => {
	const response = await makeSentryRequest<
		SentryEndpointOutputs['alertWorkflowsGet']
	>(
		`organizations/${encodeURIComponent(input.organizationSlug)}/workflows/${encodeURIComponent(input.workflowId)}/`,
		ctx.key,
	);
	await logEventFromContext(
		ctx,
		'sentry.alertWorkflows.get',
		{ ...input },
		'completed',
	);
	return response;
};
