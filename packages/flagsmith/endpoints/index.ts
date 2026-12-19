import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FlagsmithContext } from '../index';
import { routes } from './routes';
import {
	flagsmithEndpointInputSchemas as inputs,
	flagsmithEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FlagsmithContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Flagsmith ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Flagsmith ' +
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
	audit: { list: operation('audit.list'), get: operation('audit.get') },
	versions: {
		get: operation('versions.get'),
		list: operation('versions.list'),
		create: operation('versions.create'),
		remove: operation('versions.remove'),
		publish: operation('versions.publish'),
	},
	environments: {
		list: operation('environments.list'),
		create: operation('environments.create'),
		get: operation('environments.get'),
		update: operation('environments.update'),
		remove: operation('environments.remove'),
		clone: operation('environments.clone'),
		permissionDefinitions: operation('environments.permissionDefinitions'),
		traitKeys: operation('environments.traitKeys'),
		changes: operation('environments.changes'),
		metrics: operation('environments.metrics'),
		byUuid: operation('environments.byUuid'),
	},
	cohorts: {
		list: operation('cohorts.list'),
		create: operation('cohorts.create'),
		get: operation('cohorts.get'),
		update: operation('cohorts.update'),
	},
	experimentMetrics: {
		list: operation('experimentMetrics.list'),
		get: operation('experimentMetrics.get'),
	},
	experiments: {
		list: operation('experiments.list'),
		get: operation('experiments.get'),
		exposures: operation('experiments.exposures'),
		results: operation('experiments.results'),
		allResults: operation('experiments.allResults'),
	},
	experimentTargets: {
		list: operation('experimentTargets.list'),
		get: operation('experimentTargets.get'),
	},
	features: {
		dependencies: operation('features.dependencies'),
		dependents: operation('features.dependents'),
		byUuid: operation('features.byUuid'),
		exports: operation('features.exports'),
		healthEvents: operation('features.healthEvents'),
		healthProviders: operation('features.healthProviders'),
		imports: operation('features.imports'),
		list: operation('features.list'),
		create: operation('features.create'),
		codeReferences: operation('features.codeReferences'),
		get: operation('features.get'),
		update: operation('features.update'),
		remove: operation('features.remove'),
		evaluations: operation('features.evaluations'),
	},
	environmentFlags: {
		createOverride: operation('environmentFlags.createOverride'),
		list: operation('environmentFlags.list'),
		create: operation('environmentFlags.create'),
		get: operation('environmentFlags.get'),
		update: operation('environmentFlags.update'),
		remove: operation('environmentFlags.remove'),
	},
	identities: {
		list: operation('identities.list'),
		get: operation('identities.get'),
	},
	overrides: {
		list: operation('overrides.list'),
		create: operation('overrides.create'),
		get: operation('overrides.get'),
		update: operation('overrides.update'),
		remove: operation('overrides.remove'),
		all: operation('overrides.all'),
	},
	traits: { list: operation('traits.list'), get: operation('traits.get') },
	environmentHooks: {
		list: operation('environmentHooks.list'),
		remove: operation('environmentHooks.remove'),
	},
	versionStates: {
		list: operation('versionStates.list'),
		create: operation('versionStates.create'),
		update: operation('versionStates.update'),
		remove: operation('versionStates.remove'),
	},
	featureSegments: {
		list: operation('featureSegments.list'),
		create: operation('featureSegments.create'),
		get: operation('featureSegments.get'),
		remove: operation('featureSegments.remove'),
		byUuid: operation('featureSegments.byUuid'),
	},
	featureStates: {
		list: operation('featureStates.list'),
		create: operation('featureStates.create'),
		update: operation('featureStates.update'),
		byUuid: operation('featureStates.byUuid'),
	},
	organisations: {
		list: operation('organisations.list'),
		usageNotifications: operation('organisations.usageNotifications'),
		usage: operation('organisations.usage'),
		totalUsage: operation('organisations.totalUsage'),
		get: operation('organisations.get'),
		projects: operation('organisations.projects'),
		byUuid: operation('organisations.byUuid'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		summaries: operation('groups.summaries'),
	},
	metadataFields: {
		list: operation('metadataFields.list'),
		get: operation('metadataFields.get'),
	},
	roles: { list: operation('roles.list'), get: operation('roles.get') },
	auditHooks: {
		list: operation('auditHooks.list'),
		get: operation('auditHooks.get'),
		remove: operation('auditHooks.remove'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		remove: operation('projects.remove'),
		environments: operation('projects.environments'),
		permissionDefinitions: operation('projects.permissionDefinitions'),
		byUuid: operation('projects.byUuid'),
	},
	changes: {
		list: operation('changes.list'),
		create: operation('changes.create'),
		get: operation('changes.get'),
		update: operation('changes.update'),
		remove: operation('changes.remove'),
	},
	externalResources: {
		list: operation('externalResources.list'),
		get: operation('externalResources.get'),
	},
	multivariateOptions: {
		list: operation('multivariateOptions.list'),
		create: operation('multivariateOptions.create'),
		get: operation('multivariateOptions.get'),
		update: operation('multivariateOptions.update'),
		remove: operation('multivariateOptions.remove'),
	},
	projectMetadata: {
		list: operation('projectMetadata.list'),
		get: operation('projectMetadata.get'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		get: operation('pipelines.get'),
	},
	segments: {
		list: operation('segments.list'),
		create: operation('segments.create'),
		get: operation('segments.get'),
		update: operation('segments.update'),
		remove: operation('segments.remove'),
		features: operation('segments.features'),
		clone: operation('segments.clone'),
		members: operation('segments.members'),
		byUuid: operation('segments.byUuid'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		remove: operation('tags.remove'),
		byUuid: operation('tags.byUuid'),
	},
};
