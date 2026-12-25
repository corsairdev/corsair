import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MindeeContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	mindeeEndpointInputSchemas as inputs,
	mindeeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// The reply has not passed its output schema yet, so it can be anything: an empty one, null, {} or [].
const blank = (raw: unknown) =>
	raw === null || (typeof raw === 'object' && !Object.keys(raw).length);

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MindeeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Mindee ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a blank answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && blank(raw))
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Mindee ${id} answered in a shape this operation does not know, at ${place}.`
					: `Mindee accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	documents: {
		extract: operation('documents.extract'),
		classify: operation('documents.classify'),
		crop: operation('documents.crop'),
		split: operation('documents.split'),
		readText: operation('documents.readText'),
		verifyIdentity: operation('documents.verifyIdentity'),
	},
	jobs: { get: operation('jobs.get') },
	results: {
		getExtraction: operation('results.getExtraction'),
		getClassification: operation('results.getClassification'),
		getCrops: operation('results.getCrops'),
		getSplits: operation('results.getSplits'),
		getText: operation('results.getText'),
		getIdentity: operation('results.getIdentity'),
	},
	models: { list: operation('models.list') },
	ragDocuments: {
		list: operation('ragDocuments.list'),
		get: operation('ragDocuments.get'),
		update: operation('ragDocuments.update'),
		delete: operation('ragDocuments.delete'),
		upload: operation('ragDocuments.upload'),
	},
};
