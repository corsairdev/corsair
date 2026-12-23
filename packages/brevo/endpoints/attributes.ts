import type { BrevoEndpoints } from '../index';
import { callBrevo, runBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

const attributePath = (category: string, name: string) =>
	`contacts/attributes/${category}/${encodeURIComponent(name)}`;

export const list: BrevoEndpoints['attributesList'] = async (ctx, input) => {
	In.attributesList.parse(input);
	return callBrevo(ctx, Out.attributesList, {
		name: 'attributes.list',
		path: 'contacts/attributes',
	});
};

export const create: BrevoEndpoints['attributesCreate'] = async (
	ctx,
	input,
) => {
	const { category, name, ...body } = In.attributesCreate.parse(input);
	return runBrevo(ctx, Out.attributesCreate, {
		name: 'attributes.create',
		path: attributePath(category, name),
		method: 'POST',
		body,
		log: { category, name },
	});
};

export const update: BrevoEndpoints['attributesUpdate'] = async (
	ctx,
	input,
) => {
	const { category, name, ...body } = In.attributesUpdate.parse(input);
	return runBrevo(ctx, Out.attributesUpdate, {
		name: 'attributes.update',
		path: attributePath(category, name),
		method: 'PUT',
		body,
		log: { category, name },
	});
};

export const deleteAttribute: BrevoEndpoints['attributesDelete'] = async (
	ctx,
	input,
) => {
	const { category, name } = In.attributesDelete.parse(input);
	return runBrevo(ctx, Out.attributesDelete, {
		name: 'attributes.delete',
		path: attributePath(category, name),
		method: 'DELETE',
		log: { category, name },
	});
};
