import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { WorkfrontContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	workfrontEndpointInputSchemas as inputs,
	workfrontEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<WorkfrontContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Adobe Workfront ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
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
					? 'Invalid or empty Adobe Workfront ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Adobe Workfront accepted ' +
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

const projects = {
	list: operation('projects.list'),
	get: operation('projects.get'),
	count: operation('projects.count'),
	create: operation('projects.create'),
	update: operation('projects.update'),
	delete: operation('projects.delete'),
	copy: operation('projects.copy'),
	attachTemplate: operation('projects.attachTemplate'),
	recalculateTimeline: operation('projects.recalculateTimeline'),
	recalculateFinance: operation('projects.recalculateFinance'),
	approve: operation('projects.approve'),
	reject: operation('projects.reject'),
	recallApproval: operation('projects.recallApproval'),
	share: operation('projects.share'),
	unshare: operation('projects.unshare'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	count: operation('tasks.count'),
	create: operation('tasks.create'),
	update: operation('tasks.update'),
	delete: operation('tasks.delete'),
	assign: operation('tasks.assign'),
	unassign: operation('tasks.unassign'),
	markDone: operation('tasks.markDone'),
	markNotDone: operation('tasks.markNotDone'),
	acceptWork: operation('tasks.acceptWork'),
	replyToAssignment: operation('tasks.replyToAssignment'),
	move: operation('tasks.move'),
	copyMany: operation('tasks.copyMany'),
	approve: operation('tasks.approve'),
	reject: operation('tasks.reject'),
	recallApproval: operation('tasks.recallApproval'),
	share: operation('tasks.share'),
	unshare: operation('tasks.unshare'),
	summarize: operation('tasks.summarize'),
};
const issues = {
	list: operation('issues.list'),
	get: operation('issues.get'),
	count: operation('issues.count'),
	create: operation('issues.create'),
	update: operation('issues.update'),
	delete: operation('issues.delete'),
	assign: operation('issues.assign'),
	unassign: operation('issues.unassign'),
	markDone: operation('issues.markDone'),
	markNotDone: operation('issues.markNotDone'),
	acceptWork: operation('issues.acceptWork'),
	replyToAssignment: operation('issues.replyToAssignment'),
	move: operation('issues.move'),
	copy: operation('issues.copy'),
	approve: operation('issues.approve'),
	reject: operation('issues.reject'),
	recallApproval: operation('issues.recallApproval'),
	share: operation('issues.share'),
	unshare: operation('issues.unshare'),
	convertToTask: operation('issues.convertToTask'),
	convertToProject: operation('issues.convertToProject'),
};
const assignments = {
	list: operation('assignments.list'),
	get: operation('assignments.get'),
	create: operation('assignments.create'),
	update: operation('assignments.update'),
	delete: operation('assignments.delete'),
};
const comments = {
	list: operation('comments.list'),
	get: operation('comments.get'),
	create: operation('comments.create'),
	update: operation('comments.update'),
	delete: operation('comments.delete'),
	like: operation('comments.like'),
	unlike: operation('comments.unlike'),
};
const hours = {
	list: operation('hours.list'),
	get: operation('hours.get'),
	count: operation('hours.count'),
	create: operation('hours.create'),
	update: operation('hours.update'),
	delete: operation('hours.delete'),
	approve: operation('hours.approve'),
	unapprove: operation('hours.unapprove'),
	summarize: operation('hours.summarize'),
	listTypes: operation('hours.listTypes'),
};
const timesheets = {
	list: operation('timesheets.list'),
	get: operation('timesheets.get'),
	update: operation('timesheets.update'),
};
const expenses = {
	summarize: operation('expenses.summarize'),
	list: operation('expenses.list'),
	get: operation('expenses.get'),
	create: operation('expenses.create'),
	update: operation('expenses.update'),
	delete: operation('expenses.delete'),
	listTypes: operation('expenses.listTypes'),
};
const documents = {
	uploadFile: operation('documents.uploadFile'),
	list: operation('documents.list'),
	get: operation('documents.get'),
	update: operation('documents.update'),
	delete: operation('documents.delete'),
	create: operation('documents.create'),
	addVersion: operation('documents.addVersion'),
	listVersions: operation('documents.listVersions'),
	moveToFolder: operation('documents.moveToFolder'),
	checkOut: operation('documents.checkOut'),
	checkIn: operation('documents.checkIn'),
};
const documentFolders = {
	list: operation('documentFolders.list'),
	get: operation('documentFolders.get'),
	create: operation('documentFolders.create'),
	update: operation('documentFolders.update'),
	delete: operation('documentFolders.delete'),
};
const portfolios = {
	list: operation('portfolios.list'),
	get: operation('portfolios.get'),
	create: operation('portfolios.create'),
	update: operation('portfolios.update'),
	delete: operation('portfolios.delete'),
};
const programs = {
	list: operation('programs.list'),
	get: operation('programs.get'),
	create: operation('programs.create'),
	update: operation('programs.update'),
	delete: operation('programs.delete'),
};
const templates = {
	list: operation('templates.list'),
	get: operation('templates.get'),
};
const milestonePaths = {
	list: operation('milestonePaths.list'),
	get: operation('milestonePaths.get'),
};
const risks = {
	list: operation('risks.list'),
	get: operation('risks.get'),
	create: operation('risks.create'),
	update: operation('risks.update'),
	delete: operation('risks.delete'),
};
const baselines = {
	list: operation('baselines.list'),
	create: operation('baselines.create'),
};
const iterations = {
	list: operation('iterations.list'),
	get: operation('iterations.get'),
	create: operation('iterations.create'),
	update: operation('iterations.update'),
	delete: operation('iterations.delete'),
	addStories: operation('iterations.addStories'),
	addIssues: operation('iterations.addIssues'),
};
const users = {
	list: operation('users.list'),
	get: operation('users.get'),
	getMe: operation('users.getMe'),
	update: operation('users.update'),
};
const teams = {
	list: operation('teams.list'),
	get: operation('teams.get'),
	create: operation('teams.create'),
	update: operation('teams.update'),
	delete: operation('teams.delete'),
};
const groups = { list: operation('groups.list'), get: operation('groups.get') };
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
	create: operation('companies.create'),
	update: operation('companies.update'),
};
const jobRoles = {
	list: operation('jobRoles.list'),
	get: operation('jobRoles.get'),
};
const schedules = {
	list: operation('schedules.list'),
	get: operation('schedules.get'),
};
const requestQueues = {
	get: operation('requestQueues.get'),
	list: operation('requestQueues.list'),
	listTopics: operation('requestQueues.listTopics'),
};
const customForms = {
	list: operation('customForms.list'),
	get: operation('customForms.get'),
	attach: operation('customForms.attach'),
	detach: operation('customForms.detach'),
};
const customFields = {
	list: operation('customFields.list'),
	get: operation('customFields.get'),
};
const statuses = {
	listProjects: operation('statuses.listProjects'),
	listTasks: operation('statuses.listTasks'),
	listIssues: operation('statuses.listIssues'),
};
const myWork = {
	list: operation('myWork.list'),
	listRequests: operation('myWork.listRequests'),
	listTeamRequests: operation('myWork.listTeamRequests'),
	listDone: operation('myWork.listDone'),
};
const approvals = {
	listMine: operation('approvals.listMine'),
	list: operation('approvals.list'),
};
const approvalProcesses = {
	list: operation('approvalProcesses.list'),
	get: operation('approvalProcesses.get'),
};
const accessRequests = {
	list: operation('accessRequests.list'),
	grant: operation('accessRequests.grant'),
	ignore: operation('accessRequests.ignore'),
};
const followers = {
	list: operation('followers.list'),
	add: operation('followers.add'),
	remove: operation('followers.remove'),
};
const history = {
	list: operation('history.list'),
	listChanges: operation('history.listChanges'),
};
const reports = {
	list: operation('reports.list'),
	get: operation('reports.get'),
};

export const endpoints = {
	projects,
	tasks,
	issues,
	assignments,
	comments,
	hours,
	timesheets,
	expenses,
	documents,
	documentFolders,
	portfolios,
	programs,
	templates,
	milestonePaths,
	risks,
	baselines,
	iterations,
	users,
	teams,
	groups,
	companies,
	jobRoles,
	schedules,
	requestQueues,
	customForms,
	customFields,
	statuses,
	myWork,
	approvals,
	approvalProcesses,
	accessRequests,
	followers,
	history,
	reports,
};
