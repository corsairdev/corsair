import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { MailerCheckContext } from '../index';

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
		MailerCheckContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const args = input.safeParse(raw);
		if (!args.success)
			throw new Error('Invalid MailerCheck input for ' + description);
		const data = await send(ctx.key, wire(args.data));

		const parsed = output.safeParse(data);
		if (!parsed.success)
			throw new Error(
				'MailerCheck returned an unexpected response for ' + description,
			);
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const base = 'https://app.mailercheck.com/api/';
const id = z.int().positive(),
	count = z.int().nonnegative(),
	text = z.string().min(1),
	maybe = z.string().nullish();
const token = z.string().regex(/^[A-Za-z0-9_-]+$/);
const empty = z.strictObject({}),
	address = z.strictObject({ email: z.email() }),
	byId = z.strictObject({ id });
const result = z.enum([
	'valid',
	'unknown',
	'catch_all',
	'mailbox_full',
	'role',
	'syntax_error',
	'typo',
	'mailbox_not_found',
	'disposable',
	'blocked',
	'error',
]);
const task = z.object({
	id: token,
	state: text,
	result: result.nullable(),
	errors: z.array(z.string()).nullish(),
});
const list = z.object({
	id,
	account_id: id.optional(),
	user_id: id.optional(),
	name: text,
	count: count.nullish(),
	source: maybe,
	type: maybe,
	verification_started: maybe,
	verification_ended: maybe,
	created_at: maybe,
	updated_at: maybe,
	status: z.object({ name: text, count: count.nullish() }),
	statistics: z.partialRecord(result, count).nullish(),
});
const paging = { limit: id.optional(), page: id.optional() };
const pageNumber = z.union([id, z.string().regex(/^[1-9][0-9]*$/)]);
function query(params: Record<string, number | string | undefined>) {
	const search = new URLSearchParams();
	for (const [key, value] of Object.entries(params))
		if (value !== undefined) search.set(key, String(value));
	return search.size ? '?' + search.toString() : '';
}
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
		'Read the remaining credit balance',
		empty,
		z.object({ total: count }),
		() => ({ url: base + 'credits' }),
	),
	'account.get': operation(
		'read',
		'Read account details',
		empty,
		z.object({
			id,
			name: text,
			credits: count,
			created_at: maybe,
			updated_at: maybe,
			deleted_at: maybe,
			first_name: maybe,
			last_name: maybe,
			company: maybe,
			address: maybe,
			city: maybe,
			country: maybe,
			postal_code: maybe,
			region: maybe,
			vat: maybe,
			registration: maybe,
			currency: maybe,
		}),
		() => ({ url: base + 'account' }),
	),
	'account.getUser': operation(
		'read',
		'Read the user associated with the token',
		empty,
		z.object({
			id,
			name: text,
			last_name: maybe,
			email: z.email(),
			email_verified_at: maybe,
			subscribed_newsletter: z.literal([0, 1]).optional(),
			created_at: maybe,
			updated_at: maybe,
			terms_accepted_at: maybe,
		}),
		() => ({ url: base + 'user' }),
	),
	'email.verify': operation(
		'read',
		'Verify one address using a credit',
		address,
		z.object({ status: result }),
		(input) => post('check/single', input),
	),
	'email.submit': operation(
		'read',
		'Queue one verification using a credit',
		address,
		task,
		(input) => post('check/single-async', input),
	),
	'email.getResult': operation(
		'read',
		'Poll a queued verification',
		z.strictObject({ verification_id: token }),
		task,
		({ verification_id }) => ({
			url: base + 'check/single-async/' + verification_id,
		}),
	),
	'lists.list': operation(
		'read',
		'Page through account lists',
		z.strictObject(paging),
		z.object({
			data: z.array(list),
			meta: z.object({
				current_page: id,
				last_page: count,
				total: count,
				per_page: id,
				from: count.nullish(),
				to: count.nullish(),
			}),
		}),
		(input) => ({ url: base + 'lists' + query(input) }),
	),
	'lists.get': operation(
		'read',
		'Get list details and verification statistics',
		byId,
		list,
		({ id }) => ({ url: base + 'lists/' + id }),
	),
	'lists.create': operation(
		'write',
		'Create a list from email addresses without starting verification',
		z.strictObject({ name: text, emails: z.array(z.email()).nonempty() }),
		list,
		(input) => post('lists', input),
	),
	'lists.upload': operation(
		'write',
		'Upload a CSV or TXT list without starting verification',
		z.strictObject({
			filename: z.string().regex(/^[\w .-]+\.(csv|txt)$/i),
			content: text,
		}),
		list,
		({ filename, content }) => {
			const body = new FormData();
			body.append(
				'file',
				new Blob([content], {
					type: filename.toLowerCase().endsWith('.csv')
						? 'text/csv'
						: 'text/plain',
				}),
				filename,
			);
			return { url: base + 'lists/upload', method: 'POST', body };
		},
	),
	'lists.verify': operation(
		'destructive',
		'Start bulk verification and spend credits for the list',
		byId,
		list,
		({ id }) => ({ url: base + 'lists/' + id + '/verify', method: 'PUT' }),
	),
	'lists.getResults': operation(
		'read',
		'Page through results with an optional verification filter',
		z.strictObject({ id, ...paging, result: result.optional() }),
		z.object({
			total: count,
			page: pageNumber,
			limit: pageNumber,
			has_more_pages: z.boolean(),
			last_page: count,
			result: maybe,
			emails: z.array(
				z.object({
					id,
					address: text,
					line: count,
					checked: z.literal([0, 1]),
					result: result.nullable(),
					created_at: maybe,
					updated_at: maybe,
				}),
			),
		}),
		({ id, ...params }) => ({
			url: base + 'lists/' + id + '/results' + query(params),
		}),
	),
	'lists.delete': operation(
		'destructive',
		'Permanently delete a list',
		byId,
		z.object({ deleted: z.literal(true) }),
		({ id }) => ({ url: base + 'lists/' + id, method: 'DELETE' }),
	),
};
export const mailercheckEndpoints = {
	account: {
		getCredits: operations['account.getCredits'].endpoint,
		get: operations['account.get'].endpoint,
		getUser: operations['account.getUser'].endpoint,
	},
	email: {
		verify: operations['email.verify'].endpoint,
		submit: operations['email.submit'].endpoint,
		getResult: operations['email.getResult'].endpoint,
	},
	lists: {
		list: operations['lists.list'].endpoint,
		get: operations['lists.get'].endpoint,
		create: operations['lists.create'].endpoint,
		upload: operations['lists.upload'].endpoint,
		verify: operations['lists.verify'].endpoint,
		getResults: operations['lists.getResults'].endpoint,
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
export const mailercheckEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const mailercheckEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mailercheckEndpointInputSchemas = project('input');
export const mailercheckEndpointOutputSchemas = project('output');
