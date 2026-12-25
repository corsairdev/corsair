import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ProductiveContext } from '../index';
import { routes } from './routes';
import {
	productiveEndpointInputSchemas as inputs,
	productiveEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return place([...(issue?.path ?? []), ...extra])
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['custom_fields', 'filter']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return end < 0 ? path : path.slice(0, end + 1);
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ProductiveContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid Productive ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Productive ' + id + ' response.'
					: 'Productive accepted ' +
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
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		remove: operation('projects.remove'),
		archive: operation('projects.archive'),
		restore: operation('projects.restore'),
		changeWorkflow: operation('projects.changeWorkflow'),
		copy: operation('projects.copy'),
		subscribe: operation('projects.subscribe'),
		unsubscribe: operation('projects.unsubscribe'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		remove: operation('tasks.remove'),
		move: operation('tasks.move'),
		setPrivacy: operation('tasks.setPrivacy'),
		reposition: operation('tasks.reposition'),
		moveDependent: operation('tasks.moveDependent'),
		copy: operation('tasks.copy'),
	},
	taskLists: {
		list: operation('taskLists.list'),
		get: operation('taskLists.get'),
		create: operation('taskLists.create'),
		update: operation('taskLists.update'),
		archive: operation('taskLists.archive'),
		restore: operation('taskLists.restore'),
		reposition: operation('taskLists.reposition'),
		move: operation('taskLists.move'),
		copy: operation('taskLists.copy'),
	},
	folders: {
		list: operation('folders.list'),
		get: operation('folders.get'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		archive: operation('folders.archive'),
		restore: operation('folders.restore'),
		setVisibility: operation('folders.setVisibility'),
		reposition: operation('folders.reposition'),
		move: operation('folders.move'),
	},
	taskDependencies: {
		list: operation('taskDependencies.list'),
		get: operation('taskDependencies.get'),
		create: operation('taskDependencies.create'),
		update: operation('taskDependencies.update'),
		remove: operation('taskDependencies.remove'),
	},
	todos: {
		list: operation('todos.list'),
		get: operation('todos.get'),
		create: operation('todos.create'),
		update: operation('todos.update'),
		remove: operation('todos.remove'),
	},
	milestones: {
		list: operation('milestones.list'),
		get: operation('milestones.get'),
		create: operation('milestones.create'),
		update: operation('milestones.update'),
		remove: operation('milestones.remove'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		create: operation('workflows.create'),
		update: operation('workflows.update'),
		archive: operation('workflows.archive'),
		restore: operation('workflows.restore'),
	},
	workflowStatuses: {
		list: operation('workflowStatuses.list'),
		get: operation('workflowStatuses.get'),
		create: operation('workflowStatuses.create'),
		update: operation('workflowStatuses.update'),
		remove: operation('workflowStatuses.remove'),
	},
	comments: {
		list: operation('comments.list'),
		get: operation('comments.get'),
		create: operation('comments.create'),
		update: operation('comments.update'),
		remove: operation('comments.remove'),
		createDraft: operation('comments.createDraft'),
		addReaction: operation('comments.addReaction'),
		removeReaction: operation('comments.removeReaction'),
		pin: operation('comments.pin'),
		unpin: operation('comments.unpin'),
	},
	discussions: {
		list: operation('discussions.list'),
		get: operation('discussions.get'),
		create: operation('discussions.create'),
		update: operation('discussions.update'),
		remove: operation('discussions.remove'),
		resolve: operation('discussions.resolve'),
		reopen: operation('discussions.reopen'),
	},
	docs: {
		list: operation('docs.list'),
		get: operation('docs.get'),
		remove: operation('docs.remove'),
		appendMarkdown: operation('docs.appendMarkdown'),
		appendHtml: operation('docs.appendHtml'),
		replaceMarkdown: operation('docs.replaceMarkdown'),
		replaceHtml: operation('docs.replaceHtml'),
		createUnder: operation('docs.createUnder'),
		create: operation('docs.create'),
		copy: operation('docs.copy'),
		move: operation('docs.move'),
		publish: operation('docs.publish'),
		unpublish: operation('docs.unpublish'),
	},
	attachments: {
		list: operation('attachments.list'),
		get: operation('attachments.get'),
		remove: operation('attachments.remove'),
	},
	activities: {
		list: operation('activities.list'),
		get: operation('activities.get'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		get: operation('timeEntries.get'),
		create: operation('timeEntries.create'),
		update: operation('timeEntries.update'),
		remove: operation('timeEntries.remove'),
		approve: operation('timeEntries.approve'),
		unapprove: operation('timeEntries.unapprove'),
		reject: operation('timeEntries.reject'),
		unreject: operation('timeEntries.unreject'),
		start: operation('timeEntries.start'),
		stop: operation('timeEntries.stop'),
	},
	timers: {
		list: operation('timers.list'),
		get: operation('timers.get'),
		create: operation('timers.create'),
		stop: operation('timers.stop'),
	},
	timesheets: {
		list: operation('timesheets.list'),
		get: operation('timesheets.get'),
		create: operation('timesheets.create'),
		remove: operation('timesheets.remove'),
	},
	approvals: {
		list: operation('approvals.list'),
		get: operation('approvals.get'),
		approve: operation('approvals.approve'),
		reject: operation('approvals.reject'),
	},
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		create: operation('companies.create'),
		update: operation('companies.update'),
		archive: operation('companies.archive'),
		restore: operation('companies.restore'),
		updateBilling: operation('companies.updateBilling'),
	},
	people: {
		list: operation('people.list'),
		get: operation('people.get'),
		create: operation('people.create'),
		update: operation('people.update'),
		updateEmail: operation('people.updateEmail'),
		updateAccess: operation('people.updateAccess'),
		invite: operation('people.invite'),
		resendInvitation: operation('people.resendInvitation'),
		activate: operation('people.activate'),
		deactivate: operation('people.deactivate'),
		archive: operation('people.archive'),
		restore: operation('people.restore'),
	},
	contactEntries: {
		list: operation('contactEntries.list'),
		get: operation('contactEntries.get'),
		create: operation('contactEntries.create'),
		update: operation('contactEntries.update'),
		remove: operation('contactEntries.remove'),
		updateBilling: operation('contactEntries.updateBilling'),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		create: operation('teams.create'),
		update: operation('teams.update'),
		remove: operation('teams.remove'),
	},
	teamMemberships: {
		list: operation('teamMemberships.list'),
		get: operation('teamMemberships.get'),
		create: operation('teamMemberships.create'),
		remove: operation('teamMemberships.remove'),
	},
	memberships: {
		list: operation('memberships.list'),
		get: operation('memberships.get'),
		create: operation('memberships.create'),
		update: operation('memberships.update'),
		remove: operation('memberships.remove'),
	},
	organizationMemberships: {
		list: operation('organizationMemberships.list'),
		get: operation('organizationMemberships.get'),
	},
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
	},
	subsidiaries: {
		list: operation('subsidiaries.list'),
		get: operation('subsidiaries.get'),
	},
	roles: { list: operation('roles.list'), get: operation('roles.get') },
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		archive: operation('customFields.archive'),
	},
	customFieldOptions: {
		list: operation('customFieldOptions.list'),
		get: operation('customFieldOptions.get'),
		create: operation('customFieldOptions.create'),
		update: operation('customFieldOptions.update'),
		archive: operation('customFieldOptions.archive'),
	},
	tags: { list: operation('tags.list'), get: operation('tags.get') },
	deals: {
		list: operation('deals.list'),
		get: operation('deals.get'),
		create: operation('deals.create'),
		update: operation('deals.update'),
		remove: operation('deals.remove'),
		updateFinancials: operation('deals.updateFinancials'),
		setClientAccess: operation('deals.setClientAccess'),
		close: operation('deals.close'),
		open: operation('deals.open'),
		copy: operation('deals.copy'),
		createBudgetFromDeal: operation('deals.createBudgetFromDeal'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		get: operation('pipelines.get'),
		create: operation('pipelines.create'),
		update: operation('pipelines.update'),
	},
	dealStatuses: {
		list: operation('dealStatuses.list'),
		get: operation('dealStatuses.get'),
		create: operation('dealStatuses.create'),
		update: operation('dealStatuses.update'),
	},
	lostReasons: {
		list: operation('lostReasons.list'),
		get: operation('lostReasons.get'),
		create: operation('lostReasons.create'),
		update: operation('lostReasons.update'),
	},
	services: {
		list: operation('services.list'),
		get: operation('services.get'),
		create: operation('services.create'),
		update: operation('services.update'),
		remove: operation('services.remove'),
		move: operation('services.move'),
	},
	serviceTypes: {
		list: operation('serviceTypes.list'),
		get: operation('serviceTypes.get'),
		create: operation('serviceTypes.create'),
		update: operation('serviceTypes.update'),
		archive: operation('serviceTypes.archive'),
		restore: operation('serviceTypes.restore'),
	},
	serviceAssignments: {
		list: operation('serviceAssignments.list'),
		get: operation('serviceAssignments.get'),
		create: operation('serviceAssignments.create'),
		remove: operation('serviceAssignments.remove'),
	},
	sections: {
		list: operation('sections.list'),
		get: operation('sections.get'),
		create: operation('sections.create'),
		update: operation('sections.update'),
		remove: operation('sections.remove'),
	},
	rateCards: {
		list: operation('rateCards.list'),
		get: operation('rateCards.get'),
		create: operation('rateCards.create'),
		update: operation('rateCards.update'),
		remove: operation('rateCards.remove'),
		archive: operation('rateCards.archive'),
		restore: operation('rateCards.restore'),
	},
	prices: {
		list: operation('prices.list'),
		get: operation('prices.get'),
		create: operation('prices.create'),
		update: operation('prices.update'),
		remove: operation('prices.remove'),
	},
	proposals: {
		list: operation('proposals.list'),
		get: operation('proposals.get'),
		create: operation('proposals.create'),
		update: operation('proposals.update'),
		remove: operation('proposals.remove'),
		send: operation('proposals.send'),
		publish: operation('proposals.publish'),
		approve: operation('proposals.approve'),
		reject: operation('proposals.reject'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		create: operation('invoices.create'),
		update: operation('invoices.update'),
		remove: operation('invoices.remove'),
		finalize: operation('invoices.finalize'),
		send: operation('invoices.send'),
		createCreditNote: operation('invoices.createCreditNote'),
		copy: operation('invoices.copy'),
	},
	lineItems: {
		list: operation('lineItems.list'),
		get: operation('lineItems.get'),
		create: operation('lineItems.create'),
		update: operation('lineItems.update'),
		remove: operation('lineItems.remove'),
	},
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
		create: operation('payments.create'),
		update: operation('payments.update'),
		remove: operation('payments.remove'),
	},
	invoiceAttributions: {
		list: operation('invoiceAttributions.list'),
		get: operation('invoiceAttributions.get'),
		create: operation('invoiceAttributions.create'),
		update: operation('invoiceAttributions.update'),
		remove: operation('invoiceAttributions.remove'),
	},
	paymentReminders: {
		list: operation('paymentReminders.list'),
		get: operation('paymentReminders.get'),
		create: operation('paymentReminders.create'),
		update: operation('paymentReminders.update'),
		remove: operation('paymentReminders.remove'),
	},
	paymentReminderSequences: {
		list: operation('paymentReminderSequences.list'),
		get: operation('paymentReminderSequences.get'),
	},
	automaticInvoicingRules: {
		list: operation('automaticInvoicingRules.list'),
		get: operation('automaticInvoicingRules.get'),
		create: operation('automaticInvoicingRules.create'),
		update: operation('automaticInvoicingRules.update'),
		remove: operation('automaticInvoicingRules.remove'),
	},
	taxRates: {
		list: operation('taxRates.list'),
		get: operation('taxRates.get'),
		create: operation('taxRates.create'),
		update: operation('taxRates.update'),
		archive: operation('taxRates.archive'),
		restore: operation('taxRates.restore'),
	},
	documentTypes: {
		list: operation('documentTypes.list'),
		get: operation('documentTypes.get'),
	},
	bankAccounts: {
		list: operation('bankAccounts.list'),
		get: operation('bankAccounts.get'),
	},
	exchangeRates: { list: operation('exchangeRates.list') },
	expenses: {
		list: operation('expenses.list'),
		get: operation('expenses.get'),
		create: operation('expenses.create'),
		update: operation('expenses.update'),
		remove: operation('expenses.remove'),
		updateAmounts: operation('expenses.updateAmounts'),
		approve: operation('expenses.approve'),
		unapprove: operation('expenses.unapprove'),
		reject: operation('expenses.reject'),
		unreject: operation('expenses.unreject'),
	},
	bills: {
		list: operation('bills.list'),
		get: operation('bills.get'),
		create: operation('bills.create'),
		update: operation('bills.update'),
		remove: operation('bills.remove'),
	},
	purchaseOrders: {
		list: operation('purchaseOrders.list'),
		get: operation('purchaseOrders.get'),
		create: operation('purchaseOrders.create'),
		update: operation('purchaseOrders.update'),
		remove: operation('purchaseOrders.remove'),
		send: operation('purchaseOrders.send'),
	},
	bookings: {
		list: operation('bookings.list'),
		get: operation('bookings.get'),
		create: operation('bookings.create'),
		update: operation('bookings.update'),
		remove: operation('bookings.remove'),
	},
	resourceRequests: {
		list: operation('resourceRequests.list'),
		get: operation('resourceRequests.get'),
		create: operation('resourceRequests.create'),
		update: operation('resourceRequests.update'),
		remove: operation('resourceRequests.remove'),
		resolve: operation('resourceRequests.resolve'),
		reject: operation('resourceRequests.reject'),
		cancel: operation('resourceRequests.cancel'),
	},
	absenceTypes: {
		list: operation('absenceTypes.list'),
		get: operation('absenceTypes.get'),
	},
	entitlements: {
		list: operation('entitlements.list'),
		get: operation('entitlements.get'),
		create: operation('entitlements.create'),
		update: operation('entitlements.update'),
		remove: operation('entitlements.remove'),
	},
	jobRoles: {
		list: operation('jobRoles.list'),
		get: operation('jobRoles.get'),
	},
	holidayCalendars: {
		list: operation('holidayCalendars.list'),
		get: operation('holidayCalendars.get'),
	},
	holidays: {
		list: operation('holidays.list'),
		get: operation('holidays.get'),
		create: operation('holidays.create'),
		update: operation('holidays.update'),
		remove: operation('holidays.remove'),
	},
	salaries: {
		list: operation('salaries.list'),
		get: operation('salaries.get'),
		create: operation('salaries.create'),
		update: operation('salaries.update'),
		remove: operation('salaries.remove'),
	},
	surveys: {
		list: operation('surveys.list'),
		get: operation('surveys.get'),
		create: operation('surveys.create'),
		update: operation('surveys.update'),
		remove: operation('surveys.remove'),
		updateAccess: operation('surveys.updateAccess'),
	},
	surveyFields: {
		list: operation('surveyFields.list'),
		get: operation('surveyFields.get'),
	},
	surveyResponses: {
		list: operation('surveyResponses.list'),
		get: operation('surveyResponses.get'),
	},
	notifications: {
		list: operation('notifications.list'),
		get: operation('notifications.get'),
		markRead: operation('notifications.markRead'),
		markUnread: operation('notifications.markUnread'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		remove: operation('webhooks.remove'),
		activate: operation('webhooks.activate'),
		deactivate: operation('webhooks.deactivate'),
	},
	webhookLogs: { list: operation('webhookLogs.list') },
	reports: {
		automation: operation('reports.automation'),
		balancingHour: operation('reports.balancingHour'),
		bill: operation('reports.bill'),
		booking: operation('reports.booking'),
		budget: operation('reports.budget'),
		company: operation('reports.company'),
		dealFunnel: operation('reports.dealFunnel'),
		deal: operation('reports.deal'),
		entitlement: operation('reports.entitlement'),
		expenseLineItem: operation('reports.expenseLineItem'),
		expense: operation('reports.expense'),
		financialItem: operation('reports.financialItem'),
		invoice: operation('reports.invoice'),
		lineItem: operation('reports.lineItem'),
		page: operation('reports.page'),
		payment: operation('reports.payment'),
		payrollItem: operation('reports.payrollItem'),
		person: operation('reports.person'),
		price: operation('reports.price'),
		projectMilestone: operation('reports.projectMilestone'),
		project: operation('reports.project'),
		proposal: operation('reports.proposal'),
		purchaseOrder: operation('reports.purchaseOrder'),
		resourceRequest: operation('reports.resourceRequest'),
		salary: operation('reports.salary'),
		service: operation('reports.service'),
		survey: operation('reports.survey'),
		task: operation('reports.task'),
		timeEntry: operation('reports.timeEntry'),
		time: operation('reports.time'),
		timesheet: operation('reports.timesheet'),
	},
};
