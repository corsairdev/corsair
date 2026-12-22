import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { UnbounceContext } from '../index';
import { deletionReceiptError } from './deletion-receipt';
import {
	account,
	accounts,
	createLead,
	deletion,
	deletionInput,
	domain,
	domains,
	fieldInput,
	fields,
	groups,
	id,
	lead,
	leadCreated,
	leadDeleted,
	leads,
	page,
	pageId,
	pages,
	pagesInput,
	paging,
	sort,
	subAccount,
	subAccounts,
	user,
	windowParams,
} from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
	// The output parser rejected this payload. Each operation must validate any recoverable fields.
	invalidOutput?: (args: z.output<I>, response: unknown) => Error,
) {
	const endpoint: CorsairEndpoint<
		UnbounceContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Unbounce input (' + parsed.error.issues[0]?.code + ')',
			);
		const response = await send(
			ctx.key,
			wire(parsed.data),
			(ctx as UnbounceContext & { _refreshAuth?: () => Promise<string> })
				._refreshAuth,
		);
		const result = output.safeParse(response);
		if (!result.success) {
			if (invalidOutput) throw invalidOutput(parsed.data, response);
			throw new Error(
				'Unexpected Unbounce response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		}
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const empty = z.strictObject({});
const accountId = z.strictObject({ accountId: id });
const subId = z.strictObject({ subAccountId: id });
const domainId = z.strictObject({ domainId: id });
const pageLead = pageId.extend({ leadId: id });
function get(
	path: string,
	query?: Request['query'],
	collection?: string,
): Request {
	return { method: 'GET', path, query, collection };
}
export const operations = {
	'accounts.list': operation(
		'List accounts accessible to the authenticated user',
		'read',
		z.strictObject(sort),
		accounts,
		(query) => get('accounts', query),
	),
	'accounts.get': operation(
		'Read a single account',
		'read',
		accountId,
		account,
		({ accountId }) => get('accounts/' + accountId),
	),
	'subAccounts.list': operation(
		'List clients belonging to an account',
		'read',
		accountId.extend(paging),
		subAccounts,
		({ accountId, ...q }) =>
			get('accounts/' + accountId + '/sub_accounts', q, 'sub_accounts'),
	),
	'pages.listForAccount': operation(
		'List landing pages in an account',
		'read',
		accountId.extend(paging),
		pages,
		({ accountId, ...q }) =>
			get('accounts/' + accountId + '/pages', q, 'pages'),
	),
	'subAccounts.get': operation(
		'Read one client and its domain count',
		'read',
		subId,
		subAccount,
		({ subAccountId }) => get('sub_accounts/' + subAccountId),
	),
	'domains.list': operation(
		'List custom domains for a client',
		'read',
		subId.extend(paging),
		domains,
		({ subAccountId, ...q }) =>
			get('sub_accounts/' + subAccountId + '/domains', q, 'domains'),
	),
	'pageGroups.list': operation(
		'List page groups belonging to a client',
		'read',
		subId.extend(paging),
		groups,
		({ subAccountId, ...q }) =>
			get('sub_accounts/' + subAccountId + '/page_groups', q, 'page_groups'),
	),
	'pages.listForSubAccount': operation(
		'List landing pages belonging to a client',
		'read',
		subId.extend(paging),
		pages,
		({ subAccountId, ...q }) =>
			get('sub_accounts/' + subAccountId + '/pages', q, 'pages'),
	),
	'domains.get': operation(
		'Get one registered custom domain',
		'read',
		domainId,
		domain,
		({ domainId }) => get('domains/' + domainId),
	),
	'pages.listForDomain': operation(
		'List landing pages for a domain',
		'read',
		domainId.extend(paging),
		pages,
		({ domainId, ...q }) => get('domains/' + domainId + '/pages', q, 'pages'),
	),
	'pages.list': operation(
		'List accessible pages by role and optionally include test statistics',
		'read',
		pagesInput,
		pages,
		(q) => get('pages', q, 'pages'),
	),
	'pages.get': operation(
		'Get one landing page and current test results',
		'read',
		pageId,
		page,
		({ pageId }) => get('pages/' + pageId),
	),
	'pages.listFormFields': operation(
		'List fields across variants, optionally including subpages',
		'read',
		fieldInput,
		fields,
		({ pageId, ...q }) =>
			get('pages/' + pageId + '/form_fields', q, 'form_fields'),
	),
	'leads.list': operation(
		'List leads for a page, popup or sticky bar by creation date',
		'read',
		pageId.extend(windowParams),
		leads,
		({ pageId, ...q }) => get('pages/' + pageId + '/leads', q),
	),
	'leads.create': operation(
		'Create a lead from a form submission and optionally record a conversion',
		'destructive',
		createLead,
		leadCreated,
		({ pageId, ...body }) => ({
			method: 'POST',
			path: 'pages/' + pageId + '/leads',
			body,
			allowEmpty: true,
		}),
	),
	'leads.getForPage': operation(
		'Retrieve a lead from a specific landing page',
		'read',
		pageLead,
		lead,
		({ pageId, leadId }) => get('pages/' + pageId + '/leads/' + leadId),
	),
	'leads.delete': operation(
		'Permanently delete a single lead as account owner using OAuth',
		'destructive',
		pageLead,
		leadDeleted,
		({ pageId, leadId }) => ({
			method: 'DELETE',
			path: 'pages/' + pageId + '/leads/' + leadId,
			ownerOnly: true,
			allowEmpty: true,
		}),
	),
	'deletions.create': operation(
		'As account owner, request permanent deletion of selected leads or all leads in a page or date range using OAuth',
		'destructive',
		deletionInput,
		deletion,
		({ pageId, ...body }) => ({
			method: 'POST',
			path: 'pages/' + pageId + '/lead_deletion_request',
			ownerOnly: true,
			body,
		}),
		deletionReceiptError,
	),
	'deletions.get': operation(
		'Read the status and result of a lead deletion request',
		'read',
		pageId.extend({ requestId: id }),
		deletion,
		({ pageId, requestId }) =>
			get('pages/' + pageId + '/lead_deletion_request/' + requestId),
	),
	'pages.listForGroup': operation(
		'List landing pages in a page group',
		'read',
		z.strictObject({ pageGroupId: id, ...paging }),
		pages,
		({ pageGroupId, ...q }) =>
			get('page_groups/' + pageGroupId + '/pages', q, 'pages'),
	),
	'leads.get': operation(
		'Read a lead by ID without a page ID',
		'read',
		z.strictObject({ leadId: id }),
		lead,
		({ leadId }) => get('leads/' + leadId),
	),
	'users.me': operation(
		'Retrieve the authenticated user',
		'read',
		empty,
		user,
		() => get('users/self'),
	),
	'users.get': operation(
		'Read a user by ID',
		'read',
		z.strictObject({ userId: id }),
		user,
		({ userId }) => get('users/' + userId),
	),
};
export const unbounceEndpoints = {
	accounts: {
		list: operations['accounts.list'].endpoint,
		get: operations['accounts.get'].endpoint,
	},
	subAccounts: {
		list: operations['subAccounts.list'].endpoint,
		get: operations['subAccounts.get'].endpoint,
	},
	pages: {
		listForAccount: operations['pages.listForAccount'].endpoint,
		listForSubAccount: operations['pages.listForSubAccount'].endpoint,
		listForDomain: operations['pages.listForDomain'].endpoint,
		list: operations['pages.list'].endpoint,
		get: operations['pages.get'].endpoint,
		listFormFields: operations['pages.listFormFields'].endpoint,
		listForGroup: operations['pages.listForGroup'].endpoint,
	},
	domains: {
		list: operations['domains.list'].endpoint,
		get: operations['domains.get'].endpoint,
	},
	pageGroups: { list: operations['pageGroups.list'].endpoint },
	leads: {
		list: operations['leads.list'].endpoint,
		create: operations['leads.create'].endpoint,
		getForPage: operations['leads.getForPage'].endpoint,
		delete: operations['leads.delete'].endpoint,
		get: operations['leads.get'].endpoint,
	},
	deletions: {
		create: operations['deletions.create'].endpoint,
		get: operations['deletions.get'].endpoint,
	},
	users: {
		me: operations['users.me'].endpoint,
		get: operations['users.get'].endpoint,
	},
};
type Operation = typeof operations;
type Field = keyof Operation[keyof Operation];

// Object.entries erases the link between a route and its own schemas. Each
// projection below copies the named fields from that same route, so the
// result can retain the per-route types without widening them to a union.
function project<K extends Field, L extends Field>(first: K, second: L) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			{ [first]: op[first], [second]: op[second] },
		]),
	) as { [Id in keyof Operation]: Pick<Operation[Id], K | L> };
}
function schemas<K extends 'input' | 'output'>(field: K) {
	// Only the selected field is extracted. Object.fromEntries loses its key-specific type.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operation]: Operation[Id][K] };
}

export const unbounceEndpointSchemas = project('input', 'output');
export const unbounceEndpointMeta = project('riskLevel', 'description');
export const unbounceEndpointInputSchemas = schemas('input');
export const unbounceEndpointOutputSchemas = schemas('output');
