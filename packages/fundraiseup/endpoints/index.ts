import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FundraiseUpContext } from '../index';
import { routes } from './routes';
import {
	fundraiseupEndpointInputSchemas as inputs,
	fundraiseupEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FundraiseUpContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Fundraise Up ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Fundraise Up ' + id + ' response.'
					: 'Fundraise Up accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	campaigns: {
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		create: operation('campaigns.create'),
		update: operation('campaigns.update'),
		updateDetails: operation('campaigns.updateDetails'),
		enable: operation('campaigns.enable'),
		disable: operation('campaigns.disable'),
		archive: operation('campaigns.archive'),
		unarchive: operation('campaigns.unarchive'),
		assignDesignations: operation('campaigns.assignDesignations'),
		unassignDesignations: operation('campaigns.unassignDesignations'),
	},
	designationConfigurations: {
		list: operation('designationConfigurations.list'),
		get: operation('designationConfigurations.get'),
	},
	designations: {
		list: operation('designations.list'),
		get: operation('designations.get'),
		create: operation('designations.create'),
		update: operation('designations.update'),
		remove: operation('designations.remove'),
		createMany: operation('designations.createMany'),
		updateMany: operation('designations.updateMany'),
		removeMany: operation('designations.removeMany'),
	},
	designationGroups: {
		list: operation('designationGroups.list'),
		get: operation('designationGroups.get'),
		assignDesignations: operation('designationGroups.assignDesignations'),
		unassignDesignations: operation('designationGroups.unassignDesignations'),
	},
	donations: {
		create: operation('donations.create'),
		list: operation('donations.list'),
		get: operation('donations.get'),
		update: operation('donations.update'),
		getFee: operation('donations.getFee'),
	},
	events: { list: operation('events.list') },
	fundraisers: {
		create: operation('fundraisers.create'),
		list: operation('fundraisers.list'),
		get: operation('fundraisers.get'),
		update: operation('fundraisers.update'),
	},
	recurringPlans: {
		list: operation('recurringPlans.list'),
		get: operation('recurringPlans.get'),
	},
	subaccounts: {
		list: operation('subaccounts.list'),
		get: operation('subaccounts.get'),
		create: operation('subaccounts.create'),
		update: operation('subaccounts.update'),
		updateDetails: operation('subaccounts.updateDetails'),
	},
	supporters: {
		list: operation('supporters.list'),
		get: operation('supporters.get'),
	},
	donorLinks: {
		createForSupporter: operation('donorLinks.createForSupporter'),
		createForPlan: operation('donorLinks.createForPlan'),
		createUpgrade: operation('donorLinks.createUpgrade'),
	},
};
