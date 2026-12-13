import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { EmailListVerifyContext } from '../index';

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
		EmailListVerifyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success)
			throw new Error('Invalid EmailListVerify input for ' + description);
		const data = await send(ctx.key, wire(args.data));

		const parsed = output.safeParse(data);
		if (!parsed.success)
			throw new Error(
				'EmailListVerify returned an unexpected response for ' + description,
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const base = 'https://api.emaillistverify.com/api/';
const digits = z.string().regex(/^[1-9]\d*$/),
	jobId = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const count = z.int().nonnegative(),
	text = z.string().min(1),
	maybe = z.string().nullish(),
	date = z.iso.datetime({ offset: true });
const address = z.strictObject({ email: z.email() }),
	byId = z.strictObject({ id: digits });
const result = z.enum([
	'ok',
	'unknown',
	'dead_server',
	'invalid_mx',
	'email_disabled',
	'antispam_system',
	'ok_for_all',
	'smtp_protocol',
	'invalid_syntax',
	'disposable',
	'spamtrap',
]);
const flag = z.union([z.boolean(), z.enum(['true', 'false'])]).nullish();
const details = z.object({
	email: text,
	result,
	internalResult: maybe,
	mxServer: maybe,
	mxServerIp: maybe,
	esp: maybe,
	account: maybe,
	tag: maybe,
	isRole: flag,
	isFree: flag,
	isNoReply: flag,
	firstName: maybe,
	lastName: maybe,
	gender: maybe,
});
const quality = z.enum(['standard', 'high']);
const receipt = z.object({ id: jobId, email: z.email(), quality });
const schedule = z.object({
	id: count,
	name: text,
	status: z.enum(['pending', 'active', 'paused']),
	listId: count,
	frequency: z.enum(['daily', 'weekly', 'monthly']),
	dayOfWeek: count.nullable(),
	dayOfMonth: count.nullable(),
	hour: count,
	timezone: text,
	quality,
	deepScan: z.boolean(),
	nextRunAt: date.nullable(),
	createdAt: date,
});
function post(path: string, input: object) {
	return {
		url: base + path,
		method: 'POST' as const,
		body: JSON.stringify(input),
	};
}

const operations = {
	'account.getCredits': operation(
		'read',
		'Read on-demand and subscription credit balances',
		z.strictObject({}),
		z.object({
			onDemand: z.object({ available: count }),
			subscription: z.object({ available: count, expiresAt: date }).nullable(),
		}),
		() => ({ url: base + 'credits' }),
	),
	'email.verify': operation(
		'read',
		'Get a deliverability verdict for one credit',
		address,
		result,
		({ email }) => ({
			url: base + 'verifyEmail?email=' + encodeURIComponent(email),
		}),
	),
	'email.getDetails': operation(
		'read',
		'Get deliverability and mailbox metadata for one credit',
		address,
		details,
		({ email }) => ({
			url: base + 'verifyEmailDetailed?email=' + encodeURIComponent(email),
		}),
	),
	'jobs.create': operation(
		'read',
		'Queue verification of one address for one credit',
		z.strictObject({
			email: z.email(),
			quality: z.literal('standard').optional(),
		}),
		receipt,
		(input) => post('emailJobs', input),
	),
	'jobs.get': operation(
		'read',
		'Poll a single-address job for its verdict',
		z.strictObject({ id: jobId }),
		receipt.extend({
			status: z.enum(['processing', 'finished']),
			hasGreylist: z.boolean(),
			createdAt: date,
			finishedAt: date.nullish(),
			result: details.nullish(),
		}),
		({ id }) => ({ url: base + 'emailJobs/' + id }),
	),
	'contacts.find': operation(
		'read',
		'Find candidate addresses for five credits with a name or ten for domain only',
		z.strictObject({
			firstName: text.optional(),
			lastName: text.optional(),
			domain: z.hostname(),
		}),
		z.array(
			details.partial().extend({
				email: z.email(),
				confidence: z.enum(['unknown', 'low', 'medium', 'high']),
			}),
		),
		(input) => post('findContact', input),
	),
	'domains.checkDisposable': operation(
		'read',
		'Check a domain for disposable addresses for one credit',
		z.strictObject({ domain: z.hostname() }),
		z.object({
			domain: text,
			result: z.enum([
				'ok',
				'disposable',
				'dead_server',
				'invalid_mx',
				'unknown',
			]),
			internalResult: maybe,
			mxServer: maybe,
			mxServerIp: maybe,
		}),
		({ domain }) => ({
			url: base + 'checkDisposable?domain=' + domain,
			method: 'POST',
		}),
	),
	'domains.checkBlocklists': operation(
		'read',
		'Check sender reputation for up to ten credits',
		z.strictObject({ value: z.union([z.hostname(), z.ipv4(), z.ipv6()]) }),
		z.object({
			type: z.enum(['IPv4', 'IPv6', 'Domain']),
			value: text,
			blacklists: z.array(z.object({ name: text, url: text, domain: text })),
		}),
		(input) => post('checkBlacklists', input),
	),
	'lists.upload': operation(
		'destructive',
		'Verify a CSV or TXT list for one credit per unique valid address plus up to three per Deep Scan retry',
		z.strictObject({
			filename: z.string().regex(/^[\w .-]+\.(csv|txt)$/i),
			content: text.refine(
				(v) =>
					Buffer.byteLength(v) <= 100000000 &&
					v.trimEnd().split(/\r?\n/).length <= 1000000,
			),
			quality: z.literal('standard').optional(),
			deepScan: z.boolean().optional(),
		}),
		digits,
		({ filename, content, quality, deepScan }) => {
			const body = new FormData();
			body.append(
				'file_contents',
				new Blob([content], {
					type: filename.toLowerCase().endsWith('.csv')
						? 'text/csv'
						: 'text/plain',
				}),
				filename,
			);
			if (quality) body.append('quality', quality);
			if (deepScan !== undefined) body.append('deepScan', String(deepScan));
			return { url: base + 'verifyApiFile', method: 'POST', body };
		},
	),
	'lists.getProgress': operation(
		'read',
		'Poll verification progress and credits charged',
		byId,
		z.object({
			status: z.enum([
				'uploaded',
				'processing',
				'finished',
				'inQueue',
				'starting',
				'error',
			]),
			progress: z.number().min(0).max(100),
			quality,
			deepScan: z.object({ scheduled: z.boolean(), applied: z.boolean() }),
			credits: z.object({
				charged: count.nullable(),
				returned: count.nullable(),
			}),
			name: text,
			createdAt: date,
			updatedAt: date,
		}),
		({ id }) => ({ url: base + 'maillists/' + id + '/progress' }),
	),
	'lists.reverify': operation(
		'destructive',
		'Start Deep Scan for up to three credits per unresolved address',
		byId,
		z.object({
			id: z.int().positive(),
			status: z.enum(['starting', 'inQueue']),
		}),
		({ id }) => ({
			url: base + 'maillists/' + id + '/reverify',
			method: 'POST',
		}),
	),
	'lists.download': operation(
		'read',
		'Download the default CSV result columns for a completed list',
		z.strictObject({
			id: digits,
			results: z.array(result).nonempty().optional(),
		}),
		z.string().regex(/^\uFEFF*"?ELV Result"?(?:[,;\r\n]|$)/i),
		({ id, results }) => ({
			url:
				base +
				'maillists/' +
				id +
				'?format=csv' +
				(results ? '&results=' + encodeURIComponent(results.join(',')) : ''),
		}),
	),
	'lists.delete': operation(
		'destructive',
		'Permanently delete a verified list',
		byId,
		z.object({ deleted: z.literal(true) }),
		({ id }) => ({ url: base + 'maillists/' + id, method: 'DELETE' }),
	),
	'schedules.list': operation(
		'read',
		'List recurring verification schedules without webhook URLs',
		z.strictObject({}),
		z.object({ schedules: z.array(schedule) }),
		() => ({ url: base + 'schedules' }),
	),
	'schedules.get': operation(
		'read',
		'Get one verification schedule',
		byId,
		schedule,
		({ id }) => ({ url: base + 'schedules/' + id }),
	),
	'schedules.listRuns': operation(
		'read',
		'Read run history and credit charges',
		byId,
		z.object({
			runs: z.array(
				z.object({
					id: count,
					scheduledFor: date,
					status: text,
					listId: count.nullable(),
					counts: z
						.object({
							total: count,
							valid: count,
							invalid: count,
							risky: count,
							unknown: count,
						})
						.nullish(),
					credits: z
						.object({ charged: count.nullish(), needed: count.nullish() })
						.nullish(),
				}),
			),
		}),
		({ id }) => ({ url: base + 'schedules/' + id + '/runs' }),
	),
	'schedules.delete': operation(
		'destructive',
		'Permanently remove a recurring verification schedule',
		byId,
		z.object({ deleted: z.literal(true) }),
		({ id }) => ({ url: base + 'schedules/' + id, method: 'DELETE' }),
	),
};
export const emaillistverifyEndpoints = {
	account: { getCredits: operations['account.getCredits'].endpoint },
	email: {
		verify: operations['email.verify'].endpoint,
		getDetails: operations['email.getDetails'].endpoint,
	},
	jobs: {
		create: operations['jobs.create'].endpoint,
		get: operations['jobs.get'].endpoint,
	},
	contacts: { find: operations['contacts.find'].endpoint },
	domains: {
		checkDisposable: operations['domains.checkDisposable'].endpoint,
		checkBlocklists: operations['domains.checkBlocklists'].endpoint,
	},
	lists: {
		upload: operations['lists.upload'].endpoint,
		getProgress: operations['lists.getProgress'].endpoint,
		reverify: operations['lists.reverify'].endpoint,
		download: operations['lists.download'].endpoint,
		delete: operations['lists.delete'].endpoint,
	},
	schedules: {
		list: operations['schedules.list'].endpoint,
		get: operations['schedules.get'].endpoint,
		listRuns: operations['schedules.listRuns'].endpoint,
		delete: operations['schedules.delete'].endpoint,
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
export const emaillistverifyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const emaillistverifyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const emaillistverifyEndpointInputSchemas = project('input');
export const emaillistverifyEndpointOutputSchemas = project('output');
