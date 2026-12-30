import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { call } from '../client';
import type { WhatConvertsContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';

const id = z.union([z.int().positive(), z.string().regex(/^[1-9]\d*$/)]);
const text = z.string().trim().min(1);
const date = z.union([z.iso.date(), z.iso.datetime()]);
const order = z.enum(['asc', 'desc']).optional();
const page_number = z.int().positive().optional();
const perPage = z.int().min(1).max(250).optional();
const dates = {
	start_date: date.optional(),
	end_date: date.optional(),
	order,
	page_number,
};
const agency = { account_id: id.optional(), profile_id: id.optional() };
const profile = { account_id: id, profile_id: id };
const value = z.enum(['has_value', 'no_value']).optional();
const leadType = z.enum([
	'appointment',
	'chat',
	'email',
	'event',
	'other',
	'phone_call',
	'text_message',
	'transaction',
	'web_form',
]);
const attribution = {
	lead_source: text.optional(),
	lead_medium: text.optional(),
	lead_campaign: text.optional(),
	lead_content: text.optional(),
	lead_keyword: text.optional(),
};
const quotable = z.enum(['yes', 'no', 'pending', 'not_set']).optional();
const customer_journey = z.boolean().optional();
const phone = z.string().regex(/^\+[1-9]\d{1,14}$/);
const filter = z
	.strictObject({
		...dates,
		...agency,
		...attribution,
		leads_per_page: z.int().min(1).max(2500).optional(),
		lead_type: leadType.optional(),
		lead_status: z.enum(['repeat', 'unique']).optional(),
		quotable,
		quote_value: value,
		sales_value: value,
		phone_number: phone.optional(),
		email_address: z.email().optional(),
		user_id: text.optional(),
		spam: z.boolean().optional(),
		duplicate: z.boolean().optional(),
		customer_journey,
	})
	.refine((a) => {
		if (!a.start_date || !a.end_date) return true;
		const span = Date.parse(a.end_date) - Date.parse(a.start_date);
		return span >= 0 && span <= 400 * 86400000;
	});
const fields = z
	.record(text, z.union([z.string(), z.number(), z.boolean()]))
	.optional();
const url = z.url({ protocol: /^https?$/ }).refine((v) => {
	if (!URL.canParse(v)) return false;
	const u = new URL(v);
	return !u.username && !u.password;
});
const changes = {
	quotable,
	quote_value: z.number().optional(),
	sales_value: z.number().optional(),
	lead_url: url.optional(),
	additional_fields: fields,
	custom_fields: fields,
};
const create = z.strictObject({
	...changes,
	...attribution,
	lead_type: leadType,
	send_notification: z.boolean(),
	profile_id: id.optional(),
	date_created: z.iso.datetime().optional(),
	email_address: z.email().optional(),
	phone_number: phone.optional(),
	user_id: text.optional(),
	gclid: text.optional(),
	msclkid: text.optional(),
	fbclid: text.optional(),
	fbpid: text.optional(),
	landing_url: url.optional(),
	operating_system: text.optional(),
	browser: text.optional(),
	device_type: text.optional(),
	device_make: text.optional(),
	form_name: text.optional(),
	phone_name: text.optional(),
	tracking_number: phone.optional(),
	destination_number: phone.optional(),
	caller_number: phone.optional(),
	caller_name: text.optional(),
	call_duration_seconds: z.int().nonnegative().optional(),
	city: text.optional(),
	zip: text.optional(),
	state: text.optional(),
	country: text.optional(),
	answer_status: z.enum(['Answered', 'No Answer', 'Busy']).optional(),
	line_type: text.optional(),
	call_transcription: text.optional(),
	voicemail_transcription: text.optional(),
	message: text.optional(),
	event_category: text.optional(),
	event_action: text.optional(),
	event_label: text.optional(),
	transaction_id: text.optional(),
	transaction_tax: z.number().optional(),
	transaction_shipping: z.number().optional(),
	sender_name: text.optional(),
	email_subject: text.optional(),
	email_message: text.optional(),
});
const notifications = {
	chats: z.boolean().optional(),
	emails: z.boolean().optional(),
	events: z.boolean().optional(),
	other: z.boolean().optional(),
	phone_calls: z.boolean().optional(),
	text_messages: z.boolean().optional(),
	transactions: z.boolean().optional(),
	web_forms: z.boolean().optional(),
	reports: z.boolean().optional(),
};
const userSettings = {
	role_id: z.int().positive().optional(),
	new_account_notifications: z.strictObject(notifications).optional(),
};
const assignment = { account_id: z.int().positive(), ...notifications };
const createUser = z.strictObject({
	user_type: z.enum(['master_account_user', 'account_user']),
	email: z.email(),
	...userSettings,
	accounts: z
		.array(
			z.strictObject({ ...assignment, role_id: z.int().positive().optional() }),
		)
		.optional(),
});
const editUser = z
	.strictObject({
		user_id: z.int().positive(),
		...userSettings,
		accounts: z
			.array(
				z.strictObject({
					...assignment,
					role_id: z.union([z.int().positive(), z.literal(false)]).optional(),
				}),
			)
			.min(1)
			.optional(),
	})
	.refine((v) => !!(v.role_id || v.new_account_notifications || v.accounts));

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (key: string, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'write' | 'destructive',
) {
	const endpoint: CorsairEndpoint<
		WhatConvertsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('WhatConverts', input, parsed.error);
		const result = output.safeParse(await run(ctx.key, parsed.data));
		if (!result.success)
			throw new Error(
				'Invalid WhatConverts response. Check the account before resubmitting a change.',
			);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'leads.list': operation(
		filter,
		r.leads,
		'Search leads by creation date, contact, attribution, value, type or status. The default start date is today in UTC.',
		(key, query) => call(key, 'leads', { method: 'GET', query }),
		'read',
	),
	'leads.get': operation(
		z.strictObject({ lead_id: id, customer_journey }),
		z.union([r.lead, r.leads]),
		'Read one lead and optionally include the customer journey on an Elite plan.',
		(key, { lead_id, ...query }) =>
			call(key, 'leads/' + lead_id, { method: 'GET', query }),
		'read',
	),
	'leads.create': operation(
		create,
		r.lead,
		'Record an authorized lead. Select whether to send a notification and supply the profile ID for an agency key.',
		(key, body) => call(key, 'leads', { method: 'POST', body }),
		'destructive',
	),
	'leads.update': operation(
		z
			.strictObject({ lead_id: id, ...changes })
			.refine(({ lead_id, ...data }) =>
				Object.values(data).some((v) => v !== undefined),
			),
		r.lead,
		'Update qualification, quote and sales values, page URL or custom fields.',
		(key, { lead_id, ...body }) =>
			call(key, 'leads/' + lead_id, { method: 'POST', body }),
		'write',
	),
	'accounts.list': operation(
		z.strictObject({ ...dates, accounts_per_page: perPage }),
		r.accounts,
		'List accounts visible to this master account key.',
		(key, query) => call(key, 'accounts', { method: 'GET', query }),
		'read',
	),
	'accounts.get': operation(
		z.strictObject({ account_id: id }),
		z.union([r.account, r.accounts]),
		'Read details for one account by ID.',
		(key, { account_id, ...query }) =>
			call(key, 'accounts/' + account_id, { method: 'GET', query }),
		'read',
	),
	'accounts.create': operation(
		z.strictObject({
			account_name: text,
			create_profile: z.boolean().optional(),
		}),
		r.account,
		'Create a tracking account.',
		(key, body) => call(key, 'accounts', { method: 'POST', body }),
		'write',
	),
	'accounts.update': operation(
		z.strictObject({ account_id: id, account_name: text }),
		r.account,
		'Rename the selected account.',
		(key, { account_id, ...body }) =>
			call(key, 'accounts/' + account_id, { method: 'POST', body }),
		'write',
	),
	'accounts.delete': operation(
		z.strictObject({ account_id: id }),
		z.object({ account_id: id }),
		'Permanently delete the account and all of its tracking numbers, leads and settings.',
		(key, { account_id }) =>
			call(key, 'accounts/' + account_id, { method: 'DELETE' }),
		'destructive',
	),
	'profiles.list': operation(
		z.strictObject({ account_id: id, ...dates, profiles_per_page: perPage }),
		r.profiles,
		'List profiles within an account.',
		(key, { account_id, ...query }) =>
			call(key, 'accounts/' + account_id + '/profiles', {
				method: 'GET',
				query,
			}),
		'read',
	),
	'profiles.get': operation(
		z.strictObject({ account_id: id, profile_id: id }),
		z.union([r.profile, r.profiles]),
		'Read details for one profile by ID.',
		(key, { account_id, profile_id, ...query }) =>
			call(key, 'accounts/' + account_id + '/profiles/' + profile_id, {
				method: 'GET',
				query,
			}),
		'read',
	),
	'profiles.create': operation(
		z.strictObject({ account_id: id, profile_name: text }),
		r.profile,
		'Create a tracking profile.',
		(key, { account_id, ...body }) =>
			call(key, 'accounts/' + account_id + '/profiles', {
				method: 'POST',
				body,
			}),
		'write',
	),
	'profiles.update': operation(
		z.strictObject({ account_id: id, profile_id: id, profile_name: text }),
		r.profile,
		'Rename the selected profile.',
		(key, { account_id, profile_id, ...body }) =>
			call(key, 'accounts/' + account_id + '/profiles/' + profile_id, {
				method: 'POST',
				body,
			}),
		'write',
	),
	'profiles.delete': operation(
		z.strictObject({ account_id: id, profile_id: id }),
		z.object({ profile_id: id }),
		'Permanently delete the profile and all of its tracking numbers, leads and settings.',
		(key, { account_id, profile_id }) =>
			call(key, 'accounts/' + account_id + '/profiles/' + profile_id, {
				method: 'DELETE',
			}),
		'destructive',
	),
	'users.list': operation(
		z.strictObject({
			user_type: z
				.enum([
					'master_account',
					'account',
					'master_account_user',
					'account_user',
				])
				.optional(),
			...dates,
			users_per_page: perPage,
		}),
		r.users,
		'List users visible to this master account key.',
		(key, query) => call(key, 'users', { method: 'GET', query }),
		'read',
	),
	'users.get': operation(
		z.strictObject({ user_id: id }),
		z.union([r.user, r.users]),
		'Read details for one user by ID.',
		(key, { user_id, ...query }) =>
			call(key, 'users/' + user_id, { method: 'GET', query }),
		'read',
	),
	'roles.list': operation(
		z.strictObject({
			role_type: z
				.enum([
					'master_account',
					'account',
					'master_account_role',
					'account_role',
				])
				.optional(),
			page_number,
			order,
			roles_per_page: perPage,
		}),
		r.roles,
		'List roles visible to this master account key.',
		(key, query) => call(key, 'roles', { method: 'GET', query }),
		'read',
	),
	'roles.get': operation(
		z.strictObject({ role_id: id }),
		r.roleDetail,
		'Read details for one role by ID.',
		(key, { role_id, ...query }) =>
			call(key, 'roles/' + role_id, { method: 'GET', query }),
		'read',
	),
	'users.create': operation(
		createUser,
		r.user,
		'Invite a user and configure account access and notifications.',
		(key, body) => call(key, 'users', { method: 'POST', body }),
		'destructive',
	),
	'users.update': operation(
		editUser,
		r.user,
		'Change roles, access or notification settings. A false account role removes access.',
		(key, body) => call(key, 'users', { method: 'POST', body }),
		'destructive',
	),
	'numbers.list': operation(
		z.strictObject({ ...agency, page_number, numbers_per_page: perPage }),
		r.numbers,
		'List tracked phone numbers by account or profile.',
		(key, query) => call(key, 'tracking/numbers', { method: 'GET', query }),
		'read',
	),
	'numbers.delete': operation(
		z.strictObject({ phone_number_id: id }),
		z.object({ phone_number_id: id }),
		'Stop tracking this phone number.',
		(key, { phone_number_id }) =>
			call(key, 'tracking/numbers/' + phone_number_id, { method: 'DELETE' }),
		'destructive',
	),
	'forms.list': operation(
		z.strictObject({ ...agency, page_number, forms_per_page: perPage }),
		r.forms,
		'List tracked web forms by account or profile.',
		(key, query) => call(key, 'tracking/forms', { method: 'GET', query }),
		'read',
	),
	'forms.delete': operation(
		z.strictObject({ form_id: id }),
		z.object({ form_id: id }),
		'Stop tracking this web form.',
		(key, { form_id }) =>
			call(key, 'tracking/forms/' + form_id, { method: 'DELETE' }),
		'destructive',
	),
};
export const whatconvertsEndpoints = {
	leads: {
		list: operations['leads.list'].endpoint,
		get: operations['leads.get'].endpoint,
		create: operations['leads.create'].endpoint,
		update: operations['leads.update'].endpoint,
	},
	accounts: {
		list: operations['accounts.list'].endpoint,
		get: operations['accounts.get'].endpoint,
		create: operations['accounts.create'].endpoint,
		update: operations['accounts.update'].endpoint,
		delete: operations['accounts.delete'].endpoint,
	},
	profiles: {
		list: operations['profiles.list'].endpoint,
		get: operations['profiles.get'].endpoint,
		create: operations['profiles.create'].endpoint,
		update: operations['profiles.update'].endpoint,
		delete: operations['profiles.delete'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
		create: operations['users.create'].endpoint,
		update: operations['users.update'].endpoint,
	},
	roles: {
		list: operations['roles.list'].endpoint,
		get: operations['roles.get'].endpoint,
	},
	numbers: {
		list: operations['numbers.list'].endpoint,
		delete: operations['numbers.delete'].endpoint,
	},
	forms: {
		list: operations['forms.list'].endpoint,
		delete: operations['forms.delete'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const whatconvertsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const whatconvertsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const whatconvertsEndpointInputSchemas = project('input');
export const whatconvertsEndpointOutputSchemas = project('output');
