import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KoyebContext } from '../index';
import { routes } from './routes';
import {
	koyebEndpointInputSchemas as inputs,
	koyebEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KoyebContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Koyeb ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Koyeb ' +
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
	account: {
		listActivities: operation('account.listActivities'),
		getCurrentOrganization: operation('account.getCurrentOrganization'),
		listUserOrganizations: operation('account.listUserOrganizations'),
		getCurrentUser: operation('account.getCurrentUser'),
		getSettings: operation('account.getSettings'),
		updateSettings: operation('account.updateSettings'),
		updateProfile: operation('account.updateProfile'),
	},
	billing: {
		checkUnpaidInvoices: operation('billing.checkUnpaidInvoices'),
		getNextInvoice: operation('billing.getNextInvoice'),
	},
	organizations: {
		create: operation('organizations.create'),
		get: operation('organizations.get'),
		delete: operation('organizations.delete'),
		update: operation('organizations.update'),
		deactivate: operation('organizations.deactivate'),
		setDefaultProject: operation('organizations.setDefaultProject'),
		rename: operation('organizations.rename'),
		changePlan: operation('organizations.changePlan'),
		reactivate: operation('organizations.reactivate'),
		getBudget: operation('organizations.getBudget'),
		deleteBudget: operation('organizations.deleteBudget'),
		createBudget: operation('organizations.createBudget'),
		updateBudget: operation('organizations.updateBudget'),
		getQuotas: operation('organizations.getQuotas'),
		getSummary: operation('organizations.getSummary'),
		updateAdministration: operation('organizations.updateAdministration'),
	},
	coupons: {
		redeem: operation('coupons.redeem'),
		check: operation('coupons.check'),
	},
	organizationInvitations: {
		list: operation('organizationInvitations.list'),
		create: operation('organizationInvitations.create'),
		get: operation('organizationInvitations.get'),
		delete: operation('organizationInvitations.delete'),
		resend: operation('organizationInvitations.resend'),
	},
	organizationMembers: {
		list: operation('organizationMembers.list'),
		remove: operation('organizationMembers.remove'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		delete: operation('projects.delete'),
		update: operation('projects.update'),
	},
	subscriptions: {
		get: operation('subscriptions.get'),
	},
	users: {
		delete: operation('users.delete'),
	},
	activities: {
		list: operation('activities.list'),
	},
	notifications: {
		list: operation('notifications.list'),
	},
	catalog: {
		listDatacenters: operation('catalog.listDatacenters'),
		listInstances: operation('catalog.listInstances'),
		getInstance: operation('catalog.getInstance'),
		listRegions: operation('catalog.listRegions'),
		getRegion: operation('catalog.getRegion'),
		listUsage: operation('catalog.listUsage'),
	},
	quotas: {
		getWorkspaceLimits: operation('quotas.getWorkspaceLimits'),
		getUsage: operation('quotas.getUsage'),
	},
	search: {
		query: operation('search.query'),
	},
	appEvents: {
		list: operation('appEvents.list'),
	},
	apps: {
		list: operation('apps.list'),
		create: operation('apps.create'),
		get: operation('apps.get'),
		delete: operation('apps.delete'),
		update: operation('apps.update'),
		pause: operation('apps.pause'),
		resume: operation('apps.resume'),
		createWithLifecycle: operation('apps.createWithLifecycle'),
		updateLifecycle: operation('apps.updateLifecycle'),
	},
	deployments: {
		getScaling: operation('deployments.getScaling'),
		list: operation('deployments.list'),
		get: operation('deployments.get'),
		cancel: operation('deployments.cancel'),
	},
	deploymentEvents: {
		list: operation('deploymentEvents.list'),
	},
	domains: {
		list: operation('domains.list'),
		create: operation('domains.create'),
		get: operation('domains.get'),
		delete: operation('domains.delete'),
		update: operation('domains.update'),
	},
	instanceSnapshotEvents: {
		list: operation('instanceSnapshotEvents.list'),
	},
	instanceSnapshots: {
		list: operation('instanceSnapshots.list'),
		create: operation('instanceSnapshots.create'),
		get: operation('instanceSnapshots.get'),
		delete: operation('instanceSnapshots.delete'),
	},
	instanceEvents: {
		list: operation('instanceEvents.list'),
	},
	instances: {
		list: operation('instances.list'),
		get: operation('instances.get'),
	},
	volumeEvents: {
		list: operation('volumeEvents.list'),
	},
	volumes: {
		list: operation('volumes.list'),
		create: operation('volumes.create'),
		get: operation('volumes.get'),
		delete: operation('volumes.delete'),
		update: operation('volumes.update'),
	},
	regionalDeploymentEvents: {
		list: operation('regionalDeploymentEvents.list'),
	},
	regionalDeployments: {
		list: operation('regionalDeployments.list'),
		get: operation('regionalDeployments.get'),
	},
	servicePools: {
		list: operation('servicePools.list'),
		create: operation('servicePools.create'),
		get: operation('servicePools.get'),
		delete: operation('servicePools.delete'),
		update: operation('servicePools.update'),
	},
	serviceEvents: {
		list: operation('serviceEvents.list'),
	},
	services: {
		setEnv: operation('services.setEnv'),
		setImage: operation('services.setImage'),
		list: operation('services.list'),
		create: operation('services.create'),
		get: operation('services.get'),
		delete: operation('services.delete'),
		update: operation('services.update'),
		pause: operation('services.pause'),
		redeploy: operation('services.redeploy'),
		resume: operation('services.resume'),
		getScaling: operation('services.getScaling'),
		deleteScaling: operation('services.deleteScaling'),
		updateScaling: operation('services.updateScaling'),
	},
	views: {
		queryServices: operation('views.queryServices'),
	},
	snapshots: {
		list: operation('snapshots.list'),
		create: operation('snapshots.create'),
		get: operation('snapshots.get'),
		delete: operation('snapshots.delete'),
		rename: operation('snapshots.rename'),
	},
	usages: {
		getOrganization: operation('usages.getOrganization'),
		getOrganizationDetails: operation('usages.getOrganizationDetails'),
	},
	logs: {
		query: operation('logs.query'),
	},
	metrics: {
		get: operation('metrics.get'),
	},
	secrets: {
		update: operation('secrets.update'),
		create: operation('secrets.create'),
		list: operation('secrets.list'),
	},
};
