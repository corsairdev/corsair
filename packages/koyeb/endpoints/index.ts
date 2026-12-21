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
		if (!input.success) throw new Error('Invalid Koyeb ' + id + ' input');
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
		getAccountActivities: operation('account.getAccountActivities'),
		createInvite: operation('account.createInvite'),
		getCurrentOrganization: operation('account.getCurrentOrganization'),
		listUserOrganizationInvitations: operation(
			'account.listUserOrganizationInvitations',
		),
		getUserOrganizationInvitation: operation(
			'account.getUserOrganizationInvitation',
		),
		acceptOrganizationInvitation: operation(
			'account.acceptOrganizationInvitation',
		),
		declineOrganizationInvitation: operation(
			'account.declineOrganizationInvitation',
		),
		listUserOrganizations: operation('account.listUserOrganizations'),
		getCurrentUser: operation('account.getCurrentUser'),
		updateUser: operation('account.updateUser'),
		updateUser2: operation('account.updateUser2'),
		getUserSettings: operation('account.getUserSettings'),
		updateUserSettings: operation('account.updateUserSettings'),
		updateUserV2: operation('account.updateUserV2'),
		updateUserV22: operation('account.updateUserV22'),
	},
	billing: {
		hasUnpaidInvoices: operation('billing.hasUnpaidInvoices'),
		manage: operation('billing.manage'),
		nextInvoice: operation('billing.nextInvoice'),
	},
	organizations: {
		createOrganization: operation('organizations.createOrganization'),
		getOrganization: operation('organizations.getOrganization'),
		deleteOrganization: operation('organizations.deleteOrganization'),
		updateOrganization: operation('organizations.updateOrganization'),
		updateOrganization2: operation('organizations.updateOrganization2'),
		deactivateOrganization: operation('organizations.deactivateOrganization'),
		updateOrganizationDefaultProject: operation(
			'organizations.updateOrganizationDefaultProject',
		),
		updateOrganizationName: operation('organizations.updateOrganizationName'),
		updateOrganizationPlan: operation('organizations.updateOrganizationPlan'),
		reactivateOrganization: operation('organizations.reactivateOrganization'),
		switchOrganization: operation('organizations.switchOrganization'),
		getBudget: operation('organizations.getBudget'),
		deleteBudget: operation('organizations.deleteBudget'),
		createBudget: operation('organizations.createBudget'),
		updateBudget: operation('organizations.updateBudget'),
		getQuotas: operation('organizations.getQuotas'),
		getOrganizationSummary: operation('organizations.getOrganizationSummary'),
	},
	coupons: {
		redeemCoupon: operation('coupons.redeemCoupon'),
		checkCoupon: operation('coupons.checkCoupon'),
	},
	organizationInvitations: {
		listOrganizationInvitations: operation(
			'organizationInvitations.listOrganizationInvitations',
		),
		createOrganizationInvitation: operation(
			'organizationInvitations.createOrganizationInvitation',
		),
		getOrganizationInvitation: operation(
			'organizationInvitations.getOrganizationInvitation',
		),
		deleteOrganizationInvitation: operation(
			'organizationInvitations.deleteOrganizationInvitation',
		),
		resendOrganizationInvitation: operation(
			'organizationInvitations.resendOrganizationInvitation',
		),
	},
	organizationMembers: {
		listOrganizationMembers: operation(
			'organizationMembers.listOrganizationMembers',
		),
		removeOrganizationMember: operation(
			'organizationMembers.removeOrganizationMember',
		),
	},
	projects: {
		listProjects: operation('projects.listProjects'),
		createProject: operation('projects.createProject'),
		getProject: operation('projects.getProject'),
		deleteProject: operation('projects.deleteProject'),
		updateProject: operation('projects.updateProject'),
		updateProject2: operation('projects.updateProject2'),
	},
	subscriptions: {
		getSubscription: operation('subscriptions.getSubscription'),
	},
	users: {
		deleteUser: operation('users.deleteUser'),
		deleteUserV2: operation('users.deleteUserV2'),
	},
	activities: { listActivities: operation('activities.listActivities') },
	notifications: {
		listNotifications: operation('notifications.listNotifications'),
	},
	catalog: {
		listDatacenters: operation('catalog.listDatacenters'),
		listCatalogInstances: operation('catalog.listCatalogInstances'),
		getCatalogInstance: operation('catalog.getCatalogInstance'),
		listRegions: operation('catalog.listRegions'),
		getRegion: operation('catalog.getRegion'),
		listUsage: operation('catalog.listUsage'),
	},
	quotas: {
		getOrganizationWorkspaceQuotas: operation(
			'quotas.getOrganizationWorkspaceQuotas',
		),
		reviewOrganizationCapacity: operation('quotas.reviewOrganizationCapacity'),
		getOrganizationQuotasUsage: operation('quotas.getOrganizationQuotasUsage'),
	},
	search: { search: operation('search.search') },
	appEvents: { listAppEvents: operation('appEvents.listAppEvents') },
	apps: {
		list: operation('apps.list'),
		createApp: operation('apps.createApp'),
		getApp: operation('apps.getApp'),
		deleteApp: operation('apps.deleteApp'),
		updateApp: operation('apps.updateApp'),
		updateApp2: operation('apps.updateApp2'),
		pauseApp: operation('apps.pauseApp'),
		resumeApp: operation('apps.resumeApp'),
	},
	deployment: {
		getDeploymentScaling: operation('deployment.getDeploymentScaling'),
	},
	deploymentEvents: {
		listDeploymentEvents: operation('deploymentEvents.listDeploymentEvents'),
	},
	deployments: {
		listDeployments: operation('deployments.listDeployments'),
		getDeployment: operation('deployments.getDeployment'),
		cancelDeployment: operation('deployments.cancelDeployment'),
	},
	domains: {
		listDomains: operation('domains.listDomains'),
		createDomain: operation('domains.createDomain'),
		getDomain: operation('domains.getDomain'),
		deleteDomain: operation('domains.deleteDomain'),
		updateDomain: operation('domains.updateDomain'),
	},
	instanceSnapshotEvents: {
		listInstanceSnapshotEvents: operation(
			'instanceSnapshotEvents.listInstanceSnapshotEvents',
		),
	},
	instanceSnapshots: {
		listInstanceSnapshots: operation('instanceSnapshots.listInstanceSnapshots'),
		createInstanceSnapshot: operation(
			'instanceSnapshots.createInstanceSnapshot',
		),
		getInstanceSnapshot: operation('instanceSnapshots.getInstanceSnapshot'),
		deleteInstanceSnapshot: operation(
			'instanceSnapshots.deleteInstanceSnapshot',
		),
	},
	instanceEvents: {
		listInstanceEvents: operation('instanceEvents.listInstanceEvents'),
	},
	instances: {
		listInstances: operation('instances.listInstances'),
		getInstance: operation('instances.getInstance'),
	},
	volumeEvents: {
		listPersistentVolumeEvents: operation(
			'volumeEvents.listPersistentVolumeEvents',
		),
	},
	volumes: {
		listPersistentVolumes: operation('volumes.listPersistentVolumes'),
		createPersistentVolume: operation('volumes.createPersistentVolume'),
		getPersistentVolume: operation('volumes.getPersistentVolume'),
		deletePersistentVolume: operation('volumes.deletePersistentVolume'),
		updatePersistentVolume: operation('volumes.updatePersistentVolume'),
	},
	provisioning: {
		createStageAttempt: operation('provisioning.createStageAttempt'),
		declareStageProgress: operation('provisioning.declareStageProgress'),
		declareStepProgress: operation('provisioning.declareStepProgress'),
	},
	regionalDeploymentEvents: {
		listRegionalDeploymentEvents: operation(
			'regionalDeploymentEvents.listRegionalDeploymentEvents',
		),
	},
	regionalDeployments: {
		listRegionalDeployments: operation(
			'regionalDeployments.listRegionalDeployments',
		),
		getRegionalDeployment: operation(
			'regionalDeployments.getRegionalDeployment',
		),
	},
	servicePools: {
		listServicePools: operation('servicePools.listServicePools'),
		createServicePool: operation('servicePools.createServicePool'),
		getServicePool: operation('servicePools.getServicePool'),
		deleteServicePool: operation('servicePools.deleteServicePool'),
		updateServicePool: operation('servicePools.updateServicePool'),
	},
	serviceEvents: {
		listServiceEvents: operation('serviceEvents.listServiceEvents'),
	},
	services: {
		listServices: operation('services.listServices'),
		createService: operation('services.createService'),
		getService: operation('services.getService'),
		deleteService: operation('services.deleteService'),
		updateService: operation('services.updateService'),
		updateService2: operation('services.updateService2'),
		pauseService: operation('services.pauseService'),
		reDeploy: operation('services.reDeploy'),
		resumeService: operation('services.resumeService'),
		getServiceScaling: operation('services.getServiceScaling'),
		deleteServiceScaling: operation('services.deleteServiceScaling'),
		updateServiceScaling: operation('services.updateServiceScaling'),
	},
	views: { queryServicesView: operation('views.queryServicesView') },
	snapshots: {
		listSnapshots: operation('snapshots.listSnapshots'),
		createSnapshot: operation('snapshots.createSnapshot'),
		getSnapshot: operation('snapshots.getSnapshot'),
		deleteSnapshot: operation('snapshots.deleteSnapshot'),
		updateSnapshot: operation('snapshots.updateSnapshot'),
	},
	usages: {
		getOrganizationUsage: operation('usages.getOrganizationUsage'),
		getOrganizationUsageDetails: operation(
			'usages.getOrganizationUsageDetails',
		),
	},
};
