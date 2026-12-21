import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OctopusDeployContext } from '../index';
import { routes } from './routes';
import {
	octopusdeployEndpointInputSchemas as inputs,
	octopusdeployEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OctopusDeployContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid OctopusDeploy ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty OctopusDeploy ' +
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
	users: {
		current: operation('users.current'),
		list: operation('users.list'),
		get: operation('users.get'),
	},
	actiontemplates: {
		list: operation('actiontemplates.list'),
		get: operation('actiontemplates.get'),
	},
	artifacts: {
		list: operation('artifacts.list'),
		get: operation('artifacts.get'),
	},
	certificates: {
		list: operation('certificates.list'),
		get: operation('certificates.get'),
	},
	deploymentprocesses: {
		list: operation('deploymentprocesses.list'),
		get: operation('deploymentprocesses.get'),
	},
	deployments: {
		list: operation('deployments.list'),
		get: operation('deployments.get'),
		create: operation('deployments.create'),
	},
	machines: {
		list: operation('machines.list'),
		get: operation('machines.get'),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
	},
	feeds: { list: operation('feeds.list'), get: operation('feeds.get') },
	interruptions: {
		list: operation('interruptions.list'),
		get: operation('interruptions.get'),
	},
	libraryvariablesets: {
		list: operation('libraryvariablesets.list'),
		get: operation('libraryvariablesets.get'),
	},
	lifecycles: {
		list: operation('lifecycles.list'),
		get: operation('lifecycles.get'),
	},
	machinepolicies: {
		list: operation('machinepolicies.list'),
		get: operation('machinepolicies.get'),
	},
	packages: {
		list: operation('packages.list'),
		get: operation('packages.get'),
	},
	projectgroups: {
		list: operation('projectgroups.list'),
		get: operation('projectgroups.get'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
	},
	projecttriggers: {
		list: operation('projecttriggers.list'),
		get: operation('projecttriggers.get'),
	},
	releases: {
		list: operation('releases.list'),
		get: operation('releases.get'),
		create: operation('releases.create'),
	},
	runbookRuns: {
		list: operation('runbookRuns.list'),
		get: operation('runbookRuns.get'),
	},
	runbooks: {
		list: operation('runbooks.list'),
		get: operation('runbooks.get'),
	},
	runbookSnapshots: {
		list: operation('runbookSnapshots.list'),
		get: operation('runbookSnapshots.get'),
	},
	spaces: { list: operation('spaces.list'), get: operation('spaces.get') },
	tagsets: { list: operation('tagsets.list'), get: operation('tagsets.get') },
	tasks: { list: operation('tasks.list'), get: operation('tasks.get') },
	teams: { list: operation('teams.list'), get: operation('teams.get') },
	tenants: { list: operation('tenants.list'), get: operation('tenants.get') },
	workerpools: {
		list: operation('workerpools.list'),
		get: operation('workerpools.get'),
	},
	workers: { list: operation('workers.list'), get: operation('workers.get') },
};
