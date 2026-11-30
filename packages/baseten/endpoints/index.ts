import type { z } from 'zod';
import type { BasetenContext } from '..';
import { requestBaseten } from '../client';
import {
	additionalEndpoints,
	additionalMeta,
	additionalSchemas,
} from './additional';
import {
	BasetenEndpointInputSchemas as inputs,
	BasetenEndpointOutputSchemas as outputs,
} from './types';

async function listModels(
	ctx: BasetenContext,
	input: z.input<typeof inputs.listModels>,
) {
	const query = inputs.listModels.parse(input);
	return requestBaseten(
		ctx.key,
		{ method: 'GET', url: '/models', query },
		outputs.listModels,
	);
}

async function getModel(
	ctx: BasetenContext,
	input: z.input<typeof inputs.getModel>,
) {
	const { modelId } = inputs.getModel.parse(input);
	return requestBaseten(
		ctx.key,
		{
			method: 'GET',
			url: '/models/{model_id}',
			path: { model_id: modelId },
		},
		outputs.getModel,
	);
}

async function listDeployments(
	ctx: BasetenContext,
	input: z.input<typeof inputs.listDeployments>,
) {
	const { modelId, name } = inputs.listDeployments.parse(input);
	return requestBaseten(
		ctx.key,
		{
			method: 'GET',
			url: '/models/{model_id}/deployments',
			path: { model_id: modelId },
			query: { name },
		},
		outputs.listDeployments,
	);
}

async function getDeployment(
	ctx: BasetenContext,
	input: z.input<typeof inputs.getDeployment>,
) {
	const { modelId, deploymentId } = inputs.getDeployment.parse(input);
	return requestBaseten(
		ctx.key,
		{
			method: 'GET',
			url: '/models/{model_id}/deployments/{deployment_id}',
			path: { model_id: modelId, deployment_id: deploymentId },
		},
		outputs.getDeployment,
	);
}

async function listModelApis(
	ctx: BasetenContext,
	input: z.input<typeof inputs.listModelApis>,
) {
	const { cursor, limit, teamIds, addedOnly } =
		inputs.listModelApis.parse(input);
	return requestBaseten(
		ctx.key,
		{
			method: 'GET',
			url: '/model_apis',
			query: { cursor, limit, team_ids: teamIds, added_only: addedOnly },
		},
		outputs.listModelApis,
	);
}

export const endpoints = {
	...additionalEndpoints,
	models: { ...additionalEndpoints.models, list: listModels, get: getModel },
	deployments: {
		...additionalEndpoints.deployments,
		list: listDeployments,
		get: getDeployment,
	},
	modelApis: { ...additionalEndpoints.modelApis, list: listModelApis },
} as const;

export const endpointSchemas = {
	...additionalSchemas,
	'models.list': { input: inputs.listModels, output: outputs.listModels },
	'models.get': { input: inputs.getModel, output: outputs.getModel },
	'deployments.list': {
		input: inputs.listDeployments,
		output: outputs.listDeployments,
	},
	'deployments.get': {
		input: inputs.getDeployment,
		output: outputs.getDeployment,
	},
	'modelApis.list': {
		input: inputs.listModelApis,
		output: outputs.listModelApis,
	},
} as const;

export const endpointMeta = {
	...additionalMeta,
	'models.list': {
		riskLevel: 'read',
		description: 'List models in the organization, optionally by exact name.',
	},
	'models.get': {
		riskLevel: 'read',
		description:
			'Get a model and its production and development deployment IDs.',
	},
	'deployments.list': {
		riskLevel: 'read',
		description: 'List deployments for a model, optionally by exact name.',
	},
	'deployments.get': {
		riskLevel: 'read',
		description:
			'Get deployment status, active replicas, and autoscaling settings.',
	},
	'modelApis.list': {
		riskLevel: 'read',
		description: 'Page through visible Model APIs and their team details.',
	},
} as const;
