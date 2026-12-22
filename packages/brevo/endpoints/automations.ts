import type { BrevoEndpoints } from '../index';
import { callBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const getCatalog: BrevoEndpoints['automationsGetCatalog'] = async (
	ctx,
	input,
) =>
	callBrevo(ctx, Out.automationsGetCatalog, {
		name: 'automations.getCatalog',
		path: 'automation/catalog',
		query: In.automationsGetCatalog.parse(input),
	});

export const getStepSchema: BrevoEndpoints['automationsGetStepSchema'] = async (
	ctx,
	input,
) => {
	const { type } = In.automationsGetStepSchema.parse(input);
	return callBrevo(ctx, Out.automationsGetStepSchema, {
		name: 'automations.getStepSchema',
		path: `automation/catalog/${type}/schema`,
		log: { type },
	});
};

export const list: BrevoEndpoints['automationsList'] = async (ctx, input) =>
	callBrevo(ctx, Out.automationsList, {
		name: 'automations.list',
		path: 'automation/workflows',
		query: In.automationsList.parse(input),
	});

export const get: BrevoEndpoints['automationsGet'] = async (ctx, input) => {
	const { workflow_id, ...query } = In.automationsGet.parse(input);
	return callBrevo(ctx, Out.automationsGet, {
		name: 'automations.get',
		path: `automation/workflows/${workflow_id}`,
		query,
		log: { workflow_id },
	});
};

export const validate: BrevoEndpoints['automationsValidate'] = async (
	ctx,
	input,
) => {
	const { workflow_id, ...body } = In.automationsValidate.parse(input);
	return callBrevo(ctx, Out.automationsValidate, {
		name: 'automations.validate',
		path: 'automation/workflows/validate',
		method: 'POST',
		query: { workflow_id },
		body,
		log: { workflow_id },
	});
};

export const create: BrevoEndpoints['automationsCreate'] = async (ctx, input) =>
	callBrevo(ctx, Out.automationsCreate, {
		name: 'automations.create',
		path: 'automation/workflows',
		method: 'POST',
		body: In.automationsCreate.parse(input),
	});

export const update: BrevoEndpoints['automationsUpdate'] = async (
	ctx,
	input,
) => {
	const { workflow_id, ...body } = In.automationsUpdate.parse(input);
	return callBrevo(ctx, Out.automationsUpdate, {
		name: 'automations.update',
		path: `automation/workflows/${workflow_id}`,
		method: 'PUT',
		body,
		log: { workflow_id },
	});
};

export const updateStatus: BrevoEndpoints['automationsUpdateStatus'] = async (
	ctx,
	input,
) => {
	const { workflow_id, status } = In.automationsUpdateStatus.parse(input);
	return callBrevo(ctx, Out.automationsUpdateStatus, {
		name: 'automations.updateStatus',
		path: `automation/workflows/${workflow_id}/status`,
		method: 'PUT',
		body: { status },
		log: { workflow_id, status },
		// Brevo can answer 200 and still refuse, with the reason in the reply.
		done: (response) => response.status,
	});
};

export const getMetrics: BrevoEndpoints['automationsGetMetrics'] = async (
	ctx,
	input,
) => {
	const { workflow_id, ...query } = In.automationsGetMetrics.parse(input);
	return callBrevo(ctx, Out.automationsGetMetrics, {
		name: 'automations.getMetrics',
		path: `automation/workflows/${workflow_id}/metrics`,
		query,
		log: { workflow_id },
	});
};
