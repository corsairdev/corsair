import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PrefectContext } from '../index';
import { routes } from './routes';
import {
	prefectEndpointInputSchemas as inputs,
	prefectEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'base_job_template',
	'block_document_references',
	'bundle_execution_step',
	'bundle_upload_step',
	'context',
	'data',
	'fields',
	'infra_overrides',
	'job_variables',
	'labels',
	'match',
	'match_related',
	'metadata_',
	'parameter_openapi_schema',
	'parameters',
	'pause_keys',
	'payload',
	'pull_steps',
	'related',
	'resource',
	'resource_match',
	'resources_in_roles',
	'run_input',
	'run_input_keyset',
	'settings',
	'sla_payload',
	'triggers',
	'value',
	'variables',
]);
// Here the whole body is the customer's.
const ownBodies = new Set<string>(['flowRuns.updateLabels']);
function place(id: string, path: PropertyKey[] = []) {
	const end = path.findIndex((part, i) =>
		i === 0 && part === 'body' ? ownBodies.has(id) : ownKeys.has(part),
	);
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
// Only the plugin's own rules have a text of their own. It says what to give instead.
function reason(issue?: { code: string; message: string }) {
	return issue?.code === 'custom' && issue.message !== 'Invalid input'
		? '. ' + issue.message
		: '';
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PrefectContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Prefect ' +
					id +
					' input at ' +
					(place(id, input.error.issues[0]?.path) || 'request') +
					reason(input.error.issues[0]),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Prefect ' + id + ' response.'
					: 'Prefect accepted ' +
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
	account: {
		get: operation('account.get'),
		update: operation('account.update'),
		getSettings: operation('account.getSettings'),
		updateSettings: operation('account.updateSettings'),
		listDomains: operation('account.listDomains'),
		replaceDomains: operation('account.replaceDomains'),
		getUsageLimits: operation('account.getUsageLimits'),
		getUsage: operation('account.getUsage'),
	},
	rateLimits: {
		getStatus: operation('rateLimits.getStatus'),
		getUsage: operation('rateLimits.getUsage'),
		getApiUsage: operation('rateLimits.getApiUsage'),
		getEventUsage: operation('rateLimits.getEventUsage'),
		listAllocations: operation('rateLimits.listAllocations'),
		saveAllocations: operation('rateLimits.saveAllocations'),
	},
	billing: {
		get: operation('billing.get'),
		getRestrictions: operation('billing.getRestrictions'),
		getAlertThresholds: operation('billing.getAlertThresholds'),
		saveAlertThresholds: operation('billing.saveAlertThresholds'),
		updateSlots: operation('billing.updateSlots'),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		create: operation('teams.create'),
		update: operation('teams.update'),
		remove: operation('teams.remove'),
		addMembers: operation('teams.addMembers'),
		removeMember: operation('teams.removeMember'),
	},
	members: {
		list: operation('members.list'),
		count: operation('members.count'),
		get: operation('members.get'),
		getByUser: operation('members.getByUser'),
		getByServiceAccount: operation('members.getByServiceAccount'),
		updateRole: operation('members.updateRole'),
		setActive: operation('members.setActive'),
		remove: operation('members.remove'),
	},
	accountRoles: {
		list: operation('accountRoles.list'),
		get: operation('accountRoles.get'),
	},
	invitations: {
		list: operation('invitations.list'),
		get: operation('invitations.get'),
		create: operation('invitations.create'),
		revoke: operation('invitations.revoke'),
	},
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		get: operation('serviceAccounts.get'),
		create: operation('serviceAccounts.create'),
		update: operation('serviceAccounts.update'),
		remove: operation('serviceAccounts.remove'),
		rotateKey: operation('serviceAccounts.rotateKey'),
		listKeys: operation('serviceAccounts.listKeys'),
		removeKey: operation('serviceAccounts.removeKey'),
	},
	workspaces: {
		list: operation('workspaces.list'),
		get: operation('workspaces.get'),
		create: operation('workspaces.create'),
		update: operation('workspaces.update'),
		getSettings: operation('workspaces.getSettings'),
		updateSettings: operation('workspaces.updateSettings'),
	},
	workspaceRoles: {
		list: operation('workspaceRoles.list'),
		get: operation('workspaceRoles.get'),
		create: operation('workspaceRoles.create'),
		update: operation('workspaceRoles.update'),
		remove: operation('workspaceRoles.remove'),
		listScopes: operation('workspaceRoles.listScopes'),
	},
	access: {
		listUsers: operation('access.listUsers'),
		saveUser: operation('access.saveUser'),
		removeUser: operation('access.removeUser'),
		listServiceAccounts: operation('access.listServiceAccounts'),
		saveServiceAccount: operation('access.saveServiceAccount'),
		removeServiceAccount: operation('access.removeServiceAccount'),
		listTeams: operation('access.listTeams'),
		saveTeams: operation('access.saveTeams'),
		removeTeam: operation('access.removeTeam'),
	},
	me: {
		get: operation('me.get'),
		listAccounts: operation('me.listAccounts'),
		listWorkspaces: operation('me.listWorkspaces'),
		listScopes: operation('me.listScopes'),
	},
	flows: {
		list: operation('flows.list'),
		count: operation('flows.count'),
		get: operation('flows.get'),
		getByName: operation('flows.getByName'),
		create: operation('flows.create'),
		update: operation('flows.update'),
		archive: operation('flows.archive'),
		unarchive: operation('flows.unarchive'),
		remove: operation('flows.remove'),
		archiveMany: operation('flows.archiveMany'),
		unarchiveMany: operation('flows.unarchiveMany'),
		removeMany: operation('flows.removeMany'),
	},
	deployments: {
		list: operation('deployments.list'),
		count: operation('deployments.count'),
		get: operation('deployments.get'),
		getByName: operation('deployments.getByName'),
		run: operation('deployments.run'),
		runMany: operation('deployments.runMany'),
		create: operation('deployments.create'),
		update: operation('deployments.update'),
		pause: operation('deployments.pause'),
		resume: operation('deployments.resume'),
		remove: operation('deployments.remove'),
		removeMany: operation('deployments.removeMany'),
		scheduleRuns: operation('deployments.scheduleRuns'),
		branch: operation('deployments.branch'),
		getAccess: operation('deployments.getAccess'),
		replaceAccess: operation('deployments.replaceAccess'),
	},
	schedules: {
		list: operation('schedules.list'),
		create: operation('schedules.create'),
		update: operation('schedules.update'),
		remove: operation('schedules.remove'),
	},
	deploymentVersions: {
		list: operation('deploymentVersions.list'),
		get: operation('deploymentVersions.get'),
		promote: operation('deploymentVersions.promote'),
		remove: operation('deploymentVersions.remove'),
	},
	flowRuns: {
		list: operation('flowRuns.list'),
		count: operation('flowRuns.count'),
		get: operation('flowRuns.get'),
		getHistory: operation('flowRuns.getHistory'),
		getLateness: operation('flowRuns.getLateness'),
		getGraph: operation('flowRuns.getGraph'),
		listArtifacts: operation('flowRuns.listArtifacts'),
		listEvents: operation('flowRuns.listEvents'),
		listStates: operation('flowRuns.listStates'),
		update: operation('flowRuns.update'),
		updateDetails: operation('flowRuns.updateDetails'),
		updateLabels: operation('flowRuns.updateLabels'),
		setState: operation('flowRuns.setState'),
		setStateMany: operation('flowRuns.setStateMany'),
		resume: operation('flowRuns.resume'),
		remove: operation('flowRuns.remove'),
		removeMany: operation('flowRuns.removeMany'),
		getTokenUsage: operation('flowRuns.getTokenUsage'),
	},
	flowRunInputs: {
		list: operation('flowRunInputs.list'),
		get: operation('flowRunInputs.get'),
		create: operation('flowRunInputs.create'),
		remove: operation('flowRunInputs.remove'),
	},
	taskRuns: {
		list: operation('taskRuns.list'),
		count: operation('taskRuns.count'),
		get: operation('taskRuns.get'),
		getHistory: operation('taskRuns.getHistory'),
		listArtifacts: operation('taskRuns.listArtifacts'),
		listStates: operation('taskRuns.listStates'),
		rename: operation('taskRuns.rename'),
		remove: operation('taskRuns.remove'),
	},
	logs: {
		list: operation('logs.list'),
		summarize: operation('logs.summarize'),
	},
	traces: {
		get: operation('traces.get'),
		findByRun: operation('traces.findByRun'),
	},
	metrics: {
		getFlowRun: operation('metrics.getFlowRun'),
		listFlowRunNames: operation('metrics.listFlowRunNames'),
	},
	managedExecution: {
		getUsage: operation('managedExecution.getUsage'),
		get: operation('managedExecution.get'),
	},
	artifacts: {
		list: operation('artifacts.list'),
		listLatest: operation('artifacts.listLatest'),
		count: operation('artifacts.count'),
		get: operation('artifacts.get'),
		getLatest: operation('artifacts.getLatest'),
		create: operation('artifacts.create'),
		update: operation('artifacts.update'),
		remove: operation('artifacts.remove'),
	},
	workPools: {
		list: operation('workPools.list'),
		count: operation('workPools.count'),
		get: operation('workPools.get'),
		listTypes: operation('workPools.listTypes'),
		create: operation('workPools.create'),
		update: operation('workPools.update'),
		remove: operation('workPools.remove'),
		getConcurrency: operation('workPools.getConcurrency'),
		getAccess: operation('workPools.getAccess'),
		replaceAccess: operation('workPools.replaceAccess'),
	},
	workers: {
		list: operation('workers.list'),
		remove: operation('workers.remove'),
	},
	workQueues: {
		list: operation('workQueues.list'),
		get: operation('workQueues.get'),
		create: operation('workQueues.create'),
		update: operation('workQueues.update'),
		remove: operation('workQueues.remove'),
		getStatus: operation('workQueues.getStatus'),
	},
	automations: {
		list: operation('automations.list'),
		count: operation('automations.count'),
		get: operation('automations.get'),
		listByResource: operation('automations.listByResource'),
		create: operation('automations.create'),
		replace: operation('automations.replace'),
		setEnabled: operation('automations.setEnabled'),
		remove: operation('automations.remove'),
	},
	managedAutomations: {
		list: operation('managedAutomations.list'),
		listTypes: operation('managedAutomations.listTypes'),
		save: operation('managedAutomations.save'),
		remove: operation('managedAutomations.remove'),
	},
	slas: {
		list: operation('slas.list'),
		get: operation('slas.get'),
		create: operation('slas.create'),
		setEnabled: operation('slas.setEnabled'),
		remove: operation('slas.remove'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		replace: operation('webhooks.replace'),
		setEnabled: operation('webhooks.setEnabled'),
		rotate: operation('webhooks.rotate'),
		remove: operation('webhooks.remove'),
	},
	events: {
		list: operation('events.list'),
		nextPage: operation('events.nextPage'),
		count: operation('events.count'),
		listAccount: operation('events.listAccount'),
		nextAccountPage: operation('events.nextAccountPage'),
		create: operation('events.create'),
	},
	tags: { list: operation('tags.list'), remove: operation('tags.remove') },
	resources: {
		list: operation('resources.list'),
		nextPage: operation('resources.nextPage'),
	},
	assets: {
		list: operation('assets.list'),
		get: operation('assets.get'),
		search: operation('assets.search'),
		nextPage: operation('assets.nextPage'),
		getNeighbors: operation('assets.getNeighbors'),
		listMaterializations: operation('assets.listMaterializations'),
		remove: operation('assets.remove'),
	},
	variables: {
		list: operation('variables.list'),
		count: operation('variables.count'),
		getByName: operation('variables.getByName'),
		get: operation('variables.get'),
		create: operation('variables.create'),
		update: operation('variables.update'),
		updateByName: operation('variables.updateByName'),
		remove: operation('variables.remove'),
		removeByName: operation('variables.removeByName'),
	},
	concurrencyLimits: {
		list: operation('concurrencyLimits.list'),
		get: operation('concurrencyLimits.get'),
		create: operation('concurrencyLimits.create'),
		update: operation('concurrencyLimits.update'),
		remove: operation('concurrencyLimits.remove'),
	},
	tagLimits: {
		list: operation('tagLimits.list'),
		get: operation('tagLimits.get'),
		save: operation('tagLimits.save'),
		reset: operation('tagLimits.reset'),
		remove: operation('tagLimits.remove'),
	},
	blockTypes: {
		list: operation('blockTypes.list'),
		get: operation('blockTypes.get'),
		listSchemas: operation('blockTypes.listSchemas'),
	},
	blocks: {
		list: operation('blocks.list'),
		count: operation('blocks.count'),
		get: operation('blocks.get'),
		getByName: operation('blocks.getByName'),
		create: operation('blocks.create'),
		update: operation('blocks.update'),
		remove: operation('blocks.remove'),
		getAccess: operation('blocks.getAccess'),
		replaceAccess: operation('blocks.replaceAccess'),
	},
	savedSearches: {
		list: operation('savedSearches.list'),
		save: operation('savedSearches.save'),
		remove: operation('savedSearches.remove'),
	},
	publications: {
		list: operation('publications.list'),
		get: operation('publications.get'),
		listSubscribers: operation('publications.listSubscribers'),
		create: operation('publications.create'),
		update: operation('publications.update'),
		remove: operation('publications.remove'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		create: operation('subscriptions.create'),
		update: operation('subscriptions.update'),
		remove: operation('subscriptions.remove'),
	},
	agentSessions: {
		list: operation('agentSessions.list'),
		getSummary: operation('agentSessions.getSummary'),
		getStatus: operation('agentSessions.getStatus'),
		listActivity: operation('agentSessions.listActivity'),
	},
	executionPlans: {
		listRuns: operation('executionPlans.listRuns'),
		countRuns: operation('executionPlans.countRuns'),
	},
};
