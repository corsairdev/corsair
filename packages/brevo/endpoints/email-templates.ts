import type { BrevoEndpoints } from '../index';
import { callBrevo, runBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const list: BrevoEndpoints['emailTemplatesList'] = async (ctx, input) =>
	callBrevo(ctx, Out.emailTemplatesList, {
		name: 'emailTemplates.list',
		path: 'smtp/templates',
		query: In.emailTemplatesList.parse(input),
	});

export const get: BrevoEndpoints['emailTemplatesGet'] = async (ctx, input) => {
	const { templateId } = In.emailTemplatesGet.parse(input);
	return callBrevo(ctx, Out.emailTemplatesGet, {
		name: 'emailTemplates.get',
		path: `smtp/templates/${templateId}`,
		log: { templateId },
	});
};

export const create: BrevoEndpoints['emailTemplatesCreate'] = async (
	ctx,
	input,
) =>
	callBrevo(ctx, Out.emailTemplatesCreate, {
		name: 'emailTemplates.create',
		path: 'smtp/templates',
		method: 'POST',
		body: In.emailTemplatesCreate.parse(input),
	});

export const update: BrevoEndpoints['emailTemplatesUpdate'] = async (
	ctx,
	input,
) => {
	const { templateId, ...body } = In.emailTemplatesUpdate.parse(input);
	return runBrevo(ctx, Out.emailTemplatesUpdate, {
		name: 'emailTemplates.update',
		path: `smtp/templates/${templateId}`,
		method: 'PUT',
		body,
		log: { templateId },
	});
};

export const deleteTemplate: BrevoEndpoints['emailTemplatesDelete'] = async (
	ctx,
	input,
) => {
	const { templateId } = In.emailTemplatesDelete.parse(input);
	return runBrevo(ctx, Out.emailTemplatesDelete, {
		name: 'emailTemplates.delete',
		path: `smtp/templates/${templateId}`,
		method: 'DELETE',
		log: { templateId },
	});
};
