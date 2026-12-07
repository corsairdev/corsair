import { logEventFromContext } from 'corsair/core';
import { getSentryPage, makeSentryRequest } from '../client';
import type { SentryEndpoints } from '../index';

import {
	SentryEndpointInputSchemas,
	SentryEndpointOutputSchemas,
} from './types';

export const deploysList: SentryEndpoints['deploysList'] = async (
	ctx,
	rawInput,
) => {
	const input = SentryEndpointInputSchemas.deploysList.parse(rawInput);
	const response = SentryEndpointOutputSchemas.deploysList.parse(
		await getSentryPage(
			`organizations/${encodeURIComponent(input.organizationSlug)}/releases/${encodeURIComponent(input.version)}/deploys/`,
			ctx.key,
			{ cursor: input.cursor },
		),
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
	rawInput,
) => {
	const input = SentryEndpointInputSchemas.ownershipGet.parse(rawInput);
	const response = SentryEndpointOutputSchemas.ownershipGet.parse(
		await makeSentryRequest(
			`projects/${encodeURIComponent(input.organizationSlug)}/${encodeURIComponent(input.projectSlug)}/ownership/`,
			ctx.key,
		),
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
	rawInput,
) => {
	const input = SentryEndpointInputSchemas.alertWorkflowsList.parse(rawInput);
	const response = SentryEndpointOutputSchemas.alertWorkflowsList.parse(
		await getSentryPage(
			`organizations/${encodeURIComponent(input.organizationSlug)}/workflows/`,
			ctx.key,
			{
				cursor: input.cursor,
				sortBy: input.sortBy,
				query: input.query,
				id: input.id,
				detector: input.detector,
				type: input.type,
				project: input.project,
				per_page: input.perPage,
			},
		),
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
	rawInput,
) => {
	const input = SentryEndpointInputSchemas.alertWorkflowsGet.parse(rawInput);
	const response = SentryEndpointOutputSchemas.alertWorkflowsGet.parse(
		await makeSentryRequest(
			`organizations/${encodeURIComponent(input.organizationSlug)}/workflows/${encodeURIComponent(input.workflowId)}/`,
			ctx.key,
		),
	);
	await logEventFromContext(
		ctx,
		'sentry.alertWorkflows.get',
		{ ...input },
		'completed',
	);
	return response;
};
