import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { RecruiterflowContext } from '../index';

function operation<
	I extends z.ZodType,
	O extends z.ZodType,
	L extends 'read' | 'write' | 'destructive',
>(
	id: string,
	riskLevel: L,
	description: string,
	input: I,
	output: O,
	wire: (args: z.output<I>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		RecruiterflowContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success) {
			const issue = args.error.issues[0];
			throw new Error(
				'Invalid Recruiterflow ' +
					id +
					' input ' +
					String(issue?.path[0] ?? 'request') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = await send(ctx.key, id, wire(args.data));
		const parsed = output.safeParse(result);
		if (!parsed.success)
			throw new Error(
				'Unexpected Recruiterflow ' + id + ' response. Verify before retrying.',
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.int().positive();
const text = z.string().min(1);
const empty = z.strictObject({});
const byId = z.strictObject({ id });
const jobId = z.strictObject({ job_id: id });
const flag = z.union([z.literal(0), z.literal(1)]);
const page = z.strictObject({
	items_per_page: id.optional(),
	current_page: id.optional(),
});
const named = z.object({ id, name: z.string().nullish() });
const state = z.object({ id: z.int().nullish(), name: z.string().nullish() });
const prospect = z.object({
	id,
	added_time: z.string().nullish(),
	client_company_id: z.int().nullish(),
	status: state.nullish(),
});
const client = named.extend({
	company_size: z.int().nullish(),
	status: state.nullish(),
});
const job = named.extend({ is_open: z.boolean(), job_status: state.nullish() });
const user = z.object({ id, roles: z.array(named).nullish() });
const deal = named.extend({
	current_stage: state.nullish(),
	close_date: z.string().nullish(),
});
const rated = z.object({ id, rating: z.number().nullish() });
const ack = z.object({ RESULT: z.literal('SUCCESS') });
const note = z.strictObject({
	id,
	created_by: id,
	value: text,
	mentions: z.array(id).optional(),
});
const noteId = z.object({ note_id: id });
function collection<R extends z.ZodType>(row: R) {
	return z.union([
		z.array(row),
		z.object({ data: z.array(row), total_items: z.int().optional() }),
	]);
}

const operations = {
	'jobs.count': operation(
		'jobs.count',
		'read',
		'Count jobs, optionally limiting the count to open jobs.',
		z.strictObject({ only_open: flag.optional() }),
		z.object({ count: z.int().nonnegative() }),
		(a) => ({ method: 'GET', path: '/api/external/job/count', query: a }),
	),
	'jobs.list': operation(
		'jobs.list',
		'read',
		'List jobs by page and open status.',
		page.extend({ only_open: flag.optional() }),
		collection(job),
		(a) => ({ method: 'GET', path: '/api/external/job/list', query: a }),
	),
	'jobs.get': operation(
		'jobs.get',
		'read',
		'Get a job by ID.',
		jobId,
		job,
		(a) => ({ method: 'GET', path: '/api/external/job', query: a }),
	),
	'jobs.pipeline': operation(
		'jobs.pipeline',
		'read',
		'Count candidates by hiring stage.',
		jobId,
		z.object({ summary: z.array(named.extend({ count: z.int() })) }),
		(a) => ({ method: 'GET', path: '/api/external/job/pipeline', query: a }),
	),
	'candidates.list': operation(
		'candidates.list',
		'read',
		'List candidate records.',
		page,
		collection(prospect),
		(a) => ({ method: 'GET', path: '/api/external/candidate/list', query: a }),
	),
	'candidates.get': operation(
		'candidates.get',
		'read',
		'Get a candidate by ID.',
		byId,
		z.array(prospect),
		(a) => ({ method: 'GET', path: '/api/external/candidate/get', query: a }),
	),
	'clients.list': operation(
		'clients.list',
		'read',
		'List client records.',
		page,
		collection(client),
		(a) => ({ method: 'GET', path: '/api/external/client/list', query: a }),
	),
	'clients.get': operation(
		'clients.get',
		'read',
		'Get a client by ID.',
		byId,
		client,
		(a) => ({ method: 'GET', path: '/api/external/client/get', query: a }),
	),
	'contacts.list': operation(
		'contacts.list',
		'read',
		'List contact records.',
		page,
		collection(prospect),
		(a) => ({ method: 'GET', path: '/api/external/contact/list', query: a }),
	),
	'contacts.get': operation(
		'contacts.get',
		'read',
		'Get a contact by ID.',
		byId,
		prospect,
		(a) => ({ method: 'GET', path: '/api/external/contact/get', query: a }),
	),
	'candidates.rating': operation(
		'candidates.rating',
		'read',
		'Read the current candidate rating.',
		byId,
		rated,
		(a) => ({
			method: 'GET',
			path: '/api/external/candidate/rating/get',
			query: a,
		}),
	),
	'users.get': operation(
		'users.get',
		'read',
		'Get a user ID and roles.',
		byId,
		user,
		(a) => ({ method: 'GET', path: '/api/external/user/get', query: a }),
	),
	'users.list': operation(
		'users.list',
		'read',
		'List team IDs and roles.',
		empty,
		collection(user),
		(a) => ({ method: 'GET', path: '/api/external/user/list', query: a }),
	),
	'deals.list': operation(
		'deals.list',
		'read',
		'List deals for a user.',
		page.extend({ user_id: id }),
		collection(deal),
		(a) => ({ method: 'GET', path: '/api/external/deals/list', query: a }),
	),
	'deals.get': operation(
		'deals.get',
		'read',
		'Inspect a deal for a user.',
		z.strictObject({ id, user_id: id }),
		z.object({ data: deal }),
		(a) => ({ method: 'GET', path: '/api/external/deal/get', query: a }),
	),
	'jobs.departments': operation(
		'jobs.departments',
		'read',
		'List departments.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job/department/list',
			query: a,
		}),
	),
	'jobs.engagementTypes': operation(
		'jobs.engagementTypes',
		'read',
		'List engagement types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job/engagement-type/list',
			query: a,
		}),
	),
	'jobs.salaryFrequencies': operation(
		'jobs.salaryFrequencies',
		'read',
		'List salary frequencies.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job/salary-frequency/list',
			query: a,
		}),
	),
	'jobs.visibilityOptions': operation(
		'jobs.visibilityOptions',
		'read',
		'List job visibility options.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job/visibility/list',
			query: a,
		}),
	),
	'jobs.statuses': operation(
		'jobs.statuses',
		'read',
		'List job statuses.',
		empty,
		collection(named),
		(a) => ({ method: 'GET', path: '/api/external/job-status/list', query: a }),
	),
	'jobs.remoteStatuses': operation(
		'jobs.remoteStatuses',
		'read',
		'List remote work options.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job-remote-status/list',
			query: a,
		}),
	),
	'jobs.templates': operation(
		'jobs.templates',
		'read',
		'List job templates.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job-template/list',
			query: a,
		}),
	),
	'clients.statuses': operation(
		'clients.statuses',
		'read',
		'List client statuses.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/client/status/list',
			query: a,
		}),
	),
	'clients.sizes': operation(
		'clients.sizes',
		'read',
		'List company sizes.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/company-size/list',
			query: a,
		}),
	),
	'contacts.statuses': operation(
		'contacts.statuses',
		'read',
		'List contact statuses.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/contact/status/list',
			query: a,
		}),
	),
	'campaigns.statuses': operation(
		'campaigns.statuses',
		'read',
		'List campaign statuses.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/campaign/status/list',
			query: a,
		}),
	),
	'locations.list': operation(
		'locations.list',
		'read',
		'List locations.',
		empty,
		collection(named),
		(a) => ({ method: 'GET', path: '/api/external/location/list', query: a }),
	),
	'industries.list': operation(
		'industries.list',
		'read',
		'List industries.',
		empty,
		collection(named),
		(a) => ({ method: 'GET', path: '/api/external/industry/list', query: a }),
	),
	'jobs.employmentTypes': operation(
		'jobs.employmentTypes',
		'read',
		'List employment types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/organization/employment-type/list',
			query: a,
		}),
	),
	'tags.list': operation(
		'tags.list',
		'read',
		'List tags.',
		page,
		collection(named),
		(a) => ({ method: 'GET', path: '/api/external/tags/list', query: a }),
	),
	'campaigns.list': operation(
		'campaigns.list',
		'read',
		'List campaigns.',
		page,
		collection(named),
		(a) => ({ method: 'GET', path: '/api/external/campaign/list', query: a }),
	),
	'candidates.activityTypes': operation(
		'candidates.activityTypes',
		'read',
		'List candidate activity types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/candidate/activity-type/list',
			query: a,
		}),
	),
	'clients.activityTypes': operation(
		'clients.activityTypes',
		'read',
		'List client activity types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/client/activity-type/list',
			query: a,
		}),
	),
	'contacts.activityTypes': operation(
		'contacts.activityTypes',
		'read',
		'List contact activity types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/contact/activity-type/list',
			query: a,
		}),
	),
	'jobs.activityTypes': operation(
		'jobs.activityTypes',
		'read',
		'List job activity types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/job/activity-type/list',
			query: a,
		}),
	),
	'deals.activityTypes': operation(
		'deals.activityTypes',
		'read',
		'List deal activity types.',
		empty,
		collection(named),
		(a) => ({
			method: 'GET',
			path: '/api/external/deal/activity-type/list',
			query: a,
		}),
	),
	'candidates.addToJob': operation(
		'candidates.addToJob',
		'destructive',
		'Add a candidate to a job. Applied status can trigger welcome mail.',
		z.strictObject({ id, job_id: id, applied: flag.optional() }),
		ack,
		(a) => ({
			method: 'POST',
			path: '/api/external/candidate/add-to-job',
			body: a,
		}),
	),
	'candidates.moveToStage': operation(
		'candidates.moveToStage',
		'destructive',
		'Move a candidate to a stage by ID. Stage changes may trigger automations.',
		z.strictObject({ id, user_id: id, stage: byId }),
		ack,
		(a) => ({
			method: 'POST',
			path: '/api/external/candidate/move-to-stage',
			body: a,
		}),
	),
	'candidates.setRating': operation(
		'candidates.setRating',
		'destructive',
		'Set the candidate rating from 1 to 5 or clear it with null.',
		z.strictObject({ id, user_id: id, rating: id.max(5).nullable() }),
		ack,
		(a) => ({
			method: 'POST',
			path: '/api/external/candidate/rating/update',
			body: a,
		}),
	),
	'jobs.open': operation(
		'jobs.open',
		'destructive',
		'Open a job for recruiting.',
		z.strictObject({ job_id: id, user_id: id }),
		ack,
		(a) => ({ method: 'POST', path: '/api/external/job/open', body: a }),
	),
	'jobs.close': operation(
		'jobs.close',
		'destructive',
		'Close a job and record the reasons.',
		z.strictObject({
			job_id: id,
			user_id: id,
			close_reasons: z.array(text).min(1),
		}),
		ack,
		(a) => ({ method: 'POST', path: '/api/external/job/close', body: a }),
	),
	'candidates.addNote': operation(
		'candidates.addNote',
		'destructive',
		'Add a candidate note. Mentions may notify users.',
		note,
		noteId,
		(a) => ({
			method: 'POST',
			path: '/api/external/candidate/notes/add',
			body: a,
		}),
	),
	'jobs.addNote': operation(
		'jobs.addNote',
		'destructive',
		'Add a job note. Mentions may notify users.',
		note,
		noteId,
		(a) => ({ method: 'POST', path: '/api/external/job/notes/add', body: a }),
	),
	'clients.addNote': operation(
		'clients.addNote',
		'destructive',
		'Add a client note. Mentions may notify users.',
		note,
		noteId,
		(a) => ({
			method: 'POST',
			path: '/api/external/client/notes/add',
			body: a,
		}),
	),
} as const;
export const recruiterflowEndpoints = {
	jobs: {
		count: operations['jobs.count'].endpoint,
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		pipeline: operations['jobs.pipeline'].endpoint,
		departments: operations['jobs.departments'].endpoint,
		engagementTypes: operations['jobs.engagementTypes'].endpoint,
		salaryFrequencies: operations['jobs.salaryFrequencies'].endpoint,
		visibilityOptions: operations['jobs.visibilityOptions'].endpoint,
		statuses: operations['jobs.statuses'].endpoint,
		remoteStatuses: operations['jobs.remoteStatuses'].endpoint,
		templates: operations['jobs.templates'].endpoint,
		employmentTypes: operations['jobs.employmentTypes'].endpoint,
		activityTypes: operations['jobs.activityTypes'].endpoint,
		open: operations['jobs.open'].endpoint,
		close: operations['jobs.close'].endpoint,
		addNote: operations['jobs.addNote'].endpoint,
	},
	candidates: {
		list: operations['candidates.list'].endpoint,
		get: operations['candidates.get'].endpoint,
		rating: operations['candidates.rating'].endpoint,
		activityTypes: operations['candidates.activityTypes'].endpoint,
		addToJob: operations['candidates.addToJob'].endpoint,
		moveToStage: operations['candidates.moveToStage'].endpoint,
		setRating: operations['candidates.setRating'].endpoint,
		addNote: operations['candidates.addNote'].endpoint,
	},
	clients: {
		list: operations['clients.list'].endpoint,
		get: operations['clients.get'].endpoint,
		statuses: operations['clients.statuses'].endpoint,
		sizes: operations['clients.sizes'].endpoint,
		activityTypes: operations['clients.activityTypes'].endpoint,
		addNote: operations['clients.addNote'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		get: operations['contacts.get'].endpoint,
		statuses: operations['contacts.statuses'].endpoint,
		activityTypes: operations['contacts.activityTypes'].endpoint,
	},
	users: {
		get: operations['users.get'].endpoint,
		list: operations['users.list'].endpoint,
	},
	deals: {
		list: operations['deals.list'].endpoint,
		get: operations['deals.get'].endpoint,
		activityTypes: operations['deals.activityTypes'].endpoint,
	},
	campaigns: {
		statuses: operations['campaigns.statuses'].endpoint,
		list: operations['campaigns.list'].endpoint,
	},
	locations: { list: operations['locations.list'].endpoint },
	industries: { list: operations['industries.list'].endpoint },
	tags: { list: operations['tags.list'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const recruiterflowEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const recruiterflowEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const recruiterflowEndpointInputSchemas = project('input');
export const recruiterflowEndpointOutputSchemas = project('output');
