import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SafetycultureContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	safetycultureEndpointInputSchemas as inputs,
	safetycultureEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SafetycultureContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Mitti (SafetyCulture) ' +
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
					? 'Invalid or empty Mitti (SafetyCulture) ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Mitti (SafetyCulture) accepted ' +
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

const inspections = {
	search: operation('inspections.search'),
	getDetails: operation('inspections.getDetails'),
	getAnswers: operation('inspections.getAnswers'),
	getLegacy: operation('inspections.getLegacy'),
	start: operation('inspections.start'),
	setAnswers: operation('inspections.setAnswers'),
	clone: operation('inspections.clone'),
	complete: operation('inspections.complete'),
	setSite: operation('inspections.setSite'),
	setOwner: operation('inspections.setOwner'),
	archive: operation('inspections.archive'),
	restore: operation('inspections.restore'),
	delete: operation('inspections.delete'),
	getAccess: operation('inspections.getAccess'),
	setAccess: operation('inspections.setAccess'),
	share: operation('inspections.share'),
	removeAccess: operation('inspections.removeAccess'),
	getAppLink: operation('inspections.getAppLink'),
	revealReportLink: operation('inspections.revealReportLink'),
	deleteReportLink: operation('inspections.deleteReportLink'),
	export: operation('inspections.export'),
};
const media = { getDownload: operation('media.getDownload') };
const templates = {
	search: operation('templates.search'),
	get: operation('templates.get'),
	archive: operation('templates.archive'),
	restore: operation('templates.restore'),
	delete: operation('templates.delete'),
};
const actions = {
	list: operation('actions.list'),
	get: operation('actions.get'),
	create: operation('actions.create'),
	createAndNotify: operation('actions.createAndNotify'),
	setTitle: operation('actions.setTitle'),
	setDescription: operation('actions.setDescription'),
	setStatus: operation('actions.setStatus'),
	setPriority: operation('actions.setPriority'),
	setDueDate: operation('actions.setDueDate'),
	setAssignees: operation('actions.setAssignees'),
	setSite: operation('actions.setSite'),
	setAsset: operation('actions.setAsset'),
	setLabels: operation('actions.setLabels'),
	listLabels: operation('actions.listLabels'),
	listTypes: operation('actions.listTypes'),
	createLink: operation('actions.createLink'),
	deleteLink: operation('actions.deleteLink'),
	deleteMany: operation('actions.deleteMany'),
};
const issues = {
	list: operation('issues.list'),
	get: operation('issues.get'),
	getAnswers: operation('issues.getAnswers'),
	listCategories: operation('issues.listCategories'),
	create: operation('issues.create'),
	setTitle: operation('issues.setTitle'),
	setDescription: operation('issues.setDescription'),
	setStatus: operation('issues.setStatus'),
	setPriority: operation('issues.setPriority'),
	setDueDate: operation('issues.setDueDate'),
	setCategory: operation('issues.setCategory'),
	setSite: operation('issues.setSite'),
	addAssignee: operation('issues.addAssignee'),
	removeAssignee: operation('issues.removeAssignee'),
	createReportLink: operation('issues.createReportLink'),
	deleteMany: operation('issues.deleteMany'),
};
const timeline = {
	list: operation('timeline.list'),
	addComment: operation('timeline.addComment'),
};
const assets = {
	list: operation('assets.list'),
	get: operation('assets.get'),
	getByCode: operation('assets.getByCode'),
	create: operation('assets.create'),
	setFields: operation('assets.setFields'),
	move: operation('assets.move'),
	detach: operation('assets.detach'),
	archive: operation('assets.archive'),
	restore: operation('assets.restore'),
	delete: operation('assets.delete'),
	listTypes: operation('assets.listTypes'),
	listFields: operation('assets.listFields'),
};
const maintenance = {
	list: operation('maintenance.list'),
	listPrograms: operation('maintenance.listPrograms'),
	listHistory: operation('maintenance.listHistory'),
};
const schedules = {
	get: operation('schedules.get'),
	listOccurrences: operation('schedules.listOccurrences'),
	create: operation('schedules.create'),
	setAssignees: operation('schedules.setAssignees'),
	setRecurrence: operation('schedules.setRecurrence'),
	pause: operation('schedules.pause'),
	resume: operation('schedules.resume'),
	end: operation('schedules.end'),
	delete: operation('schedules.delete'),
};
const users = {
	list: operation('users.list'),
	getAttributes: operation('users.getAttributes'),
	save: operation('users.save'),
};
const permissionSets = {
	list: operation('permissionSets.list'),
	assign: operation('permissionSets.assign'),
};
const groups = {
	list: operation('groups.list'),
	create: operation('groups.create'),
	listUsers: operation('groups.listUsers'),
	addUser: operation('groups.addUser'),
	removeUser: operation('groups.removeUser'),
};
const sites = {
	list: operation('sites.list'),
	get: operation('sites.get'),
	listUsers: operation('sites.listUsers'),
	create: operation('sites.create'),
	rename: operation('sites.rename'),
	move: operation('sites.move'),
	search: operation('sites.search'),
	addUsers: operation('sites.addUsers'),
	removeUsers: operation('sites.removeUsers'),
	delete: operation('sites.delete'),
};
const investigations = {
	list: operation('investigations.list'),
	get: operation('investigations.get'),
	listActions: operation('investigations.listActions'),
	listIssues: operation('investigations.listIssues'),
	listCategories: operation('investigations.listCategories'),
	create: operation('investigations.create'),
	delete: operation('investigations.delete'),
};
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
};
const documents = { search: operation('documents.search') };
const headsUps = {
	list: operation('headsUps.list'),
	listUsers: operation('headsUps.listUsers'),
};
const training = {
	listCourses: operation('training.listCourses'),
	listEnrollments: operation('training.listEnrollments'),
	listProgress: operation('training.listProgress'),
	setAssignments: operation('training.setAssignments'),
};
const responseSets = {
	list: operation('responseSets.list'),
	get: operation('responseSets.get'),
	addResponse: operation('responseSets.addResponse'),
	deleteResponse: operation('responseSets.deleteResponse'),
};
const webhookEndpoints = {
	list: operation('webhookEndpoints.list'),
	create: operation('webhookEndpoints.create'),
	delete: operation('webhookEndpoints.delete'),
};

export const endpoints = {
	inspections,
	media,
	templates,
	actions,
	issues,
	timeline,
	assets,
	maintenance,
	schedules,
	users,
	permissionSets,
	groups,
	sites,
	investigations,
	companies,
	documents,
	headsUps,
	training,
	responseSets,
	webhookEndpoints,
};
