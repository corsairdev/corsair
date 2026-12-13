import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { TeamtailorContext } from '../index';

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
		TeamtailorContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success) {
			const issue = args.error.issues[0];
			throw new Error(
				'Invalid Teamtailor ' +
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
				'Unexpected Teamtailor ' + id + ' response. Verify before retrying.',
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const text = z.string().min(1);
const id = z.string().regex(/^[1-9]\d*$/);
const selection = z
	.string()
	.regex(/^(?:[1-9]\d*|null)(?:,(?:[1-9]\d*|null))*$/);
const cursor = text.max(1024).regex(/^[a-zA-Z0-9_+=/-]+$/);
const paging = {
	size: z.int().min(1).max(30).optional(),
	page: z.int().positive().optional(),
	after: cursor.optional(),
	before: cursor.optional(),
	locale: z
		.string()
		.regex(/^[a-z]{2,3}(-[A-Z]{2})?$/)
		.optional(),
};
const byId = z.strictObject({ id, locale: paging.locale });
const pageMeta = z.object({
	'record-count': z.int().optional(),
	'page-count': z.int().optional(),
});
const named = z.object({ name: z.string().nullish() });
function resource<T extends string, A extends z.ZodType>(
	type: T,
	attributes: A,
) {
	return z.object({ id: text, type: z.literal(type), attributes });
}
function list<T extends z.ZodType>(row: T) {
	return z.object({
		data: z.array(row),
		meta: pageMeta.optional(),
		nextPage: z.int().positive().optional(),
		nextCursor: cursor.optional(),
		previousCursor: cursor.optional(),
	});
}
function query(a: z.infer<typeof byPage>) {
	return {
		'page[size]': a.size,
		'page[number]': a.page,
		'page[after]': a.after,
		'page[before]': a.before,
		locale: a.locale,
	};
}
const byPage = z.strictObject(paging);
function onePage(a: z.infer<typeof byPage>) {
	return [a.page, a.before, a.after].filter((v) => v !== undefined).length <= 1;
}
const jobsRow = resource(
	'jobs',
	z.object({
		title: z.string().nullish(),
		status: z.string().nullish(),
		internal: z.boolean().nullish(),
		pitch: z.string().nullish(),
		'language-code': z.string().nullish(),
		'start-date': z.string().nullish(),
		'end-date': z.string().nullish(),
		'human-status': z.string().nullish(),
	}),
);
const departmentsRow = resource('departments', named);
const divisionsRow = resource('divisions', named);
const rolesRow = resource('roles', named);
const locationsRow = resource(
	'locations',
	z.object({
		name: z.string().nullish(),
		city: z.string().nullish(),
		country: z.string().nullish(),
		headquarters: z.boolean().nullish(),
	}),
);
const regionsRow = resource(
	'regions',
	z.object({ name: z.string().nullish(), 'created-at': z.string().nullish() }),
);
const teamsRow = resource(
	'teams',
	z.object({ name: z.string().nullish(), emoji: z.string().nullish() }),
);
const stagesRow = resource(
	'stages',
	z.object({
		name: z.string().nullish(),
		'row-order': z.number().nullish(),
		'active-job-applications-count': z.number().nullish(),
		'rejected-job-applications-count': z.number().nullish(),
	}),
);
const stageTypesRow = resource(
	'stage-types',
	z.object({ category: z.string().nullish() }),
);
const candidatesRow = resource(
	'candidates',
	z.object({
		'created-at': z.string().nullish(),
		'updated-at': z.string().nullish(),
		connected: z.boolean().nullish(),
		internal: z.boolean().nullish(),
		sourced: z.boolean().nullish(),
	}),
);
const jobApplicationsRow = resource(
	'job-applications',
	z.object({
		'created-at': z.string().nullish(),
		'updated-at': z.string().nullish(),
		'rejected-at': z.string().nullish(),
		sourced: z.boolean().nullish(),
		'changed-stage-at': z.string().nullish(),
	}),
);
const interviewsRow = resource(
	'interviews',
	z.object({
		status: z.string().nullish(),
		'created-at': z.string().nullish(),
	}),
);
const jobOffersRow = resource(
	'job-offers',
	z.object({
		status: z.string().nullish(),
		'created-at': z.string().nullish(),
		'sent-at': z.string().nullish(),
		'answered-at': z.string().nullish(),
	}),
);
const requisitionsRow = resource(
	'requisitions',
	z.object({
		'job-title': z.string().nullish(),
		country: z.string().nullish(),
		status: z.string().nullish(),
		'number-of-openings': z.number().nullish(),
		'hired-count': z.number().nullish(),
	}),
);
const rejectReasonsRow = resource(
	'reject-reasons',
	z.object({
		reason: z.string().nullish(),
		'rejected-by-company': z.boolean().nullish(),
	}),
);
const usersRow = resource(
	'users',
	z.object({
		role: z.string().nullish(),
		title: z.string().nullish(),
		locale: z.string().nullish(),
	}),
);
const todosRow = resource(
	'todos',
	z.object({
		due: z.string().nullish(),
		'completed-at': z.string().nullish(),
		'created-at': z.string().nullish(),
	}),
);

const operations = {
	'jobs.list': operation(
		'jobs.list',
		'read',
		'List jobs.',
		z
			.strictObject({
				...paging,
				department: id.optional(),
				role: id.optional(),
			})
			.refine(onePage),
		list(jobsRow),
		(a) => ({
			method: 'GET',
			path: '/v1/jobs',
			query: {
				...query(a),
				'filter[department]': a['department'],
				'filter[role]': a['role'],
			},
		}),
	),
	'jobs.get': operation(
		'jobs.get',
		'read',
		'Get a record from jobs.',
		byId,
		z.object({ data: jobsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/jobs/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'departments.list': operation(
		'departments.list',
		'read',
		'List departments.',
		z.strictObject({ ...paging }).refine(onePage),
		list(departmentsRow),
		(a) => ({ method: 'GET', path: '/v1/departments', query: { ...query(a) } }),
	),
	'departments.get': operation(
		'departments.get',
		'read',
		'Get a record from departments.',
		byId,
		z.object({ data: departmentsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/departments/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'divisions.list': operation(
		'divisions.list',
		'read',
		'List divisions.',
		z.strictObject({ ...paging }).refine(onePage),
		list(divisionsRow),
		(a) => ({ method: 'GET', path: '/v1/divisions', query: { ...query(a) } }),
	),
	'divisions.get': operation(
		'divisions.get',
		'read',
		'Get a record from divisions.',
		byId,
		z.object({ data: divisionsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/divisions/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'roles.list': operation(
		'roles.list',
		'read',
		'List roles.',
		z.strictObject({ ...paging }).refine(onePage),
		list(rolesRow),
		(a) => ({ method: 'GET', path: '/v1/roles', query: { ...query(a) } }),
	),
	'roles.get': operation(
		'roles.get',
		'read',
		'Get a record from roles.',
		byId,
		z.object({ data: rolesRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/roles/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'locations.list': operation(
		'locations.list',
		'read',
		'List locations. Filter by comma-separated division IDs or use null for the Main Company.',
		z
			.strictObject({ ...paging, division: selection.optional() })
			.refine(onePage),
		list(locationsRow),
		(a) => ({
			method: 'GET',
			path: '/v1/locations',
			query: { ...query(a), 'filter[division]': a['division'] },
		}),
	),
	'locations.get': operation(
		'locations.get',
		'read',
		'Get a record from locations.',
		byId,
		z.object({ data: locationsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/locations/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'regions.list': operation(
		'regions.list',
		'read',
		'List regions.',
		z.strictObject({ ...paging }).refine(onePage),
		list(regionsRow),
		(a) => ({ method: 'GET', path: '/v1/regions', query: { ...query(a) } }),
	),
	'regions.get': operation(
		'regions.get',
		'read',
		'Get a record from regions.',
		byId,
		z.object({ data: regionsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/regions/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'teams.list': operation(
		'teams.list',
		'read',
		'List teams.',
		z.strictObject({ ...paging }).refine(onePage),
		list(teamsRow),
		(a) => ({ method: 'GET', path: '/v1/teams', query: { ...query(a) } }),
	),
	'teams.get': operation(
		'teams.get',
		'read',
		'Get a record from teams.',
		byId,
		z.object({ data: teamsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/teams/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'stages.list': operation(
		'stages.list',
		'read',
		'List stages.',
		z
			.strictObject({
				...paging,
				job: id.optional(),
				'stage-type': id.optional(),
			})
			.refine(onePage),
		list(stagesRow),
		(a) => ({
			method: 'GET',
			path: '/v1/stages',
			query: {
				...query(a),
				'filter[job]': a['job'],
				'filter[stage-type]': a['stage-type'],
			},
		}),
	),
	'stages.get': operation(
		'stages.get',
		'read',
		'Get a record from stages.',
		byId,
		z.object({ data: stagesRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/stages/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'stageTypes.list': operation(
		'stageTypes.list',
		'read',
		'List stage types.',
		z.strictObject({ ...paging }).refine(onePage),
		list(stageTypesRow),
		(a) => ({ method: 'GET', path: '/v1/stage-types', query: { ...query(a) } }),
	),
	'stageTypes.get': operation(
		'stageTypes.get',
		'read',
		'Get a record from stage types.',
		byId,
		z.object({ data: stageTypesRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/stage-types/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'candidates.list': operation(
		'candidates.list',
		'read',
		'List candidates.',
		z
			.strictObject({
				...paging,
				department: id.optional(),
				role: id.optional(),
				division: id.optional(),
			})
			.refine(onePage),
		list(candidatesRow),
		(a) => ({
			method: 'GET',
			path: '/v1/candidates',
			query: {
				...query(a),
				'filter[department]': a['department'],
				'filter[role]': a['role'],
				'filter[division]': a['division'],
			},
		}),
	),
	'candidates.get': operation(
		'candidates.get',
		'read',
		'Get a record from candidates.',
		byId,
		z.object({ data: candidatesRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/candidates/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'jobApplications.list': operation(
		'jobApplications.list',
		'read',
		'List job applications.',
		z.strictObject({ ...paging }).refine(onePage),
		list(jobApplicationsRow),
		(a) => ({
			method: 'GET',
			path: '/v1/job-applications',
			query: { ...query(a) },
		}),
	),
	'jobApplications.get': operation(
		'jobApplications.get',
		'read',
		'Get a record from job applications.',
		byId,
		z.object({ data: jobApplicationsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/job-applications/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'interviews.list': operation(
		'interviews.list',
		'read',
		'List interviews.',
		z.strictObject({ ...paging }).refine(onePage),
		list(interviewsRow),
		(a) => ({ method: 'GET', path: '/v1/interviews', query: { ...query(a) } }),
	),
	'interviews.get': operation(
		'interviews.get',
		'read',
		'Get a record from interviews.',
		byId,
		z.object({ data: interviewsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/interviews/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'jobOffers.list': operation(
		'jobOffers.list',
		'read',
		'List job offers.',
		z.strictObject({ ...paging }).refine(onePage),
		list(jobOffersRow),
		(a) => ({ method: 'GET', path: '/v1/job-offers', query: { ...query(a) } }),
	),
	'jobOffers.get': operation(
		'jobOffers.get',
		'read',
		'Get a record from job offers.',
		byId.extend({ id: z.uuid() }),
		z.object({ data: jobOffersRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/job-offers/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'requisitions.list': operation(
		'requisitions.list',
		'read',
		'List requisitions.',
		z.strictObject({ ...paging }).refine(onePage),
		list(requisitionsRow),
		(a) => ({
			method: 'GET',
			path: '/v1/requisitions',
			query: { ...query(a) },
		}),
	),
	'requisitions.get': operation(
		'requisitions.get',
		'read',
		'Get a record from requisitions.',
		byId,
		z.object({ data: requisitionsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/requisitions/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'rejectReasons.list': operation(
		'rejectReasons.list',
		'read',
		'List reject reasons.',
		z.strictObject({ ...paging }).refine(onePage),
		list(rejectReasonsRow),
		(a) => ({
			method: 'GET',
			path: '/v1/reject-reasons',
			query: { ...query(a) },
		}),
	),
	'rejectReasons.get': operation(
		'rejectReasons.get',
		'read',
		'Get a record from reject reasons.',
		byId,
		z.object({ data: rejectReasonsRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/reject-reasons/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'users.list': operation(
		'users.list',
		'read',
		'List users. Admin keys can filter by comma-separated division or location IDs. Use null for the Main Company or users without a location, respectively.',
		z
			.strictObject({
				...paging,
				department: id.optional(),
				division: selection.optional(),
				location: selection.optional(),
			})
			.refine(onePage),
		list(usersRow),
		(a) => ({
			method: 'GET',
			path: '/v1/users',
			query: {
				...query(a),
				'filter[department]': a['department'],
				'filter[division]': a['division'],
				'filter[location]': a['location'],
			},
		}),
	),
	'users.get': operation(
		'users.get',
		'read',
		'Get a record from users.',
		byId,
		z.object({ data: usersRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/users/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'todos.list': operation(
		'todos.list',
		'read',
		'List todos.',
		z
			.strictObject({
				...paging,
				candidate: id.optional(),
				assignee: id.optional(),
			})
			.refine(onePage),
		list(todosRow),
		(a) => ({
			method: 'GET',
			path: '/v1/todos',
			query: {
				...query(a),
				'filter[candidate]': a['candidate'],
				'filter[assignee]': a['assignee'],
			},
		}),
	),
	'todos.get': operation(
		'todos.get',
		'read',
		'Get a record from todos.',
		byId,
		z.object({ data: todosRow }),
		(a) => ({
			method: 'GET',
			path: '/v1/todos/' + a.id,
			query: { locale: a.locale },
		}),
	),
	'departments.create': operation(
		'departments.create',
		'write',
		'Create a department.',
		z.strictObject({ name: text }),
		z.object({ data: departmentsRow }),
		(a) => ({
			method: 'POST',
			path: '/v1/departments',
			body: { data: { type: 'departments', attributes: { name: a.name } } },
		}),
	),
	'departments.rename': operation(
		'departments.rename',
		'write',
		'Rename a department.',
		z.strictObject({ name: text, id }),
		z.object({ data: departmentsRow }),
		(a) => ({
			method: 'PATCH',
			path: '/v1/departments/' + a.id,
			body: {
				data: { type: 'departments', id: a.id, attributes: { name: a.name } },
			},
		}),
	),
} as const;
export const teamtailorEndpoints = {
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
	},
	departments: {
		list: operations['departments.list'].endpoint,
		get: operations['departments.get'].endpoint,
		create: operations['departments.create'].endpoint,
		rename: operations['departments.rename'].endpoint,
	},
	divisions: {
		list: operations['divisions.list'].endpoint,
		get: operations['divisions.get'].endpoint,
	},
	roles: {
		list: operations['roles.list'].endpoint,
		get: operations['roles.get'].endpoint,
	},
	locations: {
		list: operations['locations.list'].endpoint,
		get: operations['locations.get'].endpoint,
	},
	regions: {
		list: operations['regions.list'].endpoint,
		get: operations['regions.get'].endpoint,
	},
	teams: {
		list: operations['teams.list'].endpoint,
		get: operations['teams.get'].endpoint,
	},
	stages: {
		list: operations['stages.list'].endpoint,
		get: operations['stages.get'].endpoint,
	},
	stageTypes: {
		list: operations['stageTypes.list'].endpoint,
		get: operations['stageTypes.get'].endpoint,
	},
	candidates: {
		list: operations['candidates.list'].endpoint,
		get: operations['candidates.get'].endpoint,
	},
	jobApplications: {
		list: operations['jobApplications.list'].endpoint,
		get: operations['jobApplications.get'].endpoint,
	},
	interviews: {
		list: operations['interviews.list'].endpoint,
		get: operations['interviews.get'].endpoint,
	},
	jobOffers: {
		list: operations['jobOffers.list'].endpoint,
		get: operations['jobOffers.get'].endpoint,
	},
	requisitions: {
		list: operations['requisitions.list'].endpoint,
		get: operations['requisitions.get'].endpoint,
	},
	rejectReasons: {
		list: operations['rejectReasons.list'].endpoint,
		get: operations['rejectReasons.get'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
	},
	todos: {
		list: operations['todos.list'].endpoint,
		get: operations['todos.get'].endpoint,
	},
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
export const teamtailorEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const teamtailorEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const teamtailorEndpointInputSchemas = project('input');
export const teamtailorEndpointOutputSchemas = project('output');
