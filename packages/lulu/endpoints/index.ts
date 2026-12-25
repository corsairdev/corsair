import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LuluContext } from '../index';
import type { RouteId } from './routes';
import { routes } from './routes';
import {
	luluEndpointInputSchemas as inputs,
	luluEndpointOutputSchemas as outputs,
} from './types';

type Input<K extends RouteId> = z.input<(typeof inputs)[K]>;
type Output<K extends RouteId> = z.output<(typeof outputs)[K]>;

function operation<K extends RouteId>(
	id: K,
): CorsairEndpoint<LuluContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			const field = [
				...(issue?.path ?? []),
				...(issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : []),
			].join('.');
			throw new Error(
				'Invalid Lulu ' +
					id +
					' input at ' +
					(field || 'request') +
					(issue?.code === 'custom' ? '. ' + issue.message : ''),
			);
		}
		// Every input schema is an object, which indexing by K hides from TypeScript.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Lulu ' +
					id +
					' response.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema of this ID checked the value; indexing widened its type.
		return output.data as Output<K>;
	};
}

// Object.keys returns string[] for a record whose keys are known.
const ids = Object.keys(routes) as RouteId[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in RouteId]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as {
	[K in RouteId]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
};

export const endpoints = {
	printJobs: {
		list: operation('printJobs.list'),
		get: operation('printJobs.get'),
		getStatus: operation('printJobs.getStatus'),
		getCosts: operation('printJobs.getCosts'),
		getStatistics: operation('printJobs.getStatistics'),
		calculateCost: operation('printJobs.calculateCost'),
		create: operation('printJobs.create'),
		cancel: operation('printJobs.cancel'),
	},
	shipping: { listOptions: operation('shipping.listOptions') },
	files: {
		validateInterior: operation('files.validateInterior'),
		getInteriorValidation: operation('files.getInteriorValidation'),
		calculateCoverDimensions: operation('files.calculateCoverDimensions'),
		validateCover: operation('files.validateCover'),
		getCoverValidation: operation('files.getCoverValidation'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		sendTest: operation('webhooks.sendTest'),
		listSubmissions: operation('webhooks.listSubmissions'),
	},
};
