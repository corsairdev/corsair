import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { ScreenshotbaseContext } from '../index';

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		ScreenshotbaseContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys'
					? 'unknown fields'
					: 'invalid value';
			throw new Error(
				`Invalid Screenshotbase ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid Screenshotbase ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['jobs.createHosted'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const jobId = z.string().regex(/^[0-9]{1,20}$/);
const jobPath = z.strictObject({ job_id: jobId });
const bucket = z.object({ total: z.int(), used: z.int(), remaining: z.int() });
const format = z.enum(['png', 'jpg', 'webp', 'avif', 'pdf']);
const state = z.enum(['queued', 'processing', 'completed', 'failed']);
const https = z.url({ protocol: /^https$/ });
const job = z.object({
	job_id: jobId,
	status: state,
	format: z.string().min(1),
	sandbox: z.boolean(),
	quota: z.object({
		charged: z.int().optional(),
		refunded: z.int().optional(),
	}),
	links: z.object({ self: https.optional(), result: https.nullish() }),
	result: z
		.object({
			url: https.optional(),
			content_type: z.string().optional(),
			pdf_truncated: z.enum(['pages', 'height']).optional(),
			bytes: z.int().optional(),
		})
		.nullish(),
	error: z
		.object({ status: z.int().optional(), code: z.string().optional() })
		.nullish(),
	created_at: z.string().optional(),
	expires_at: z.string().nullish(),
});

const operations = {
	'account.quota': operation(
		'account.quota',
		'GET',
		'/v1/status',
		z.strictObject({}),
		z.object({
			quotas: z.object({ month: bucket, grace: bucket.optional() }),
			plan: z
				.object({
					name: z.string().nullish(),
					status: z.string().nullish(),
					free: z.boolean().nullish(),
				})
				.optional(),
		}),
		'Check monthly usage and remaining quota.',
	),
	'devices.list': operation(
		'devices.list',
		'GET',
		'/v1/devices',
		z.strictObject({}),
		z.object({
			data: z.array(
				z.object({
					id: z.string().min(1),
					name: z.string(),
					viewport_width: z.int(),
					viewport_height: z.int(),
					device_scale_factor: z.number(),
					mobile: z.boolean(),
					has_touch: z.boolean(),
				}),
			),
		}),
		'Find supported device IDs and viewport sizes.',
	),
	'jobs.createHosted': operation(
		'jobs.createHosted',
		'GET',
		'/v1/take',
		z
			.strictObject({
				url: https.refine((v) => {
					if (!URL.canParse(v)) return false;
					const u = new URL(v);
					return !u.username && !u.password;
				}),
				format,
				idempotencyKey: z.string().regex(/^[!-~]{1,255}$/),
				viewport_device: z.string().trim().min(1).optional(),
				full_page: z.boolean().optional(),
			})
			.refine((v) => v.format !== 'pdf' || v.full_page === undefined),
		job,
		'Spend quota to capture a public URL asynchronously and host the result publicly.',
	),
	'jobs.list': operation(
		'jobs.list',
		'GET',
		'/v1/jobs',
		z.strictObject({
			before: jobId.optional(),
			limit: z.int().min(1).max(100).optional(),
			status: state.optional(),
		}),
		z.object({ data: z.array(job), has_more: z.boolean() }),
		'List jobs newest first. Use the last job ID as the next before cursor.',
	),
	'jobs.get': operation(
		'jobs.get',
		'GET',
		'/v1/jobs/{job_id}',
		jobPath,
		job,
		'Check job status, quota and result availability.',
	),
	'jobs.result': operation(
		'jobs.result',
		'GET',
		'/v1/jobs/{job_id}/result',
		jobPath,
		z.object({
			url: https,
			width: z.int().nullable(),
			height: z.int().nullable(),
			bytes: z.int(),
			format,
		}),
		'Retrieve public file metadata for a completed hosted JSON capture.',
	),
};
export const screenshotbaseEndpoints = {
	account: { quota: operations['account.quota'].endpoint },
	devices: { list: operations['devices.list'].endpoint },
	jobs: {
		createHosted: operations['jobs.createHosted'].endpoint,
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		result: operations['jobs.result'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between each operation ID and its value.
// All three projections below preserve every ID and select fields from that same entry.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const screenshotbaseEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const screenshotbaseEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const screenshotbaseEndpointInputSchemas = project('input');
export const screenshotbaseEndpointOutputSchemas = project('output');
