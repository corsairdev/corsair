import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { LeadsimpleContext } from '../index';
import { fileMeta, fileSchemas, uploadFile } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	leadsimpleEndpointInputSchemas as inputs,
	leadsimpleEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<LeadsimpleContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid LeadSimple ' +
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
					? 'Invalid or empty LeadSimple ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'LeadSimple accepted ' +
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
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

const account = {
	get: operation('account.get'),
	getUser: operation('account.getUser'),
};
const accounts = {
	list: operation('accounts.list'),
	get: operation('accounts.get'),
};
const users = { list: operation('users.list') };
const deals = {
	list: operation('deals.list'),
	get: operation('deals.get'),
	create: operation('deals.create'),
	createWithTextConsent: operation('deals.createWithTextConsent'),
	update: operation('deals.update'),
	move: operation('deals.move'),
	listStageChanges: operation('deals.listStageChanges'),
	listAllStageChanges: operation('deals.listAllStageChanges'),
};
const contacts = {
	list: operation('contacts.list'),
	create: operation('contacts.create'),
	update: operation('contacts.update'),
};
const pipelines = {
	list: operation('pipelines.list'),
	get: operation('pipelines.get'),
	listDeals: operation('pipelines.listDeals'),
	listStages: operation('pipelines.listStages'),
	getStage: operation('pipelines.getStage'),
	listSteps: operation('pipelines.listSteps'),
	listSources: operation('pipelines.listSources'),
	listCustomFields: operation('pipelines.listCustomFields'),
	listUsers: operation('pipelines.listUsers'),
};
const processTypes = {
	list: operation('processTypes.list'),
	get: operation('processTypes.get'),
	listProcesses: operation('processTypes.listProcesses'),
	listStages: operation('processTypes.listStages'),
	getStage: operation('processTypes.getStage'),
	listSteps: operation('processTypes.listSteps'),
	listAssigneeRoles: operation('processTypes.listAssigneeRoles'),
	listContactRoles: operation('processTypes.listContactRoles'),
	listCustomFields: operation('processTypes.listCustomFields'),
	listUsers: operation('processTypes.listUsers'),
};
const processes = {
	list: operation('processes.list'),
	get: operation('processes.get'),
	create: operation('processes.create'),
	update: operation('processes.update'),
	move: operation('processes.move'),
};
const properties = {
	list: operation('properties.list'),
	get: operation('properties.get'),
	update: operation('properties.update'),
	listUnits: operation('properties.listUnits'),
	updateUnit: operation('properties.updateUnit'),
};
const propertyGroups = { list: operation('propertyGroups.list') };
const conversations = {
	list: operation('conversations.list'),
	listTags: operation('conversations.listTags'),
	update: operation('conversations.update'),
	tag: operation('conversations.tag'),
};
const calls = {
	list: operation('calls.list'),
	log: operation('calls.log'),
	update: operation('calls.update'),
};
const textMessages = {
	list: operation('textMessages.list'),
	get: operation('textMessages.get'),
	create: operation('textMessages.create'),
	update: operation('textMessages.update'),
};
const notes = { create: operation('notes.create') };
const tasks = { list: operation('tasks.list') };
const customFields = {
	list: operation('customFields.list'),
	create: operation('customFields.create'),
};
const reports = {
	dealAging: operation('reports.dealAging'),
	dealCost: operation('reports.dealCost'),
	dealCostByMonth: operation('reports.dealCostByMonth'),
	dealPersistence: operation('reports.dealPersistence'),
	dealStatus: operation('reports.dealStatus'),
	dealTimeToClose: operation('reports.dealTimeToClose'),
	dealTimeToContact: operation('reports.dealTimeToContact'),
};
const webhookSubscriptions = {
	list: operation('webhookSubscriptions.list'),
	get: operation('webhookSubscriptions.get'),
	create: operation('webhookSubscriptions.create'),
	update: operation('webhookSubscriptions.update'),
	delete: operation('webhookSubscriptions.delete'),
};
const files = { upload: uploadFile };

export const endpoints = {
	account,
	accounts,
	users,
	deals,
	contacts,
	pipelines,
	processTypes,
	processes,
	properties,
	propertyGroups,
	conversations,
	calls,
	textMessages,
	notes,
	tasks,
	customFields,
	reports,
	webhookSubscriptions,
	files,
};
