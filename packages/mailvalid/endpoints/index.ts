import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { MailValidContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST' | 'DELETE',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		MailValidContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid MailValid ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid MailValid ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['jobs.submit', 'jobs.cancel'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const count = z.int().nonnegative();
const flag = z.boolean().nullish();
const text = z.string().nullish();
const status = z.enum([
	'pending',
	'processing',
	'completed',
	'failed',
	'cancelled',
]);
const jobId = z.uuid();
const result = z.object({
	email: z.string(),
	status: z.enum(['valid', 'invalid', 'catch_all', 'unknown', 'do_not_mail']),
	is_valid: z.boolean(),
	status_reason: text,
	confidence_score: count.max(100).nullish(),
	syntax_valid: flag,
	domain: text,
	domain_valid: flag,
	has_mx: flag,
	mx_records: z
		.array(z.object({ priority: z.int(), host: z.string() }))
		.nullish(),
	smtp_checked: flag,
	smtp_response_code: z.int().nullish(),
	is_disposable: flag,
	is_role_based: flag,
	is_catch_all: flag,
	is_free_provider: flag,
	provider: text,
	verification_time_ms: z.number().nullish(),
	cached: flag,
});
const job = z.object({
	job_id: jobId,
	status,
	total_emails: count,
	processed_emails: count.nullish(),
	valid_count: count.nullish(),
	invalid_count: count.nullish(),
	progress_percentage: z.number().nullish(),
	credits_used: count.nullish(),
	filename: text,
	created_at: text,
	completed_at: text,
	started_at: text,
	webhook_delivered: flag,
});
const submit = z.strictObject({
	emails: z.array(z.email()).min(1).max(100000),
	filename: z.string().trim().min(1).max(255).optional(),
	webhook_url: z
		.url({ protocol: /^https$/ })
		.refine((value) => {
			if (!URL.canParse(value)) return false;
			const target = new URL(value);
			return !target.username && !target.password && !target.hash;
		}, 'Use an HTTPS callback without credentials or a fragment')
		.optional(),
});

const operations = {
	'account.credits': operation(
		'account.credits',
		'GET',
		'/api/v1/credits',
		z.strictObject({}),
		z.object({ balance: count, lifetime_used: count }),
		'Read remaining and lifetime credits for free.',
	),
	'emails.verify': operation(
		'emails.verify',
		'POST',
		'/api/v1/verify/single',
		z.strictObject({ email: z.email() }),
		z.object({ success: z.literal(true), credits_used: count, result }),
		'Verify one address for up to one credit. Unknown results cost nothing.',
	),
	'jobs.submit': operation(
		'jobs.submit',
		'POST',
		'/api/v1/verify/bulk',
		submit,
		z.object({
			job_id: jobId,
			status,
			total_emails: count,
			credits_reserved: count,
		}),
		'Submit a job and reserve one credit per unique address. Requires approval in the default cautious mode.',
	),
	'jobs.list': operation(
		'jobs.list',
		'GET',
		'/api/v1/verify/bulk',
		z.strictObject({
			page: z.int().positive().optional(),
			page_size: z.int().min(1).max(100).optional(),
			status: status.optional(),
			sort: z.enum(['created_at', 'completed_at']).optional(),
		}),
		z.object({
			jobs: z.array(job),
			total: count,
			page: count,
			page_size: count,
			has_more: z.boolean(),
		}),
		'Page through jobs and their credit usage. Follow has_more to the next page.',
	),
	'jobs.get': operation(
		'jobs.get',
		'GET',
		'/api/v1/verify/bulk/{job_id}',
		z.strictObject({
			job_id: jobId,
			limit: z.int().min(1).max(1000).optional(),
			offset: count.optional(),
		}),
		job.extend({ results: z.array(result).nullable() }),
		'Poll a job and page through results. Set limit up to 1,000 and increase offset until the page is empty.',
	),
	'jobs.cancel': operation(
		'jobs.cancel',
		'DELETE',
		'/api/v1/verify/bulk/{job_id}',
		z.strictObject({ job_id: jobId }),
		z.object({ success: z.literal(true), job_id: jobId }),
		'Stop an unfinished job. Completed checks stay billed and unused reservations are released. Requires approval in the default cautious mode.',
	),
};
export const mailvalidEndpoints = {
	account: { credits: operations['account.credits'].endpoint },
	emails: { verify: operations['emails.verify'].endpoint },
	jobs: {
		submit: operations['jobs.submit'].endpoint,
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		cancel: operations['jobs.cancel'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const mailvalidEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const mailvalidEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mailvalidEndpointInputSchemas = project('input');
export const mailvalidEndpointOutputSchemas = project('output');
