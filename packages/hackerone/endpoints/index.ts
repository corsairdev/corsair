import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HackerOneContext } from '../index';
import { routes } from './routes';
import {
	hackeroneEndpointInputSchemas as inputs,
	hackeroneEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HackerOneContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid HackerOne ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty HackerOne ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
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
	organizations: {
		list: operation('organizations.list'),
		eligibilitySettings: operation('organizations.eligibilitySettings'),
		eligibilitySettingsDetail: operation(
			'organizations.eligibilitySettingsDetail',
		),
		inboxes: operation('organizations.inboxes'),
		groupsDetail: operation('organizations.groupsDetail'),
		groups: operation('organizations.groups'),
		members: operation('organizations.members'),
		membersDetail: operation('organizations.membersDetail'),
		programs: operation('organizations.programs'),
	},
	programs: {
		list: operation('programs.list'),
		allowedReporters: operation('programs.allowedReporters'),
		bountyTable: operation('programs.bountyTable'),
		campaigns: operation('programs.campaigns'),
		commonResponses: operation('programs.commonResponses'),
		members: operation('programs.members'),
		reporters: operation('programs.reporters'),
		swag: operation('programs.swag'),
		thanks: operation('programs.thanks'),
		triageReviews: operation('programs.triageReviews'),
		get: operation('programs.get'),
	},
	reports: { list: operation('reports.list'), get: operation('reports.get') },
};
