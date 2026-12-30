import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { TalentLMSContext } from '../index';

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
		TalentLMSContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success) {
			const issue = args.error.issues[0];
			throw new Error(
				'Invalid TalentLMS ' +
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
				'Unexpected TalentLMS ' + id + ' response. Verify before retrying.',
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.int().positive();
const text = z.string().min(1);
const status = z.enum(['active', 'inactive']);
const byId = z.strictObject({ id });
const paging = { page: id.optional(), size: id.max(100).optional() };
const filters = { keyword: text.optional(), status: status.optional() };
const pagination = z.object({
	page: id,
	page_size: id,
	total_items: z.int().optional(),
	total_pages: z.int().optional(),
	total_results: z.int().optional(),
});
function page<R extends z.ZodType>(row: R) {
	return z.object({
		_data: z.array(row),
		_meta: z.object({ pagination: pagination.optional() }).optional(),
	});
}
const named = z.object({ id, name: z.string().nullish() });
const course = named.extend({
	code: z.string().nullish(),
	status: z.string().nullish(),
	capacity: z.int().nullish(),
	is_hidden_from_catalog: z.boolean().nullish(),
});
const user = z.object({
	id,
	status: z.string().nullish(),
	type: z.string().nullish(),
	last_updated: z.string().nullish(),
});
const branch = named.extend({ active: z.boolean().optional() });
const category = named.extend({ parent_id: z.int().nullish() });
const skill = named.extend({
	status: z.string().optional(),
	level_id: z.int().nullish(),
	level_name: z.string().nullish(),
});
const field = z.object({
	key: text,
	name: z.string(),
	type: text,
	mandatory: z.boolean().optional(),
});
const unit = named.extend({
	type: text.optional(),
	completion_status: z.string().nullish(),
	total_time: z.int().nullish(),
	score: z.number().nullish(),
});
const progress = z.object({
	completion_percentage: z.number(),
	completion_status: text,
	total_time: z.int().nullish(),
	score: z.number().nullish(),
	completion_date: z.string().nullish(),
});
const outcome = z.object({
	status: text,
	score: z.number().nullish(),
	completion_date: z.string().nullish(),
	total_time: z.int().nullish(),
});
const enrollment = z.object({ _data: z.object({ role: text }) });

const operations = {
	'portal.statistics': operation(
		'portal.statistics',
		'read',
		'Read portal totals.',
		z.strictObject({}),
		z.object({
			_data: z.object({
				total_users: z.int(),
				total_courses: z.int(),
				total_groups: z.int().optional(),
				total_branches: z.int().optional(),
				total_categories: z.int().optional(),
				monthly_active_users: z.int().optional(),
			}),
		}),
		(a) => ({ method: 'GET', path: `/api/v2/statistics` }),
	),
	'courses.list': operation(
		'courses.list',
		'read',
		'List courses.',
		z.strictObject({ ...paging, ...filters }),
		page(course),
		(a) => ({
			method: 'GET',
			path: `/api/v2/courses`,
			query: {
				'page[number]': a.page,
				'page[size]': a.size,
				'filter[status][eq]': a.status,
				'filter[keyword][like]': a.keyword,
			},
		}),
	),
	'courses.get': operation(
		'courses.get',
		'read',
		'Get one course.',
		byId,
		z.object({ _data: course }),
		(a) => ({ method: 'GET', path: `/api/v2/courses/${a.id}` }),
	),
	'users.list': operation(
		'users.list',
		'read',
		'List users.',
		z.strictObject({ ...paging, ...filters }),
		page(user),
		(a) => ({
			method: 'GET',
			path: `/api/v2/users`,
			query: {
				'page[number]': a.page,
				'page[size]': a.size,
				'filter[status][eq]': a.status,
				'filter[keyword][like]': a.keyword,
			},
		}),
	),
	'users.get': operation(
		'users.get',
		'read',
		'Get one user.',
		byId,
		z.object({ _data: user }),
		(a) => ({ method: 'GET', path: `/api/v2/users/${a.id}` }),
	),
	'branches.list': operation(
		'branches.list',
		'read',
		'List branches.',
		z.strictObject({ ...paging }),
		page(branch),
		(a) => ({
			method: 'GET',
			path: `/api/v2/branches`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'branches.get': operation(
		'branches.get',
		'read',
		'Get one branch.',
		byId,
		z.object({ _data: branch }),
		(a) => ({ method: 'GET', path: `/api/v2/branches/${a.id}` }),
	),
	'groups.list': operation(
		'groups.list',
		'read',
		'List groups.',
		z.strictObject({ ...paging }),
		page(named),
		(a) => ({
			method: 'GET',
			path: `/api/v2/groups`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'groups.get': operation(
		'groups.get',
		'read',
		'Get one group.',
		byId,
		z.object({ _data: named }),
		(a) => ({ method: 'GET', path: `/api/v2/groups/${a.id}` }),
	),
	'categories.list': operation(
		'categories.list',
		'read',
		'List categories.',
		z.strictObject({}),
		z.object({ _data: z.array(category) }),
		(a) => ({ method: 'GET', path: `/api/v2/categories` }),
	),
	'categories.get': operation(
		'categories.get',
		'read',
		'Get one category.',
		byId,
		z.object({ _data: category }),
		(a) => ({ method: 'GET', path: `/api/v2/categories/${a.id}` }),
	),
	'skills.list': operation(
		'skills.list',
		'read',
		'List skills.',
		z.strictObject({ ...paging, ...filters }),
		page(skill),
		(a) => ({
			method: 'GET',
			path: `/api/v2/skills`,
			query: {
				'page[number]': a.page,
				'page[size]': a.size,
				'filter[status][eq]': a.status,
				'filter[keyword][like]': a.keyword,
			},
		}),
	),
	'skills.get': operation(
		'skills.get',
		'read',
		'Get one skill.',
		byId,
		z.object({ _data: skill }),
		(a) => ({ method: 'GET', path: `/api/v2/skills/${a.id}` }),
	),
	'learningPaths.list': operation(
		'learningPaths.list',
		'read',
		'List learning paths.',
		z.strictObject({ ...paging }),
		page(course),
		(a) => ({
			method: 'GET',
			path: `/api/v2/learning-paths`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'learningPaths.get': operation(
		'learningPaths.get',
		'read',
		'Get one learning path.',
		byId,
		z.object({ _data: course }),
		(a) => ({ method: 'GET', path: `/api/v2/learning-paths/${a.id}` }),
	),
	'courseFields.list': operation(
		'courseFields.list',
		'read',
		'List course fields.',
		z.strictObject({ ...paging }),
		page(field),
		(a) => ({
			method: 'GET',
			path: `/api/v2/course-fields`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'userFields.list': operation(
		'userFields.list',
		'read',
		'List user fields.',
		z.strictObject({ ...paging }),
		page(field),
		(a) => ({
			method: 'GET',
			path: `/api/v2/user-fields`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'courses.units': operation(
		'courses.units',
		'read',
		'List units for a course.',
		z.strictObject({ id, ...paging }),
		page(unit),
		(a) => ({
			method: 'GET',
			path: `/api/v2/courses/${a.id}/units`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'courses.users': operation(
		'courses.users',
		'read',
		'List users for a course.',
		z.strictObject({ id, ...paging }),
		page(user),
		(a) => ({
			method: 'GET',
			path: `/api/v2/courses/${a.id}/users`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'groups.users': operation(
		'groups.users',
		'read',
		'List users for a group.',
		z.strictObject({ id, ...paging }),
		page(user),
		(a) => ({
			method: 'GET',
			path: `/api/v2/groups/${a.id}/users`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'groups.courses': operation(
		'groups.courses',
		'read',
		'List courses for a group.',
		z.strictObject({ id, ...paging }),
		page(course),
		(a) => ({
			method: 'GET',
			path: `/api/v2/groups/${a.id}/courses`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'branches.users': operation(
		'branches.users',
		'read',
		'List users for a branch.',
		z.strictObject({ id, ...paging }),
		page(user),
		(a) => ({
			method: 'GET',
			path: `/api/v2/branches/${a.id}/users`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'branches.courses': operation(
		'branches.courses',
		'read',
		'List courses for a branch.',
		z.strictObject({ id, ...paging }),
		page(course),
		(a) => ({
			method: 'GET',
			path: `/api/v2/branches/${a.id}/courses`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'users.skills': operation(
		'users.skills',
		'read',
		'List skills for a user.',
		z.strictObject({ id, ...paging }),
		page(skill),
		(a) => ({
			method: 'GET',
			path: `/api/v2/users/${a.id}/skills`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'skills.users': operation(
		'skills.users',
		'read',
		'List users for a skill.',
		z.strictObject({ id, ...paging }),
		page(user),
		(a) => ({
			method: 'GET',
			path: `/api/v2/skills/${a.id}/users`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'categories.courses': operation(
		'categories.courses',
		'read',
		'List courses for a category.',
		z.strictObject({ id, ...paging }),
		page(course),
		(a) => ({
			method: 'GET',
			path: `/api/v2/categories/${a.id}/courses`,
			query: { 'page[number]': a.page, 'page[size]': a.size },
		}),
	),
	'users.courses': operation(
		'users.courses',
		'read',
		'List assigned courses.',
		byId,
		z.object({
			_data: z.object({
				courses: z.array(
					named.extend({
						role: text,
						completion_status: text,
						completion_percentage: z.number(),
						total_time: z.int().nullish(),
					}),
				),
			}),
		}),
		(a) => ({ method: 'GET', path: `/api/v2/users/${a.id}/courses` }),
	),
	'users.branches': operation(
		'users.branches',
		'read',
		'List assigned branches.',
		byId,
		z.object({ _data: z.object({ branches: z.array(named) }) }),
		(a) => ({ method: 'GET', path: `/api/v2/users/${a.id}/branches` }),
	),
	'users.groups': operation(
		'users.groups',
		'read',
		'List assigned groups.',
		byId,
		z.object({ _data: z.object({ groups: z.array(named) }) }),
		(a) => ({ method: 'GET', path: `/api/v2/users/${a.id}/groups` }),
	),
	'users.onlineStatus': operation(
		'users.onlineStatus',
		'read',
		'Check whether a user is online.',
		byId,
		z.object({ _data: z.object({ online: z.boolean() }) }),
		(a) => ({ method: 'GET', path: `/api/v2/users/${a.id}/online-status` }),
	),
	'progress.course': operation(
		'progress.course',
		'read',
		'Read course progress and scores.',
		z.strictObject({ user_id: id, course_id: id }),
		z.object({
			_data: course.extend({
				progress: progress.nullish(),
				enrolled: z.boolean().optional(),
			}),
		}),
		(a) => ({ method: 'GET', path: `/api/v2/course-progress`, query: a }),
	),
	'progress.unit': operation(
		'progress.unit',
		'read',
		'Read unit progress and scores.',
		z.strictObject({ user_id: id, unit_id: id }),
		z.object({ _data: outcome }),
		(a) => ({ method: 'GET', path: `/api/v2/unit-progress`, query: a }),
	),
	'progress.testResult': operation(
		'progress.testResult',
		'read',
		'Read unit progress and scores.',
		z.strictObject({ user_id: id, unit_id: id }),
		z.object({ _data: outcome.extend({ status: text.nullable() }) }),
		(a) => ({ method: 'GET', path: `/api/v2/results`, query: a }),
	),
	'groups.create': operation(
		'groups.create',
		'write',
		'Create a group without a signup key.',
		z.strictObject({
			name: text.max(79),
			description: z.string().max(500).optional(),
		}),
		z.object({ _data: named }),
		(a) => ({ method: 'POST', path: '/api/v2/groups', body: a }),
	),
	'skills.create': operation(
		'skills.create',
		'write',
		'Create a skill.',
		z.strictObject({
			name: text,
			description: z.string().nullish(),
			status: status.optional(),
		}),
		z.object({ _data: skill }),
		(a) => ({ method: 'POST', path: '/api/v2/skills', body: a }),
	),
	'skills.assign': operation(
		'skills.assign',
		'destructive',
		'Assign a skill to a user.',
		z.strictObject({ user_id: id, skill_id: id }),
		z.object({
			_data: z.object({
				skill_id: id,
				user_id: id,
				level_id: z.int().nullish(),
				assigned_on: text.optional(),
			}),
		}),
		(a) => ({ method: 'POST', path: '/api/v2/skills/assignments', body: a }),
	),
	'courses.enroll': operation(
		'courses.enroll',
		'destructive',
		'Enroll a user in a course. This may notify the user.',
		z.strictObject({
			course_id: id,
			user_id: id,
			role: z.enum(['learner', 'instructor']).optional(),
		}),
		enrollment,
		(a) => ({ method: 'POST', path: '/api/v2/enrollments', body: a }),
	),
	'learningPaths.enroll': operation(
		'learningPaths.enroll',
		'destructive',
		'Enroll a user in a learning path. This may notify the user.',
		z.strictObject({ learning_path_id: id, user_id: id }),
		enrollment,
		(a) => ({
			method: 'POST',
			path: '/api/v2/learning-paths/enrollments',
			body: a,
		}),
	),
} as const;
export const talentlmsEndpoints = {
	portal: { statistics: operations['portal.statistics'].endpoint },
	courses: {
		list: operations['courses.list'].endpoint,
		get: operations['courses.get'].endpoint,
		units: operations['courses.units'].endpoint,
		users: operations['courses.users'].endpoint,
		enroll: operations['courses.enroll'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
		skills: operations['users.skills'].endpoint,
		courses: operations['users.courses'].endpoint,
		branches: operations['users.branches'].endpoint,
		groups: operations['users.groups'].endpoint,
		onlineStatus: operations['users.onlineStatus'].endpoint,
	},
	branches: {
		list: operations['branches.list'].endpoint,
		get: operations['branches.get'].endpoint,
		users: operations['branches.users'].endpoint,
		courses: operations['branches.courses'].endpoint,
	},
	groups: {
		list: operations['groups.list'].endpoint,
		get: operations['groups.get'].endpoint,
		users: operations['groups.users'].endpoint,
		courses: operations['groups.courses'].endpoint,
		create: operations['groups.create'].endpoint,
	},
	categories: {
		list: operations['categories.list'].endpoint,
		get: operations['categories.get'].endpoint,
		courses: operations['categories.courses'].endpoint,
	},
	skills: {
		list: operations['skills.list'].endpoint,
		get: operations['skills.get'].endpoint,
		users: operations['skills.users'].endpoint,
		create: operations['skills.create'].endpoint,
		assign: operations['skills.assign'].endpoint,
	},
	learningPaths: {
		list: operations['learningPaths.list'].endpoint,
		get: operations['learningPaths.get'].endpoint,
		enroll: operations['learningPaths.enroll'].endpoint,
	},
	courseFields: { list: operations['courseFields.list'].endpoint },
	userFields: { list: operations['userFields.list'].endpoint },
	progress: {
		course: operations['progress.course'].endpoint,
		unit: operations['progress.unit'].endpoint,
		testResult: operations['progress.testResult'].endpoint,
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
export const talentlmsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const talentlmsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const talentlmsEndpointInputSchemas = project('input');
export const talentlmsEndpointOutputSchemas = project('output');
