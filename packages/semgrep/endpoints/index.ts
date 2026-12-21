import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SemgrepContext } from '../index';
import { routes } from './routes';
import {
	semgrepEndpointInputSchemas as inputs,
	semgrepEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SemgrepContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Semgrep ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Semgrep ' +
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
	deployments: { list: operation('deployments.list') },
	projects: {
		getProject: operation('projects.getProject'),
		listProjects: operation('projects.listProjects'),
	},
	scans: {
		getScan: operation('scans.getScan'),
		searchScans: operation('scans.searchScans'),
	},
	supplyChain: {
		listDependencies: operation('supplyChain.listDependencies'),
		listLockfilesForDependencies: operation(
			'supplyChain.listLockfilesForDependencies',
		),
		listRepositoriesForDependencies: operation(
			'supplyChain.listRepositoriesForDependencies',
		),
	},
	teams: {
		checkRbacStatus: operation('teams.checkRbacStatus'),
		getDeploymentTeam: operation('teams.getDeploymentTeam'),
		listTeamUsers: operation('teams.listTeamUsers'),
		listTeamRepos: operation('teams.listTeamRepos'),
	},
};
