import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { LeadsquaredContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	leadsquaredEndpointInputSchemas as inputs,
	leadsquaredEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LeadsquaredContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid LeadSquared ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// A field that is undefined was not given, so it can't take the place of a saved or
			// a safe value. Every input schema is an object of JSON values.
			JSON.parse(JSON.stringify(input.data)) as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty LeadSquared ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'LeadSquared accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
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

const account = {
	get: operation('account.get'),
	countDueTasks: operation('account.countDueTasks'),
};
const leads = {
	search: operation('leads.search'),
	quickSearch: operation('leads.quickSearch'),
	get: operation('leads.get'),
	getByEmail: operation('leads.getByEmail'),
	getByPhone: operation('leads.getByPhone'),
	listModified: operation('leads.listModified'),
	listByIds: operation('leads.listByIds'),
	listFields: operation('leads.listFields'),
	getOwner: operation('leads.getOwner'),
	create: operation('leads.create'),
	capture: operation('leads.capture'),
	update: operation('leads.update'),
	updateSettings: operation('leads.updateSettings'),
	createMany: operation('leads.createMany'),
	updateMany: operation('leads.updateMany'),
	merge: operation('leads.merge'),
	reset: operation('leads.reset'),
	delete: operation('leads.delete'),
	markInvalid: operation('leads.markInvalid'),
	markValid: operation('leads.markValid'),
	createField: operation('leads.createField'),
	listTasks: operation('leads.listTasks'),
};
const notes = {
	list: operation('notes.list'),
	create: operation('notes.create'),
	update: operation('notes.update'),
	delete: operation('notes.delete'),
};
const lists = {
	list: operation('lists.list'),
	listLeads: operation('lists.listLeads'),
	countLeads: operation('lists.countLeads'),
	listForLead: operation('lists.listForLead'),
	hasLead: operation('lists.hasLead'),
	create: operation('lists.create'),
	addLeads: operation('lists.addLeads'),
	removeLead: operation('lists.removeLead'),
	empty: operation('lists.empty'),
};
const activities = {
	listTypes: operation('activities.listTypes'),
	getType: operation('activities.getType'),
	listForLead: operation('activities.listForLead'),
	get: operation('activities.get'),
	listByType: operation('activities.listByType'),
	listByDate: operation('activities.listByDate'),
	search: operation('activities.search'),
	listChanges: operation('activities.listChanges'),
	listAttachments: operation('activities.listAttachments'),
	create: operation('activities.create'),
	createMany: operation('activities.createMany'),
	update: operation('activities.update'),
	createType: operation('activities.createType'),
	lock: operation('activities.lock'),
	unlock: operation('activities.unlock'),
	delete: operation('activities.delete'),
	deleteMany: operation('activities.deleteMany'),
};
const opportunities = {
	listTypes: operation('opportunities.listTypes'),
	getType: operation('opportunities.getType'),
	get: operation('opportunities.get'),
	listForLead: operation('opportunities.listForLead'),
	listByLeadField: operation('opportunities.listByLeadField'),
	search: operation('opportunities.search'),
	listActivities: operation('opportunities.listActivities'),
	listTasks: operation('opportunities.listTasks'),
	listLists: operation('opportunities.listLists'),
	capture: operation('opportunities.capture'),
	update: operation('opportunities.update'),
	updateMany: operation('opportunities.updateMany'),
	delete: operation('opportunities.delete'),
};
const tasks = {
	create: operation('tasks.create'),
	createWithReminder: operation('tasks.createWithReminder'),
	update: operation('tasks.update'),
	complete: operation('tasks.complete'),
	delete: operation('tasks.delete'),
	get: operation('tasks.get'),
	list: operation('tasks.list'),
	listTypes: operation('tasks.listTypes'),
	listAppointments: operation('tasks.listAppointments'),
	listTodos: operation('tasks.listTodos'),
	listFreeSlots: operation('tasks.listFreeSlots'),
	cancelAppointments: operation('tasks.cancelAppointments'),
};
const sales = {
	create: operation('sales.create'),
	update: operation('sales.update'),
	cancel: operation('sales.cancel'),
	get: operation('sales.get'),
	listForLead: operation('sales.listForLead'),
	getSettings: operation('sales.getSettings'),
};
const products = {
	list: operation('products.list'),
	create: operation('products.create'),
	update: operation('products.update'),
	delete: operation('products.delete'),
};
const accounts = {
	search: operation('accounts.search'),
	create: operation('accounts.create'),
	update: operation('accounts.update'),
	delete: operation('accounts.delete'),
	listActivities: operation('accounts.listActivities'),
	addActivity: operation('accounts.addActivity'),
};
const users = {
	list: operation('users.list'),
	get: operation('users.get'),
	getByEmail: operation('users.getByEmail'),
	search: operation('users.search'),
	listReports: operation('users.listReports'),
	create: operation('users.create'),
	activate: operation('users.activate'),
	deactivate: operation('users.deactivate'),
	notify: operation('users.notify'),
};
const teams = { list: operation('teams.list') };
const salesGroups = {
	list: operation('salesGroups.list'),
	listUsers: operation('salesGroups.listUsers'),
};
const emails = {
	sendToLead: operation('emails.sendToLead'),
	sendCampaign: operation('emails.sendCampaign'),
	listSent: operation('emails.listSent'),
	listCampaignStats: operation('emails.listCampaignStats'),
	getTemplate: operation('emails.getTemplate'),
	createTemplate: operation('emails.createTemplate'),
};
const landingPages = { list: operation('landingPages.list') };
const webhooks = {
	list: operation('webhooks.list'),
	create: operation('webhooks.create'),
	update: operation('webhooks.update'),
	delete: operation('webhooks.delete'),
};

export const endpoints = {
	account,
	leads,
	notes,
	lists,
	activities,
	opportunities,
	tasks,
	sales,
	products,
	accounts,
	users,
	teams,
	salesGroups,
	emails,
	landingPages,
	webhooks,
};
