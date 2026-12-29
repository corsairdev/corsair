import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { BouncifyContext } from '../index';

function operation<
	I extends z.ZodType,
	O extends z.ZodType,
	L extends 'read' | 'write' | 'destructive',
>(
	riskLevel: L,
	description: string,
	input: I,
	output: O,
	wire: (args: z.output<I>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		BouncifyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success)
			throw new Error('Invalid Bouncify input for ' + description);
		const data = await send(ctx.key, wire(args.data));

		const parsed = output.safeParse(data);
		if (!parsed.success)
			throw new Error(
				'Bouncify returned an unexpected response for ' + description,
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const base = 'https://api.bouncify.io/v1/';
const ok = z.literal(true);
const count = z.int().nonnegative();
const bit = z.literal([0, 1]);
const job_id = z.string().regex(/^[A-Za-z0-9_-]+$/);
const job = z.strictObject({ job_id });
const receipt = z.object({ success: ok, job_id, message: z.string() });
const metrics = z.object({
	disposable: count,
	role_based: count,
	spamtrap: count,
	syntax_error: count,
	common_isp: count,
});
const totals = z.object({
	deliverable: count,
	undeliverable: count,
	accept_all: count,
	unknown: count,
});

const operations = {
	'account.getBalance': operation(
		'read',
		'Read remaining verification credits',
		z.strictObject({}),
		z.object({
			success: ok,
			credits_info: z.object({ credits_remaining: count }),
		}),
		() => ({ url: base + 'info' }),
	),
	'email.verify': operation(
		'read',
		'Verify one address for a credit with a timeout in milliseconds',
		z.strictObject({
			email: z.email(),
			timeout: z.int().min(30000).max(180000).optional(),
		}),
		z.object({
			success: ok,
			result: z.enum(['accept all', 'deliverable', 'undeliverable', 'unknown']),
			message: z.string(),
			email: z.email(),
			user: z.string(),
			domain: z.string(),
			accept_all: z.literal([0, 1, 2]),
			role: bit,
			free_email: bit,
			disposable: bit,
			spamtrap: bit,
		}),
		({ email, timeout }) => ({
			url:
				base +
				'verify?email=' +
				encodeURIComponent(email) +
				(timeout ? '&timeout=' + timeout : ''),
		}),
	),
	'lists.upload': operation(
		'destructive',
		'Upload email rows and optionally spend credits immediately on automatic verification',
		z
			.strictObject({
				auto_verify: z.enum(['true', 'false']).optional(),
				emails: z
					.array(z.object({ email: z.email() }).catchall(z.string()))
					.min(1)
					.max(500000),
			})
			.refine((v) => Buffer.byteLength(JSON.stringify(v)) <= 10000000),
		receipt,
		(input) => ({
			url: base + 'bulk',
			method: 'POST',
			body: JSON.stringify(input),
		}),
	),
	'lists.start': operation(
		'destructive',
		'Start irreversible bulk verification and spend credits',
		job,
		receipt,
		({ job_id }) => ({
			url: base + 'bulk/' + job_id,
			method: 'PATCH',
			body: JSON.stringify({ action: 'start' }),
		}),
	),
	'lists.getStatus': operation(
		'read',
		'Check progress and delivery counts for a job',
		job,
		z
			.object({
				job_id,
				success: ok,
				status: z.string().min(1),
				created_at: z.string().optional(),
				total: count.optional(),
				verified: count.optional(),
				pending: count.optional(),
				analysis: metrics.optional(),
				results: totals.optional(),
				message: z.string().optional(),
			})
			.or(
				z.object({
					job_id,
					success: z.literal(false),
					status: z.literal('ready'),
					credit_error: z.string().trim().min(1),
					created_at: z.string().optional(),
					total: count.optional(),
					message: z.string().optional(),
				}),
			),
		({ job_id }) => ({ url: base + 'bulk/' + job_id }),
	),
	'lists.download': operation(
		'read',
		'Download verified rows as CSV with optional result filters',
		z.strictObject({
			jobId: job_id,
			filterResult: z
				.array(
					z.enum(['deliverable', 'undeliverable', 'accept_all', 'unknown']),
				)
				.nonempty()
				.optional(),
		}),
		z.string().refine((text) => {
			const columns = text
				.split(/\r?\n/, 1)[0]
				?.replaceAll('"', '')
				.split(',')
				.map((v) => v.trim());
			return (
				columns?.includes('Email') && columns.includes('Verification Result')
			);
		}),
		({ jobId, filterResult }) => ({
			url: base + 'download?jobId=' + jobId,
			method: 'POST',
			contentType: 'text/csv',
			body: filterResult ? JSON.stringify({ filterResult }) : undefined,
		}),
	),
	'lists.delete': operation(
		'destructive',
		'Permanently delete a list and its results',
		job,
		receipt,
		({ job_id }) => ({ url: base + 'bulk/' + job_id, method: 'DELETE' }),
	),
};
export const bouncifyEndpoints = {
	account: { getBalance: operations['account.getBalance'].endpoint },
	email: { verify: operations['email.verify'].endpoint },
	lists: {
		upload: operations['lists.upload'].endpoint,
		start: operations['lists.start'].endpoint,
		getStatus: operations['lists.getStatus'].endpoint,
		download: operations['lists.download'].endpoint,
		delete: operations['lists.delete'].endpoint,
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
export const bouncifyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const bouncifyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const bouncifyEndpointInputSchemas = project('input');
export const bouncifyEndpointOutputSchemas = project('output');
