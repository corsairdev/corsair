import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PrintnodeContext } from '../index';
import { routes } from './routes';
import {
	printnodeEndpointInputSchemas as inputs,
	printnodeEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<PrintnodeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Printnode input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Printnode response for ' +
					id +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
	};
}
export const endpoints = {
	account: { me: operation('account.me') },
	computers: {
		list: operation('computers.list'),
		get: operation('computers.get'),
		delete: operation('computers.delete'),
	},
	printers: {
		list: operation('printers.list'),
		get: operation('printers.get'),
		listForComputer: operation('printers.listForComputer'),
		getForComputer: operation('printers.getForComputer'),
	},
	jobs: {
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		get: operation('jobs.get'),
		cancel: operation('jobs.cancel'),
		listForPrinter: operation('jobs.listForPrinter'),
		getForPrinter: operation('jobs.getForPrinter'),
		cancelForPrinter: operation('jobs.cancelForPrinter'),
		states: operation('jobs.states'),
		getStates: operation('jobs.getStates'),
	},
	scales: {
		list: operation('scales.list'),
		byName: operation('scales.byName'),
		get: operation('scales.get'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		delete: operation('webhooks.delete'),
	},
};

// The operation keys are the same in all three static maps. Preserve each
// schema's concrete type when projecting those maps through Object.entries.
const names = Object.keys(routes) as Op[];
export const endpointMeta = Object.fromEntries(
	names.map((id) => [
		id,
		{ description: routes[id].description, riskLevel: routes[id].riskLevel },
	]),
) as { [K in Op]: Pick<(typeof routes)[K], 'riskLevel' | 'description'> };
export const endpointSchemas = Object.fromEntries(
	names.map((id) => [
		id,
		{
			input: inputs[id],
			output: outputs[id],
			description: routes[id].description,
		},
	]),
) as {
	[K in Op]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
		description: string;
	};
};
