import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { GravityFormsContext } from '../index';
import {
	definition,
	deleted,
	entry,
	entryData,
	feed,
	feedList,
	feedRecord,
	feedUpdate,
	filters,
	form,
	forms,
	fullForm,
	id,
	ids,
	list,
	newEntry,
	notifications,
	page,
	projection,
	receipt,
	replacement,
	results,
	row,
	saved,
	search,
	submission,
} from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		GravityFormsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Gravity Forms input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Gravity Forms response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

function get(path: string, query?: Request['query']): Request {
	return { method: 'GET', path, query };
}
const flag = (value?: boolean) =>
	value === undefined ? undefined : Number(value);
const remove = (path: string, force?: boolean): Request => ({
	method: 'DELETE',
	path,
	query: { force: flag(force) },
});
function encodeSearch(value?: z.output<typeof search>) {
	if (!value) return undefined;
	const { mode, field_filters, ...rest } = value;
	// PHP represents a mixed indexed/associative array as a JSON object.
	return JSON.stringify({
		...rest,
		field_filters: mode ? { ...field_filters, mode } : field_filters,
	});
}
function params({
	fields,
	labels,
	include,
	search,
	sorting,
	paging,
}: z.output<typeof list>) {
	return {
		_field_ids: fields?.join(','),
		_labels: flag(labels),
		include,
		search: encodeSearch(search),
		sorting,
		paging,
	};
}

export const operations = {
	'forms.list': operation(
		'List form summaries or include complete definitions by ID',
		'read',
		z.strictObject({ include: ids.optional() }),
		forms,
		({ include }) => get('forms', { include }),
	),
	'forms.get': operation(
		'Get a full form definition by ID',
		'read',
		form,
		fullForm,
		({ formId }) => get('forms/' + formId),
	),
	'forms.create': operation(
		'Create a form with a title, fields and optional form settings',
		'write',
		z.strictObject({ form: definition }),
		fullForm,
		({ form }) => ({ method: 'POST', path: 'forms', body: form }),
	),
	'forms.replace': operation(
		'Replace an entire form definition. Omitted settings may be cleared',
		'destructive',
		form.extend({ form: replacement }),
		fullForm,
		({ formId, form }) => ({
			method: 'PUT',
			path: 'forms/' + formId,
			body: { ...form, id: formId },
		}),
	),
	'forms.delete': operation(
		'Trash a form or permanently delete it and its entries with force',
		'destructive',
		form.extend({ force: z.boolean().optional() }),
		z.union([deleted(fullForm), fullForm]),
		({ formId, force }) => remove('forms/' + formId, force),
	),
	'forms.fieldFilters': operation(
		'Get the available search filters for a form, optionally using admin labels',
		'read',
		form.extend({ adminLabels: z.boolean().optional() }),
		filters,
		({ formId, adminLabels }) =>
			get('forms/' + formId + '/field-filters', {
				_admin_labels: flag(adminLabels),
			}),
	),
	'forms.results': operation(
		'Read aggregate field and choice counts for a poll, quiz or survey',
		'read',
		form.extend({ search: search.optional() }),
		results,
		({ formId, search }) =>
			get('forms/' + formId + '/results', { search: encodeSearch(search) }),
	),
	'entries.list': operation(
		'Search entries across forms with filters, projections, sorting and paging',
		'read',
		list.extend({ formIds: ids.optional() }),
		page,
		({ formIds, ...args }) =>
			get('entries', { ...params(args), form_ids: formIds }),
	),
	'entries.listForForm': operation(
		'Search entries for one form with filters, projections, sorting and paging',
		'read',
		list.extend({ formId: id }),
		page,
		({ formId, ...args }) => get('forms/' + formId + '/entries', params(args)),
	),
	'entries.get': operation(
		'Read an entry or selected fields, optionally including field labels',
		'read',
		entry.extend(projection),
		row,
		({ entryId, ...args }) => get('entries/' + entryId, params(args)),
	),
	'entries.create': operation(
		'Insert an entry directly without processing a form submission',
		'write',
		form.extend({ data: newEntry }),
		saved,
		({ formId, data }) => ({
			method: 'POST',
			path: 'forms/' + formId + '/entries',
			body: { ...data, form_id: formId },
		}),
	),
	'entries.replace': operation(
		'Replace a complete entry. Missing values are cleared',
		'destructive',
		entry.extend({ data: entryData }),
		saved,
		({ entryId, data }) => ({
			method: 'PUT',
			path: 'entries/' + entryId,
			body: { ...data, id: entryId },
		}),
	),
	'entries.delete': operation(
		'Trash an entry or permanently delete it with force',
		'destructive',
		entry.extend({ force: z.boolean().optional() }),
		z.union([deleted(saved), saved]),
		({ entryId, force }) => remove('entries/' + entryId, force),
	),
	'entries.sendNotifications': operation(
		'Send notifications for a saved entry, defaulting to the form submission event',
		'destructive',
		notifications,
		z.array(z.string()),
		({ entryId, event, notificationIds }) => ({
			method: 'POST',
			path: 'entries/' + entryId + '/notifications',
			body: { _event: event, _notifications: notificationIds?.join(',') },
		}),
	),
	'submissions.validate': operation(
		'Validate JSON input values without creating an entry',
		'read',
		submission,
		receipt,
		({ formId, inputs, ...extra }) => ({
			method: 'POST',
			path: 'forms/' + formId + '/submissions/validation',
			body: { ...inputs, ...extra },
			validation: true,
		}),
	),
	'submissions.submit': operation(
		'Submit a form with validation, notifications and add-on processing',
		'destructive',
		submission,
		receipt,
		({ formId, inputs, ...extra }) => ({
			method: 'POST',
			path: 'forms/' + formId + '/submissions',
			body: { ...inputs, ...extra },
			validation: true,
		}),
	),
	'feeds.list': operation(
		'List accessible add-on feed summaries by ID or add-on slug',
		'read',
		feedList,
		z.array(feedRecord),
		(query) => get('feeds', query),
	),
	'feeds.listForForm': operation(
		'List add-on feed summaries for one form',
		'read',
		feedList.extend({ formId: id }),
		z.array(feedRecord),
		({ formId, ...query }) => get('forms/' + formId + '/feeds', query),
	),
	'feeds.get': operation(
		'Read one feed summary without exposing add-on credentials or webhook settings',
		'read',
		feed,
		feedRecord,
		({ feedId }) => get('feeds/' + feedId),
	),
	'feeds.update': operation(
		'Change feed processing order or enable or disable processing for future submissions',
		'destructive',
		feedUpdate,
		feedRecord,
		({ feedId, ...body }) => ({
			method: 'PATCH',
			path: 'feeds/' + feedId,
			body,
		}),
	),
	'feeds.delete': operation(
		'Permanently remove a feed from a form',
		'destructive',
		feed,
		deleted(feedRecord),
		({ feedId }) => ({ method: 'DELETE', path: 'feeds/' + feedId }),
	),
};
export const gravityformsEndpoints = {
	forms: {
		list: operations['forms.list'].endpoint,
		get: operations['forms.get'].endpoint,
		create: operations['forms.create'].endpoint,
		replace: operations['forms.replace'].endpoint,
		delete: operations['forms.delete'].endpoint,
		fieldFilters: operations['forms.fieldFilters'].endpoint,
		results: operations['forms.results'].endpoint,
	},
	entries: {
		list: operations['entries.list'].endpoint,
		listForForm: operations['entries.listForForm'].endpoint,
		get: operations['entries.get'].endpoint,
		create: operations['entries.create'].endpoint,
		replace: operations['entries.replace'].endpoint,
		delete: operations['entries.delete'].endpoint,
		sendNotifications: operations['entries.sendNotifications'].endpoint,
	},
	submissions: {
		validate: operations['submissions.validate'].endpoint,
		submit: operations['submissions.submit'].endpoint,
	},
	feeds: {
		list: operations['feeds.list'].endpoint,
		listForForm: operations['feeds.listForForm'].endpoint,
		get: operations['feeds.get'].endpoint,
		update: operations['feeds.update'].endpoint,
		delete: operations['feeds.delete'].endpoint,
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

export const gravityformsEndpointSchemas = project('input', 'output');
export const gravityformsEndpointMeta = project('riskLevel', 'description');
export const gravityformsEndpointInputSchemas = schemas('input');
export const gravityformsEndpointOutputSchemas = schemas('output');
