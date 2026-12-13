import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { BounceBanContext } from '../index';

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
		BounceBanContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success)
			throw new Error('Invalid BounceBan input for ' + description);
		const data = await send(ctx.key, wire(args.data));

		const parsed = output.safeParse(data);
		if (!parsed.success)
			throw new Error(
				'BounceBan returned an unexpected response for ' + description,
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const base = 'https://api.bounceban.com/v1/';
const text = z.string().min(1),
	id = text,
	count = z.int().nonnegative(),
	ok = z.literal('ok');
const byId = z.strictObject({ id }),
	mode = z.enum(['regular', 'deepverify']).optional(),
	disable_catchall_verify = z.enum(['0', '1']).optional(),
	greylisting_bypass = z.enum(['auto', 'speed', 'robust']).optional();
const verdict = z.enum(['deliverable', 'risky', 'undeliverable', 'unknown']);
const completed = z.object({
	status: z.literal('success'),
	email: text,
	result: verdict,
	score: z.number().min(-1).max(100),
	is_disposable: z.boolean().nullish(),
	is_accept_all: z.boolean().nullish(),
	is_role: z.boolean().nullish(),
	is_free: z.boolean().nullish(),
	mx_records: z.array(z.string()).nullish(),
	smtp_provider: z.string().nullish(),
	verify_at: z.string().nullish(),
});
const single = z.union([
	completed.extend({
		id,
		credits_consumed: z.number().optional(),
		credits_remaining: z.number().optional(),
	}),
	z.object({
		id,
		status: z.enum(['queue', 'verifying']),
		try_again_at: count.optional(),
		msg: text.optional(),
	}),
]);
const receipt = z.object({ id, credits_remaining: z.number() });
const results = z.object({
	result: ok,
	items: z.array(
		z.union([
			completed,
			z.object({ email: text, status: z.literal('canceled') }),
		]),
	),
});
function get(
	path: string,
	params: Record<string, number | string | undefined>,
) {
	const search = new URLSearchParams();
	for (const [key, value] of Object.entries(params))
		if (value !== undefined) search.set(key, String(value));
	return { url: base + path + '?' + search.toString() };
}
function post(path: string, input: object) {
	return {
		url: base + 'verify/' + path,
		method: 'POST' as const,
		body: JSON.stringify(input),
	};
}

const operations = {
	'account.get': operation(
		'read',
		'Get the verification credit balance and request limits',
		z.strictObject({}),
		z.object({
			owner_email: z.email(),
			available_credits: z.number(),
			rate_limit: z.array(z.object({ api: text, limit: text })),
		}),
		() => ({ url: base + 'account' }),
	),
	'email.check': operation(
		'read',
		'Check domain type or syntax using one separate Check Plan credit',
		z
			.strictObject({ email: text.optional(), domain: z.hostname().optional() })
			.refine((v) => !!(v.email || v.domain)),
		z.object({
			status: z.literal('success'),
			domain_type: z.enum(['work', 'free', 'disposable']),
			username_type: z.enum(['role', 'personal']).optional(),
			syntax_valid: z.boolean().optional(),
			credits_consumed: z.number(),
			credits_remaining: z.number(),
		}),
		(input) => get('check', input),
	),
	'email.verify': operation(
		'read',
		'Spend one credit to verify an address once and poll if queued',
		z.strictObject({ email: z.email(), mode, disable_catchall_verify }),
		single,
		(input) => get('verify/single', input),
	),
	'email.getResult': operation(
		'read',
		'Poll at most ten times per ID in five minutes without resubmitting',
		byId,
		single,
		(input) => get('verify/single/status', input),
	),
	'bulk.create': operation(
		'destructive',
		'Submit a verification task using one credit per address',
		z.strictObject({
			emails: z.array(z.email()).min(1).max(500000),
			name: text.optional(),
			mode,
			greylisting_bypass,
			disable_catchall_verify,
		}),
		receipt,
		(input) => post('bulk', input),
	),
	'bulk.upload': operation(
		'destructive',
		'Upload CSV data for verification using one credit per address',
		z.strictObject({
			filename: z.string().regex(/^[\w .-]+\.csv$/i),
			content: text.refine((v) => Buffer.byteLength(v) <= 25000000),
			name: text.optional(),
			email_column: count.optional(),
			mode_column: count.optional(),
			greylisting_bypass,
			disable_catchall_verify,
		}),
		receipt,
		({ filename, content, ...params }) => {
			const body = new FormData();
			for (const [k, v] of Object.entries(params))
				if (v !== undefined) body.append(k, String(v));
			body.append('file', new Blob([content], { type: 'text/csv' }), filename);
			return { url: base + 'verify/bulk/file', method: 'POST', body };
		},
	),
	'bulk.getStatus': operation(
		'read',
		'Read task progress, verification totals and refunds',
		byId,
		z.object({
			id,
			status: z.enum(['importing', 'queue', 'queued', 'verifying', 'finished']),
			total_count: count,
			finished_count: count.optional(),
			pushed_count: count.optional(),
			deliverable_count: count.optional(),
			undeliverable_count: count.optional(),
			risky_count: count.optional(),
			unknown_count: count.optional(),
			catchall_count: count.optional(),
			credits_consumed: z.number().optional(),
			credits_remaining: z.number().optional(),
			stopped: z.boolean().optional(),
			not_verified_count: count.optional(),
		}),
		(input) => get('verify/bulk/status', input),
	),
	'bulk.getResults': operation(
		'read',
		'Get results for up to 100 addresses from a finished task',
		z.strictObject({ id, emails: z.array(z.email()).min(1).max(100) }),
		results,
		(input) => post('bulk/emails', input),
	),
	'bulk.listResults': operation(
		'read',
		'Read a page of verified rows and pass the cursor back until null',
		z.strictObject({
			id,
			state: verdict.optional(),
			cursor: text.optional(),
			page_size: z.int().min(100).max(3000).optional(),
			retrieve_all: z.literal('1').optional(),
		}),
		results.extend({ cursor: text.nullable() }),
		(input) => get('verify/bulk/dump', input),
	),
	'bulk.stop': operation(
		'destructive',
		'Stop a running verification and refund unverified addresses',
		byId,
		z.object({
			result: ok,
			id,
			status: z.enum(['verifying', 'finished']),
			stopped: z.literal(true),
			msg: text.optional(),
		}),
		(input) => post('bulk/stop', input),
	),
	'bulk.delete': operation(
		'destructive',
		'Permanently delete a task and its results',
		byId,
		z.object({ result: ok }),
		(input) => post('bulk/destroy', input),
	),
};
export const bouncebanEndpoints = {
	account: { get: operations['account.get'].endpoint },
	email: {
		check: operations['email.check'].endpoint,
		verify: operations['email.verify'].endpoint,
		getResult: operations['email.getResult'].endpoint,
	},
	bulk: {
		create: operations['bulk.create'].endpoint,
		upload: operations['bulk.upload'].endpoint,
		getStatus: operations['bulk.getStatus'].endpoint,
		getResults: operations['bulk.getResults'].endpoint,
		listResults: operations['bulk.listResults'].endpoint,
		stop: operations['bulk.stop'].endpoint,
		delete: operations['bulk.delete'].endpoint,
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
export const bouncebanEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const bouncebanEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const bouncebanEndpointInputSchemas = project('input');
export const bouncebanEndpointOutputSchemas = project('output');
