import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { DayliteContext } from '../index';
import {
	downloadFile,
	fileMeta,
	fileSchemas,
	getBody,
	getPicture,
	setBody,
	setPicture,
	uploadFile,
} from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	dayliteEndpointInputSchemas as inputs,
	dayliteEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<DayliteContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Daylite ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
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
					? 'Invalid or empty Daylite ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Daylite accepted ' + id + ', but its reply was unexpected at ') +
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

const account = { get: operation('account.get') };
const contacts = {
	list: operation('contacts.list'),
	get: operation('contacts.get'),
	search: operation('contacts.search'),
	create: operation('contacts.create'),
	update: operation('contacts.update'),
	delete: operation('contacts.delete'),
};
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
	search: operation('companies.search'),
	create: operation('companies.create'),
	update: operation('companies.update'),
	delete: operation('companies.delete'),
};
const opportunities = {
	list: operation('opportunities.list'),
	get: operation('opportunities.get'),
	search: operation('opportunities.search'),
	create: operation('opportunities.create'),
	update: operation('opportunities.update'),
	delete: operation('opportunities.delete'),
};
const projects = {
	list: operation('projects.list'),
	get: operation('projects.get'),
	search: operation('projects.search'),
	create: operation('projects.create'),
	update: operation('projects.update'),
	delete: operation('projects.delete'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	search: operation('tasks.search'),
	create: operation('tasks.create'),
	update: operation('tasks.update'),
	delete: operation('tasks.delete'),
	changeSubtasks: operation('tasks.changeSubtasks'),
};
const appointments = {
	list: operation('appointments.list'),
	get: operation('appointments.get'),
	search: operation('appointments.search'),
	create: operation('appointments.create'),
	update: operation('appointments.update'),
	delete: operation('appointments.delete'),
	changeInvitations: operation('appointments.changeInvitations'),
};
const notes = {
	list: operation('notes.list'),
	get: operation('notes.get'),
	search: operation('notes.search'),
	create: operation('notes.create'),
	update: operation('notes.update'),
	delete: operation('notes.delete'),
};
const groups = {
	list: operation('groups.list'),
	get: operation('groups.get'),
	search: operation('groups.search'),
	create: operation('groups.create'),
	update: operation('groups.update'),
	delete: operation('groups.delete'),
	changeSubgroups: operation('groups.changeSubgroups'),
};
const forms = {
	list: operation('forms.list'),
	get: operation('forms.get'),
	search: operation('forms.search'),
	create: operation('forms.create'),
	update: operation('forms.update'),
	delete: operation('forms.delete'),
};
const files = {
	list: operation('files.list'),
	get: operation('files.get'),
	search: operation('files.search'),
	update: operation('files.update'),
	delete: operation('files.delete'),
	upload: uploadFile,
	download: downloadFile,
};
const emails = {
	list: operation('emails.list'),
	get: operation('emails.get'),
	search: operation('emails.search'),
	create: operation('emails.create'),
	update: operation('emails.update'),
	delete: operation('emails.delete'),
	searchBodies: operation('emails.searchBodies'),
	getTotals: operation('emails.getTotals'),
	getBody: getBody,
	setBody: setBody,
};
const records = {
	count: operation('records.count'),
	listEmails: operation('records.listEmails'),
	setOwner: operation('records.setOwner'),
};
const trash = {
	list: operation('trash.list'),
	get: operation('trash.get'),
	restore: operation('trash.restore'),
};
const extraFields = {
	list: operation('extraFields.list'),
	rename: operation('extraFields.rename'),
};
const images = {
	delete: operation('images.delete'),
	get: getPicture,
	set: setPicture,
};
const roles = {
	list: operation('roles.list'),
	get: operation('roles.get'),
	search: operation('roles.search'),
	create: operation('roles.create'),
	update: operation('roles.update'),
	delete: operation('roles.delete'),
};
const roleTypes = {
	list: operation('roleTypes.list'),
	get: operation('roleTypes.get'),
	search: operation('roleTypes.search'),
	create: operation('roleTypes.create'),
	update: operation('roleTypes.update'),
	delete: operation('roleTypes.delete'),
};
const relationships = {
	list: operation('relationships.list'),
	get: operation('relationships.get'),
	search: operation('relationships.search'),
	create: operation('relationships.create'),
	update: operation('relationships.update'),
	delete: operation('relationships.delete'),
};
const relationshipTypes = {
	list: operation('relationshipTypes.list'),
	get: operation('relationshipTypes.get'),
	search: operation('relationshipTypes.search'),
	create: operation('relationshipTypes.create'),
	update: operation('relationshipTypes.update'),
};
const resources = {
	list: operation('resources.list'),
	get: operation('resources.get'),
	search: operation('resources.search'),
	create: operation('resources.create'),
	update: operation('resources.update'),
	delete: operation('resources.delete'),
};
const formDefinitions = {
	list: operation('formDefinitions.list'),
	get: operation('formDefinitions.get'),
	create: operation('formDefinitions.create'),
	update: operation('formDefinitions.update'),
	delete: operation('formDefinitions.delete'),
	removeFields: operation('formDefinitions.removeFields'),
};
const users = {
	list: operation('users.list'),
	get: operation('users.get'),
	search: operation('users.search'),
};
const teams = { list: operation('teams.list'), get: operation('teams.get') };
const pipelines = {
	list: operation('pipelines.list'),
	get: operation('pipelines.get'),
};
const pipelineStages = {
	list: operation('pipelineStages.list'),
	get: operation('pipelineStages.get'),
};
const categories = {
	list: operation('categories.list'),
	get: operation('categories.get'),
	delete: operation('categories.delete'),
};
const keywords = {
	list: operation('keywords.list'),
	get: operation('keywords.get'),
	delete: operation('keywords.delete'),
};
const labels = { list: operation('labels.list') };
const companyTypes = { list: operation('companyTypes.list') };
const industries = { list: operation('industries.list') };
const regions = { list: operation('regions.list') };
const opportunityTypes = { list: operation('opportunityTypes.list') };
const webhookSubscriptions = {
	list: operation('webhookSubscriptions.list'),
	get: operation('webhookSubscriptions.get'),
	create: operation('webhookSubscriptions.create'),
	delete: operation('webhookSubscriptions.delete'),
};

export const endpoints = {
	account,
	contacts,
	companies,
	opportunities,
	projects,
	tasks,
	appointments,
	notes,
	groups,
	forms,
	files,
	emails,
	records,
	trash,
	extraFields,
	images,
	roles,
	roleTypes,
	relationships,
	relationshipTypes,
	resources,
	formDefinitions,
	users,
	teams,
	pipelines,
	pipelineStages,
	categories,
	keywords,
	labels,
	companyTypes,
	industries,
	regions,
	opportunityTypes,
	webhookSubscriptions,
};
