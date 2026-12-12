import type { LovableEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	LovableEndpointInputSchemas as Inputs,
	LovableEndpointOutputSchemas as Outputs,
} from './types';

export const publish: LovableEndpoints['deploymentsPublish'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'deployments.publish',
			input: Inputs.deploymentsPublish,
			output: Outputs.deploymentsPublish,
		},
		input,
		({ project_id, audience, audience_targets, name }) => ({
			method: 'POST',
			path: `/v1/projects/${segment(project_id)}/publish`,
			body: {
				...(audience !== undefined ? { audience } : {}),
				...(audience_targets !== undefined ? { audience_targets } : {}),
				...(name !== undefined ? { name } : {}),
			},
		}),
		{
			log: ({ project_id }, result) => ({
				projectId: project_id,
				deploymentId: result.id,
				status: result.status,
			}),
		},
	);

export const get: LovableEndpoints['deploymentsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'deployments.get',
			input: Inputs.deploymentsGet,
			output: Outputs.deploymentsGet,
		},
		input,
		({ project_id, deployment_id }) => ({
			method: 'GET',
			path: `/v1/projects/${segment(project_id)}/publish/${segment(deployment_id)}`,
		}),
		{
			log: ({ project_id, deployment_id }, result) => ({
				projectId: project_id,
				deploymentId: deployment_id,
				status: result.status,
			}),
		},
	);

export const update: LovableEndpoints['deploymentsUpdate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'deployments.update',
			input: Inputs.deploymentsUpdate,
			output: Outputs.deploymentsUpdate,
		},
		input,
		({ project_id, audience, audience_targets }) => ({
			method: 'PATCH',
			path: `/v1/projects/${segment(project_id)}/publish`,
			body: {
				...(audience !== undefined ? { audience } : {}),
				...(audience_targets !== undefined ? { audience_targets } : {}),
			},
		}),
		{ log: ({ project_id }) => ({ projectId: project_id }) },
	);

export const unpublish: LovableEndpoints['deploymentsUnpublish'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'deployments.unpublish',
			input: Inputs.deploymentsUnpublish,
			output: Outputs.deploymentsUnpublish,
		},
		input,
		({ project_id }) => ({
			method: 'DELETE',
			path: `/v1/projects/${segment(project_id)}/publish`,
		}),
		{
			shape: () => ({ unpublished: true }),
			log: ({ project_id }) => ({ projectId: project_id }),
		},
	);
