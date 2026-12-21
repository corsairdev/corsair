import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TeamCityContext } from '../index';
import { routes } from './routes';
import {
	teamcityEndpointInputSchemas as inputs,
	teamcityEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TeamCityContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid TeamCity ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty TeamCity ' +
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
	account: { current: operation('account.current') },
	agentPools: {
		list: operation('agentPools.list'),
		get: operation('agentPools.get'),
		agents: operation('agentPools.agents'),
		projects: operation('agentPools.projects'),
	},
	agentTypes: { get: operation('agentTypes.get') },
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		compatibleBuildTypes: operation('agents.compatibleBuildTypes'),
		pool: operation('agents.pool'),
	},
	buildQueue: {
		list: operation('buildQueue.list'),
		get: operation('buildQueue.get'),
		compatibleAgents: operation('buildQueue.compatibleAgents'),
		add: operation('buildQueue.add'),
	},
	buildTypes: {
		list: operation('buildTypes.list'),
		get: operation('buildTypes.get'),
		builds: operation('buildTypes.builds'),
		investigations: operation('buildTypes.investigations'),
		templates: operation('buildTypes.templates'),
	},
	builds: {
		list: operation('builds.list'),
		get: operation('builds.get'),
		cancel: operation('builds.cancel'),
	},
	changes: { list: operation('changes.list'), get: operation('changes.get') },
	investigations: {
		list: operation('investigations.list'),
		get: operation('investigations.get'),
	},
	mutes: { list: operation('mutes.list'), get: operation('mutes.get') },
	problemOccurrences: {
		list: operation('problemOccurrences.list'),
		get: operation('problemOccurrences.get'),
	},
	problems: {
		list: operation('problems.list'),
		get: operation('problems.get'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		parentProject: operation('projects.parentProject'),
		templates: operation('projects.templates'),
	},
	roles: { list: operation('roles.list'), get: operation('roles.get') },
	server: {
		get: operation('server.get'),
		nodes: operation('server.nodes'),
		plugins: operation('server.plugins'),
	},
	testOccurrences: {
		list: operation('testOccurrences.list'),
		get: operation('testOccurrences.get'),
	},
	tests: { list: operation('tests.list'), get: operation('tests.get') },
	userGroups: {
		list: operation('userGroups.list'),
		get: operation('userGroups.get'),
		roles: operation('userGroups.roles'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		groups: operation('users.groups'),
		roles: operation('users.roles'),
	},
	vcsRootInstances: {
		list: operation('vcsRootInstances.list'),
		get: operation('vcsRootInstances.get'),
	},
	vcsRoots: {
		list: operation('vcsRoots.list'),
		get: operation('vcsRoots.get'),
		instances: operation('vcsRoots.instances'),
	},
};
