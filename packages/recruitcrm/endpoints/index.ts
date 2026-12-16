import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { RecruitCRMContext } from '../index';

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
		RecruitCRMContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success) {
			const issue = args.error.issues[0];
			throw new Error(
				'Invalid Recruit CRM ' +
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
				'Unexpected Recruit CRM ' + id + ' response. Verify before retrying.',
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const text = z.string().min(1);
const slug = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const id = z.int().positive();
const jobStatusId = z.int().nonnegative();
const identifier = z.union([slug, id]);
const page = z.strictObject({ page: id.optional() });
const job = z.object({
	id: identifier,
	slug,
	name: text,
	company_slug: slug.nullish(),
	job_code: z.string().nullish(),
	job_status: z
		.object({ id: z.union([slug, jobStatusId]), label: text })
		.nullish(),
	number_of_openings: z.number().nullish(),
	minimum_experience: z.number().nullish(),
	maximum_experience: z.number().nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	job_description_text: z.string().nullish(),
	created_on: z.string().nullish(),
	updated_on: z.string().nullish(),
});
const jobs = z.object({
	current_page: id,
	per_page: id,
	from: z.int().nullish(),
	to: z.int().nullish(),
	data: z.array(job),
	nextPage: id.optional(),
});
const candidate = z.strictObject({
	first_name: text,
	last_name: text,
	email: z.email(),
	contact_number: text.optional(),
	specialization: text.optional(),
	work_ex_year: z.int().nonnegative().optional(),
	source: text.optional(),
	skill: text.optional(),
});
const application = z.object({
	candidate_slug: identifier,
	job_slug: identifier,
	status: z.object({ status_id: identifier, label: text }),
	stage_date: text.nullish(),
	visibility: z.int().nullish(),
});

const operations = {
	'jobs.list': operation(
		'jobs.list',
		'read',
		'List jobs including archived and closed positions.',
		page,
		jobs,
		(a) => ({ method: 'GET', path: '/v1/jobs', query: a }),
	),
	'jobs.search': operation(
		'jobs.search',
		'read',
		'Search by status ID and optional company name. Use 0 for closed jobs and 1 for open jobs.',
		page.extend({ job_status: jobStatusId, company_name: text.optional() }),
		jobs,
		(a) => ({ method: 'GET', path: '/v1/jobs/search', query: a }),
	),
	'candidates.create': operation(
		'candidates.create',
		'destructive',
		'Create a candidate from an authorized submission. Retain the returned slug to apply.',
		candidate,
		z.object({ id: identifier, slug }),
		(a) => ({ method: 'POST', path: '/v1/candidates', body: a }),
	),
	'candidates.apply': operation(
		'candidates.apply',
		'destructive',
		'Move a candidate into the Applied stage for a job. This can trigger recruiting workflows.',
		z.strictObject({ candidate_slug: slug, job_slug: slug, updated_by: id }),
		application,
		(a) => ({
			method: 'POST',
			path: '/v1/candidates/' + a.candidate_slug + '/apply',
			query: { job_slug: a.job_slug, updated_by: a.updated_by },
		}),
	),
} as const;
export const recruitcrmEndpoints = {
	jobs: {
		list: operations['jobs.list'].endpoint,
		search: operations['jobs.search'].endpoint,
	},
	candidates: {
		create: operations['candidates.create'].endpoint,
		apply: operations['candidates.apply'].endpoint,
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
export const recruitcrmEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const recruitcrmEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const recruitcrmEndpointInputSchemas = project('input');
export const recruitcrmEndpointOutputSchemas = project('output');
