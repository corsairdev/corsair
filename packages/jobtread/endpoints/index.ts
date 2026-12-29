import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { JobTreadContext } from '../index';
import { routes } from './routes';
import {
	jobtreadEndpointInputSchemas as inputs,
	jobtreadEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<JobTreadContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid JobTread ' +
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
					? 'Invalid or empty JobTread ' + id + ' response.'
					: 'JobTread ' +
							id +
							': JobTread accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	accounts: {
		get: operation('accounts.get'),
		list: operation('accounts.list'),
		create: operation('accounts.create'),
		update: operation('accounts.update'),
		delete: operation('accounts.delete'),
		createAndNotify: operation('accounts.createAndNotify'),
	},
	comments: {
		get: operation('comments.get'),
		list: operation('comments.list'),
		create: operation('comments.create'),
		createInternal: operation('comments.createInternal'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
		markUnread: operation('comments.markUnread'),
	},
	contacts: {
		get: operation('contacts.get'),
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
	},
	costCodes: {
		get: operation('costCodes.get'),
		listMappings: operation('costCodes.listMappings'),
		list: operation('costCodes.list'),
		create: operation('costCodes.create'),
		update: operation('costCodes.update'),
		delete: operation('costCodes.delete'),
		addMapping: operation('costCodes.addMapping'),
		removeMapping: operation('costCodes.removeMapping'),
	},
	costGroups: {
		get: operation('costGroups.get'),
		list: operation('costGroups.list'),
		create: operation('costGroups.create'),
		update: operation('costGroups.update'),
		delete: operation('costGroups.delete'),
		replaceItems: operation('costGroups.replaceItems'),
	},
	costItems: {
		get: operation('costItems.get'),
		list: operation('costItems.list'),
		create: operation('costItems.create'),
		update: operation('costItems.update'),
		delete: operation('costItems.delete'),
	},
	costTypes: {
		get: operation('costTypes.get'),
		listMappings: operation('costTypes.listMappings'),
		list: operation('costTypes.list'),
		create: operation('costTypes.create'),
		update: operation('costTypes.update'),
		delete: operation('costTypes.delete'),
		addMapping: operation('costTypes.addMapping'),
		removeMapping: operation('costTypes.removeMapping'),
	},
	customFields: {
		get: operation('customFields.get'),
		listMappings: operation('customFields.listMappings'),
		list: operation('customFields.list'),
		listValues: operation('customFields.listValues'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
		addMapping: operation('customFields.addMapping'),
		removeMapping: operation('customFields.removeMapping'),
	},
	dailyLogs: {
		get: operation('dailyLogs.get'),
		list: operation('dailyLogs.list'),
		create: operation('dailyLogs.create'),
		update: operation('dailyLogs.update'),
		delete: operation('dailyLogs.delete'),
		createAndNotify: operation('dailyLogs.createAndNotify'),
	},
	dashboards: {
		get: operation('dashboards.get'),
		list: operation('dashboards.list'),
		create: operation('dashboards.create'),
		update: operation('dashboards.update'),
		delete: operation('dashboards.delete'),
	},
	dataViews: {
		get: operation('dataViews.get'),
		list: operation('dataViews.list'),
		create: operation('dataViews.create'),
		update: operation('dataViews.update'),
		delete: operation('dataViews.delete'),
	},
	documents: {
		get: operation('documents.get'),
		list: operation('documents.list'),
		create: operation('documents.create'),
		update: operation('documents.update'),
		delete: operation('documents.delete'),
		send: operation('documents.send'),
		addReference: operation('documents.addReference'),
		removeReference: operation('documents.removeReference'),
	},
	documentPayments: {
		get: operation('documentPayments.get'),
		list: operation('documentPayments.list'),
		create: operation('documentPayments.create'),
		update: operation('documentPayments.update'),
		delete: operation('documentPayments.delete'),
	},
	documentRecipients: {
		get: operation('documentRecipients.get'),
		list: operation('documentRecipients.list'),
		create: operation('documentRecipients.create'),
		update: operation('documentRecipients.update'),
		delete: operation('documentRecipients.delete'),
	},
	documentTemplates: {
		get: operation('documentTemplates.get'),
		list: operation('documentTemplates.list'),
		create: operation('documentTemplates.create'),
		update: operation('documentTemplates.update'),
		delete: operation('documentTemplates.delete'),
	},
	events: { get: operation('events.get'), list: operation('events.list') },
	files: {
		get: operation('files.get'),
		create: operation('files.create'),
		update: operation('files.update'),
		delete: operation('files.delete'),
		upload: operation('files.upload'),
		download: operation('files.download'),
	},
	fileTags: {
		get: operation('fileTags.get'),
		list: operation('fileTags.list'),
		create: operation('fileTags.create'),
		update: operation('fileTags.update'),
		delete: operation('fileTags.delete'),
	},
	forms: {
		get: operation('forms.get'),
		list: operation('forms.list'),
		create: operation('forms.create'),
		update: operation('forms.update'),
		delete: operation('forms.delete'),
		setRoles: operation('forms.setRoles'),
	},
	formSubmissions: {
		get: operation('formSubmissions.get'),
		list: operation('formSubmissions.list'),
		create: operation('formSubmissions.create'),
		request: operation('formSubmissions.request'),
		update: operation('formSubmissions.update'),
		delete: operation('formSubmissions.delete'),
	},
	jobs: {
		get: operation('jobs.get'),
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		update: operation('jobs.update'),
		delete: operation('jobs.delete'),
		replaceBudget: operation('jobs.replaceBudget'),
		setSchedulePublished: operation('jobs.setSchedulePublished'),
		renameArea: operation('jobs.renameArea'),
		deleteArea: operation('jobs.deleteArea'),
		renameFolder: operation('jobs.renameFolder'),
		updateContactVisibility: operation('jobs.updateContactVisibility'),
	},
	locations: {
		get: operation('locations.get'),
		list: operation('locations.list'),
		create: operation('locations.create'),
		update: operation('locations.update'),
		delete: operation('locations.delete'),
	},
	members: {
		get: operation('members.get'),
		list: operation('members.list'),
		update: operation('members.update'),
	},
	organizations: { get: operation('organizations.get') },
	payments: {
		get: operation('payments.get'),
		list: operation('payments.list'),
		create: operation('payments.create'),
		update: operation('payments.update'),
		delete: operation('payments.delete'),
		closeNegativePayable: operation('payments.closeNegativePayable'),
	},
	plans: {
		get: operation('plans.get'),
		list: operation('plans.list'),
		create: operation('plans.create'),
		update: operation('plans.update'),
		delete: operation('plans.delete'),
	},
	roles: {
		get: operation('roles.get'),
		list: operation('roles.list'),
		create: operation('roles.create'),
		update: operation('roles.update'),
		delete: operation('roles.delete'),
	},
	tasks: {
		get: operation('tasks.get'),
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		createAndNotify: operation('tasks.createAndNotify'),
		updateAndNotify: operation('tasks.updateAndNotify'),
		replaceSubtasks: operation('tasks.replaceSubtasks'),
		createFromBudget: operation('tasks.createFromBudget'),
		notifyAssignees: operation('tasks.notifyAssignees'),
	},
	taskAssignments: {
		get: operation('taskAssignments.get'),
		list: operation('taskAssignments.list'),
		update: operation('taskAssignments.update'),
	},
	taskTemplates: {
		get: operation('taskTemplates.get'),
		list: operation('taskTemplates.list'),
		create: operation('taskTemplates.create'),
		update: operation('taskTemplates.update'),
		delete: operation('taskTemplates.delete'),
		copyToTarget: operation('taskTemplates.copyToTarget'),
		copyToTargetAndNotify: operation('taskTemplates.copyToTargetAndNotify'),
	},
	taskTypes: {
		get: operation('taskTypes.get'),
		listMappings: operation('taskTypes.listMappings'),
		list: operation('taskTypes.list'),
		create: operation('taskTypes.create'),
		update: operation('taskTypes.update'),
		delete: operation('taskTypes.delete'),
		addMapping: operation('taskTypes.addMapping'),
		removeMapping: operation('taskTypes.removeMapping'),
	},
	timeEntries: {
		get: operation('timeEntries.get'),
		list: operation('timeEntries.list'),
		create: operation('timeEntries.create'),
		update: operation('timeEntries.update'),
		delete: operation('timeEntries.delete'),
	},
	units: {
		get: operation('units.get'),
		listMappings: operation('units.listMappings'),
		list: operation('units.list'),
		create: operation('units.create'),
		update: operation('units.update'),
		delete: operation('units.delete'),
		addMapping: operation('units.addMapping'),
		removeMapping: operation('units.removeMapping'),
	},
	users: { get: operation('users.get') },
	webForms: {
		get: operation('webForms.get'),
		list: operation('webForms.list'),
		createForCustomers: operation('webForms.createForCustomers'),
		createForVendors: operation('webForms.createForVendors'),
		update: operation('webForms.update'),
		delete: operation('webForms.delete'),
	},
	webhooks: {
		get: operation('webhooks.get'),
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
	},
	workflows: {
		get: operation('workflows.get'),
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		update: operation('workflows.update'),
		delete: operation('workflows.delete'),
	},
	workflowRuns: {
		get: operation('workflowRuns.get'),
		list: operation('workflowRuns.list'),
		create: operation('workflowRuns.create'),
		rerun: operation('workflowRuns.rerun'),
		cancel: operation('workflowRuns.cancel'),
	},
	access: {
		list: operation('access.list'),
		create: operation('access.create'),
		delete: operation('access.delete'),
		sendNotification: operation('access.sendNotification'),
	},
	selections: {
		list: operation('selections.list'),
		create: operation('selections.create'),
		update: operation('selections.update'),
		delete: operation('selections.delete'),
	},
	planTasks: {
		list: operation('planTasks.list'),
		create: operation('planTasks.create'),
		update: operation('planTasks.update'),
		delete: operation('planTasks.delete'),
	},
	userCertifications: { list: operation('userCertifications.list') },
	formFields: { list: operation('formFields.list') },
	formReviewerAssignments: { list: operation('formReviewerAssignments.list') },
	formSubmitterAssignments: {
		list: operation('formSubmitterAssignments.list'),
	},
	pdfs: { create: operation('pdfs.create') },
	queries: { read: operation('queries.read') },
	help: { search: operation('help.search'), get: operation('help.get') },
} as const;
