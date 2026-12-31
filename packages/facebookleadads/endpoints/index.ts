import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { call } from '../client';
import type { FacebookLeadAdsContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';
import { id, pagination } from './resources';

const selection = { pageId: id };
const formFields = 'id,name,status,created_time,leads_count';
const formId = { ...selection, formId: id };
const leadId = { ...selection, leadId: id };
const text = z.string().trim().min(1);
function oneCursor(v: { before?: string; after?: string }) {
	return !(v.before && v.after);
}
const page = z.strictObject({ ...selection, ...pagination }).refine(oneCursor);
const forms = z
	.strictObject({
		...selection,
		...pagination,
		eligibleForMessenger: z.boolean().optional(),
	})
	.refine(oneCursor);
const leadFields = [
	'id',
	'created_time',
	'form_id',
	'custom_disclaimer_responses',
];
const extraFields = [
	'ad_id',
	'adset_id',
	'campaign_id',
	'is_organic',
	'platform',
] as const;
const fields = {
	includeAnswers: z.boolean().optional(),
	attribution: z.array(z.enum(extraFields)).min(1).optional(),
};
function selected(input: {
	includeAnswers?: boolean;
	attribution?: readonly string[];
}) {
	return [
		...leadFields,
		...(input.includeAnswers ? ['field_data'] : []),
		...(input.attribution ?? []),
	].join(',');
}
const listing = z
	.strictObject({
		...formId,
		...pagination,
		...fields,
		since: z.int().nonnegative().optional(),
		until: z.int().positive().optional(),
	})
	.refine(oneCursor)
	.refine(
		(v) => v.since === undefined || v.until === undefined || v.since < v.until,
	);
function filters(since?: number, until?: number) {
	const rules = [];
	if (since !== undefined)
		rules.push({
			field: 'time_created',
			operator: 'GREATER_THAN_OR_EQUAL',
			value: since,
		});
	if (until !== undefined)
		rules.push({ field: 'time_created', operator: 'LESS_THAN', value: until });
	return rules.length ? JSON.stringify(rules) : undefined;
}
const secureUrl = z.url({ protocol: /^https$/ }).refine((v) => {
	if (!URL.canParse(v)) return false;
	const u = new URL(v);
	return !u.username && !u.password && !u.hash;
});
const question = z.union([
	z.strictObject({
		type: z.enum([
			'EMAIL',
			'FULL_NAME',
			'FIRST_NAME',
			'LAST_NAME',
			'COMPANY_NAME',
			'PHONE',
			'CITY',
			'ZIP',
			'COUNTRY',
			'JOB_TITLE',
			'WORK_EMAIL',
			'STATE',
			'WEBSITE',
		]),
		key: text.optional(),
	}),
	z.strictObject({
		type: z.literal('CUSTOM'),
		label: text,
		key: text,
		options: z
			.array(z.strictObject({ key: text, value: text }))
			.min(1)
			.optional(),
	}),
]);
const customDisclaimer = z.strictObject({
	title: text,
	body: z.strictObject({ text }),
	checkboxes: z
		.array(
			z.strictObject({
				key: text,
				text,
				is_required: z.boolean(),
				is_checked_by_default: z.literal(false).optional(),
			}),
		)
		.min(1),
});
const createForm = z.strictObject({
	...selection,
	name: text,
	questions: z.array(question).min(1),
	privacy_policy: z.strictObject({
		url: secureUrl,
		link_text: text.max(70).optional(),
	}),
	follow_up_action_url: secureUrl.optional(),
	custom_disclaimer: customDisclaimer.optional(),
});
const testLead = z.strictObject({
	...formId,
	field_data: z
		.array(z.strictObject({ name: text, values: z.array(text).min(1) }))
		.min(1)
		.optional(),
	custom_disclaimer_responses: z
		.array(z.strictObject({ checkbox_key: text, is_checked: z.boolean() }))
		.min(1)
		.optional(),
});
const pageGrant = z.object({
	id: r.graphId,
	access_token: z.string().regex(/^[!-~]+$/),
});
function user(key: string) {
	if (!key.startsWith('user '))
		throw new Error('This operation requires Facebook Login.');
	return key.slice(5);
}
async function pageToken(key: string, pageId: string) {
	if (!key.startsWith('user ')) return key;
	const grant = pageGrant.safeParse(
		await call(user(key), pageId, { query: { fields: 'id,access_token' } }),
	);
	if (!grant.success || String(grant.data.id) !== pageId)
		throw new Error('Facebook did not return access to the selected Page.');
	return grant.data.access_token;
}

// Apply the selection to the response too. A vendor default must not silently
// include answers or ad identifiers that the caller did not ask for.
function restrictLead(
	lead: z.output<typeof r.lead>,
	selection: z.output<z.ZodObject<typeof fields>>,
) {
	const {
		field_data,
		ad_id,
		adset_id,
		campaign_id,
		is_organic,
		platform,
		...base
	} = lead;
	const details = { ad_id, adset_id, campaign_id, is_organic, platform };
	const result: z.output<typeof r.lead> = { ...base };
	if (selection.includeAnswers && field_data !== undefined)
		result.field_data = field_data;
	for (const name of selection.attribution ?? []) {
		if (details[name] !== undefined)
			Object.assign(result, { [name]: details[name] });
	}
	return result;
}

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (key: string, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'destructive',
	project?: (result: z.output<O>, args: z.output<I>) => z.output<O>,
) {
	const endpoint: CorsairEndpoint<
		FacebookLeadAdsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw inputError('Facebook Lead Ads', input, parsed.error);
		const result = output.safeParse(await run(ctx.key, parsed.data));
		if (!result.success)
			throw new Error(
				'Invalid Facebook Lead Ads response. Check the account before resubmitting a change.',
			);
		return project ? project(result.data, parsed.data) : result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'connection.get': operation(
		z.strictObject({}),
		r.identity,
		'Check the connected Page or signed-in Facebook user without reading submissions.',
		(key) =>
			call(key.startsWith('user ') ? user(key) : key, 'me', {
				query: { fields: 'id' },
			}),
		'read',
	),
	'pages.list': operation(
		z.strictObject(pagination).refine(oneCursor),
		r.list(r.page),
		'List Pages and assigned tasks for a Facebook Login user. Requires pages_show_list.',
		(key, args) =>
			call(user(key), 'me/accounts', {
				query: { ...args, fields: 'id,name,tasks' },
			}),
		'read',
	),
	'permissions.list': operation(
		z.strictObject(pagination).refine(oneCursor),
		r.list(r.permission),
		'Inspect granted and declined Facebook Login permissions for this user.',
		(key, args) => call(user(key), 'me/permissions', { query: args }),
		'read',
	),
	'pages.checkAccess': operation(
		z.strictObject({ ...selection, userId: id, appId: id.optional() }),
		r.access,
		'Check Leads Access Manager permission for a user and optionally an app. Requires leads_retrieval.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.pageId, {
				query: {
					fields:
						'has_lead_access.user_id(' +
						a.userId +
						')' +
						(a.appId ? '.app_id(' + a.appId + ')' : ''),
				},
			}),
		'read',
	),
	'forms.list': operation(
		forms,
		r.list(r.form),
		'List a Page’s forms. Request Messenger eligibility to restrict the results to eligible forms.',
		(key, { pageId, eligibleForMessenger, ...query }) =>
			pageToken(key, pageId).then((token) =>
				call(token, pageId + '/leadgen_forms', {
					query: {
						...query,
						fields: eligibleForMessenger
							? formFields + ',is_eligible_for_in_thread_forms'
							: formFields,
					},
				}),
			),
		'read',
		(result, { eligibleForMessenger }) => {
			// Meta's Messenger example returns an already-filtered page of
			// IDs alone. For full records, require explicit eligibility.
			if (
				!eligibleForMessenger ||
				result.data.every((form) => Object.keys(form).length === 1)
			)
				return result;
			return {
				...result,
				data: result.data.filter(
					(form) => form.is_eligible_for_in_thread_forms === true,
				),
			};
		},
	),
	'forms.get': operation(
		z.strictObject(formId),
		r.form,
		'Inspect a form’s questions, field keys and answer choices.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.formId, {
				query: {
					fields: 'id,name,status,created_time,locale,questions,leads_count',
				},
			}),
		'read',
	),
	'forms.create': operation(
		createForm,
		r.created,
		'Create a Page lead form with a privacy policy, ordered questions and optional unchecked consent boxes.',
		async (key, { pageId, ...body }) =>
			call(await pageToken(key, pageId), pageId + '/leadgen_forms', {
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'forms.setStatus': operation(
		z.strictObject({ ...formId, status: z.enum(['ARCHIVED', 'ACTIVE']) }),
		r.success,
		'Archive a form or reactivate an archived form.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.formId, {
				method: 'POST',
				body: { status: a.status },
			}),
		'destructive',
	),
	'leads.list': operation(
		listing,
		r.list(r.lead),
		'List a form’s submissions between inclusive since and exclusive until Unix seconds. Answers and attribution require explicit selection.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.formId + '/leads', {
				query: {
					fields: selected(a),
					limit: a.limit,
					before: a.before,
					after: a.after,
					filtering: filters(a.since, a.until),
				},
			}),
		'read',
		(result, args) => ({
			...result,
			data: result.data.map((lead) => restrictLead(lead, args)),
		}),
	),
	'leads.get': operation(
		z.strictObject({ ...leadId, ...fields }),
		r.lead,
		'Retrieve a lead by its leadgen_id. Use includeAnswers only for an authorized purpose.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.leadId, {
				query: { fields: selected(a) },
			}),
		'read',
		restrictLead,
	),
	'leads.disclaimers': operation(
		z.strictObject(leadId),
		r.consent,
		'Read the individual checkbox responses without retrieving contact information.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.leadId, {
				query: { fields: 'id,custom_disclaimer_responses' },
			}),
		'read',
	),
	'testLeads.list': operation(
		z.strictObject({ ...formId, ...pagination }).refine(oneCursor),
		r.list(r.lead),
		'List test submissions for a form.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.formId + '/test_leads', {
				query: { limit: a.limit, after: a.after, before: a.before },
			}),
		'read',
	),
	'testLeads.create': operation(
		testLead,
		r.created,
		'Submit a synthetic lead. It can trigger downstream integrations and only one test lead per form is allowed.',
		async (key, { pageId, formId, ...body }) =>
			call(await pageToken(key, pageId), formId + '/test_leads', {
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'testLeads.delete': operation(
		z.strictObject({ ...selection, testLeadId: id }),
		r.success,
		'Remove a test lead owned by the caller so that the form can be tested again.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.testLeadId, { method: 'DELETE' }),
		'destructive',
	),
	'subscriptions.list': operation(
		page,
		r.list(r.subscription),
		'Inspect the apps installed on a Page. Requires pages_manage_metadata.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.pageId + '/subscribed_apps', {
				query: { limit: a.limit, after: a.after, before: a.before },
			}),
		'read',
	),
	'subscriptions.enable': operation(
		z.strictObject(selection),
		r.success,
		'Subscribe a dedicated Page app to leadgen. Only use this for a dedicated app because other Page subscriptions can change.',
		async (key, a) =>
			call(await pageToken(key, a.pageId), a.pageId + '/subscribed_apps', {
				method: 'POST',
				body: { subscribed_fields: ['leadgen'] },
			}),
		'destructive',
	),
};
export const facebookleadadsEndpoints = {
	connection: { get: operations['connection.get'].endpoint },
	pages: {
		list: operations['pages.list'].endpoint,
		checkAccess: operations['pages.checkAccess'].endpoint,
	},
	permissions: { list: operations['permissions.list'].endpoint },
	forms: {
		list: operations['forms.list'].endpoint,
		get: operations['forms.get'].endpoint,
		create: operations['forms.create'].endpoint,
		setStatus: operations['forms.setStatus'].endpoint,
	},
	leads: {
		list: operations['leads.list'].endpoint,
		get: operations['leads.get'].endpoint,
		disclaimers: operations['leads.disclaimers'].endpoint,
	},
	testLeads: {
		list: operations['testLeads.list'].endpoint,
		create: operations['testLeads.create'].endpoint,
		delete: operations['testLeads.delete'].endpoint,
	},
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		enable: operations['subscriptions.enable'].endpoint,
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
export const facebookleadadsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const facebookleadadsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const facebookleadadsEndpointInputSchemas = project('input');
export const facebookleadadsEndpointOutputSchemas = project('output');
