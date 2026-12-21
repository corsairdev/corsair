import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CourierContext } from '../index';
import { routes } from './routes';
import {
	courierEndpointInputSchemas as inputs,
	courierEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CourierContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Courier ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Courier ' +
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
	messages: {
		list: operation('messages.list'),
		cancel: operation('messages.cancel'),
		get: operation('messages.get'),
		resend: operation('messages.resend'),
	},
	audiences: {
		delete: operation('audiences.delete'),
		get: operation('audiences.get'),
		update: operation('audiences.update'),
		listAudiences: operation('audiences.listAudiences'),
		listMembers: operation('audiences.listMembers'),
	},
	auditEvents: {
		get: operation('auditEvents.get'),
		list: operation('auditEvents.list'),
	},
	automations: {
		invokeAdHocAutomation: operation('automations.invokeAdHocAutomation'),
		invokeAutomationTemplate: operation('automations.invokeAutomationTemplate'),
		listRuns: operation('automations.listRuns'),
		list: operation('automations.list'),
		listRunSteps: operation('automations.listRunSteps'),
	},
	brands: {
		create: operation('brands.create'),
		list: operation('brands.list'),
		delete: operation('brands.delete'),
		get: operation('brands.get'),
		replace: operation('brands.replace'),
	},
	broadcasts: {
		archive: operation('broadcasts.archive'),
		retrieve: operation('broadcasts.retrieve'),
		update: operation('broadcasts.update'),
		cancel: operation('broadcasts.cancel'),
		create: operation('broadcasts.create'),
		list: operation('broadcasts.list'),
		duplicate: operation('broadcasts.duplicate'),
		schedule: operation('broadcasts.schedule'),
		send: operation('broadcasts.send'),
	},
	bulk: {
		ingestUsers: operation('bulk.ingestUsers'),
		getJob: operation('bulk.getJob'),
		createJob: operation('bulk.createJob'),
		getUsers: operation('bulk.getUsers'),
	},
	workspacePreferences: {
		topicsDigestDelete: operation('workspacePreferences.topicsDigestDelete'),
		topicsDigestRelease: operation('workspacePreferences.topicsDigestRelease'),
		archive: operation('workspacePreferences.archive'),
		retrieve: operation('workspacePreferences.retrieve'),
		replace: operation('workspacePreferences.replace'),
		topicsArchive: operation('workspacePreferences.topicsArchive'),
		topicsRetrieve: operation('workspacePreferences.topicsRetrieve'),
		topicsReplace: operation('workspacePreferences.topicsReplace'),
		create: operation('workspacePreferences.create'),
		list: operation('workspacePreferences.list'),
		topicsCreate: operation('workspacePreferences.topicsCreate'),
		topicsList: operation('workspacePreferences.topicsList'),
		listLogs: operation('workspacePreferences.listLogs'),
		publish: operation('workspacePreferences.publish'),
	},
	digests: {
		listInstances: operation('digests.listInstances'),
		release: operation('digests.release'),
	},
	journeys: {
		archiveTemplate: operation('journeys.archiveTemplate'),
		getTemplate: operation('journeys.getTemplate'),
		replaceTemplate: operation('journeys.replaceTemplate'),
		archive: operation('journeys.archive'),
		get: operation('journeys.get'),
		replace: operation('journeys.replace'),
		cancel: operation('journeys.cancel'),
		create: operation('journeys.create'),
		list: operation('journeys.list'),
		createTemplate: operation('journeys.createTemplate'),
		listTemplates: operation('journeys.listTemplates'),
		getRun: operation('journeys.getRun'),
		invoke: operation('journeys.invoke'),
		listRuns: operation('journeys.listRuns'),
		listRunSteps: operation('journeys.listRunSteps'),
		listTemplateVersions: operation('journeys.listTemplateVersions'),
		listVersions: operation('journeys.listVersions'),
		publishTemplate: operation('journeys.publishTemplate'),
		publish: operation('journeys.publish'),
		replaceTemplateLocale: operation('journeys.replaceTemplateLocale'),
	},
	lists: {
		getSubscribers: operation('lists.getSubscribers'),
		delete: operation('lists.delete'),
		get: operation('lists.get'),
		update: operation('lists.update'),
		list: operation('lists.list'),
		restore: operation('lists.restore'),
		subscribe: operation('lists.subscribe'),
		unsubscribe: operation('lists.unsubscribe'),
	},
	previews: {
		archiveDeviceSet: operation('previews.archiveDeviceSet'),
		retrieveDeviceSet: operation('previews.retrieveDeviceSet'),
		updateDeviceSet: operation('previews.updateDeviceSet'),
		createDeviceSet: operation('previews.createDeviceSet'),
		listDeviceSets: operation('previews.listDeviceSets'),
		listDevices: operation('previews.listDevices'),
	},
	notifications: {
		previewsRunsCreate: operation('notifications.previewsRunsCreate'),
		previewsRunsList: operation('notifications.previewsRunsList'),
		previewsRunsRetrieve: operation('notifications.previewsRunsRetrieve'),
		archive: operation('notifications.archive'),
		retrieve: operation('notifications.retrieve'),
		replace: operation('notifications.replace'),
		cancelSubmission: operation('notifications.cancelSubmission'),
		getSubmissionChecks: operation('notifications.getSubmissionChecks'),
		replaceSubmissionChecks: operation('notifications.replaceSubmissionChecks'),
		create: operation('notifications.create'),
		list: operation('notifications.list'),
		getMetrics: operation('notifications.getMetrics'),
		listVersions: operation('notifications.listVersions'),
		publish: operation('notifications.publish'),
		putElement: operation('notifications.putElement'),
		putLocale: operation('notifications.putLocale'),
	},
	routingStrategies: {
		archive: operation('routingStrategies.archive'),
		retrieve: operation('routingStrategies.retrieve'),
		replace: operation('routingStrategies.replace'),
		create: operation('routingStrategies.create'),
		list: operation('routingStrategies.list'),
		listNotifications: operation('routingStrategies.listNotifications'),
	},
	send: { send: operation('send.send') },
	users: {
		tenantsAdd: operation('users.tenantsAdd'),
		tenantsRemove: operation('users.tenantsRemove'),
		tenantsAddMultiple: operation('users.tenantsAddMultiple'),
		tenantsList: operation('users.tenantsList'),
		tenantsRemoveAll: operation('users.tenantsRemoveAll'),
		preferencesDelete: operation('users.preferencesDelete'),
		preferencesGet: operation('users.preferencesGet'),
		preferencesUpdate: operation('users.preferencesUpdate'),
		preferencesList: operation('users.preferencesList'),
		preferencesBulkReplace: operation('users.preferencesBulkReplace'),
		preferencesBulkUpdate: operation('users.preferencesBulkUpdate'),
	},
	tenants: {
		replaceTemplate: operation('tenants.replaceTemplate'),
		deleteTemplate: operation('tenants.deleteTemplate'),
		getTemplateByTenant: operation('tenants.getTemplateByTenant'),
		getTemplateVersion: operation('tenants.getTemplateVersion'),
		getTemplateListByTenant: operation('tenants.getTemplateListByTenant'),
		publishTemplate: operation('tenants.publishTemplate'),
		createOrReplace: operation('tenants.createOrReplace'),
		delete: operation('tenants.delete'),
		get: operation('tenants.get'),
		createOrReplaceDefaultPreferencesForTopic: operation(
			'tenants.createOrReplaceDefaultPreferencesForTopic',
		),
		removeDefaultPreferencesForTopic: operation(
			'tenants.removeDefaultPreferencesForTopic',
		),
		getUsersByTenant: operation('tenants.getUsersByTenant'),
		list: operation('tenants.list'),
	},
	inbound: { track: operation('inbound.track') },
	profiles: {
		create: operation('profiles.create'),
		delete: operation('profiles.delete'),
		get: operation('profiles.get'),
		replace: operation('profiles.replace'),
		mergeProfile: operation('profiles.mergeProfile'),
		deleteListSubscription: operation('profiles.deleteListSubscription'),
		getListSubscriptions: operation('profiles.getListSubscriptions'),
		subscribeToList: operation('profiles.subscribeToList'),
	},
};
