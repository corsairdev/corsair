import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { VtigerContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		VtigerContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Vtiger input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Vtiger response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().min(1);
const id = z.string().regex(/^\d+x\d+$/);
const fields = z
	.record(text, z.json())
	.refine((v) => Object.keys(v).length > 0);
const record = z.looseObject({ id: text, label: z.string().nullish() });
const records = z.array(z.record(z.string(), z.json()));
const modules = z.looseObject({
	types: z.array(text),
	information: z.record(text, z.json()),
});
const message = z.looseObject({ message: text });
const status = z.looseObject({ status: z.literal('successful') });
const picklist = z.looseObject({
	success: z.literal(true),
	result: z.union([
		z.record(text, z.number()),
		z.tuple([z.literal('success'), z.literal(true)]),
	]),
});

const operations = {
	'account.me': operation(
		'Read the signed-in user',
		'read',
		z.strictObject({}),
		z.looseObject({
			success: z.literal(true),
			result: z.looseObject({ id: text, user_name: text }),
		}),
		(a) => ({ method: 'GET', path: '/restapi/v1/vtiger/default/me' }),
	),
	'modules.listtypes': operation(
		'List accessible modules',
		'read',
		z.strictObject({ fieldTypeList: z.string().optional() }),
		z.looseObject({ success: z.literal(true), result: modules }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/listtypes',
			query: { 'fieldTypeList[]': a.fieldTypeList },
		}),
	),
	'modules.relatedtypes': operation(
		'List related modules',
		'read',
		z.strictObject({ elementType: text }),
		z.looseObject({ success: z.literal(true), result: modules }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/relatedtypes',
			query: a,
		}),
	),
	'modules.describe': operation(
		'Describe module fields and permissions',
		'read',
		z.strictObject({ elementType: text }),
		z.looseObject({
			success: z.literal(true),
			result: z.looseObject({
				name: text,
				fields: z.array(z.record(z.string(), z.json())),
			}),
		}),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/describe',
			query: a,
		}),
	),
	'records.retrieve': operation(
		'Get a record by web service ID',
		'read',
		z.strictObject({ id }),
		z.looseObject({ success: z.literal(true), result: record }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/retrieve',
			query: a,
		}),
	),
	'records.create': operation(
		'Create a module record',
		'write',
		z.strictObject({ elementType: text, element: fields }),
		z.looseObject({ success: z.literal(true), result: record }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/create',
			body: a,
			encoding: 'form',
		}),
	),
	'records.update': operation(
		'Replace record fields',
		'destructive',
		z.strictObject({ element: z.looseObject({ id }) }),
		z.looseObject({ success: z.literal(true), result: record }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/update',
			body: a,
			encoding: 'form',
		}),
	),
	'records.revise': operation(
		'Revise selected fields',
		'write',
		z.strictObject({ element: z.looseObject({ id }) }),
		z.looseObject({ success: z.literal(true), result: record }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/revise',
			body: a,
			encoding: 'form',
		}),
	),
	'records.delete': operation(
		'Delete a record',
		'destructive',
		z.strictObject({ id }),
		z.looseObject({ success: z.literal(true), result: status }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/delete',
			body: a,
			encoding: 'form',
		}),
	),
	'records.reopen': operation(
		'Reopen a closed record',
		'write',
		z.strictObject({ id }),
		z.looseObject({ success: z.literal(true), result: message }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/reopen',
			body: a,
			encoding: 'form',
		}),
	),
	'records.query': operation(
		'Query a module with a SELECT statement',
		'read',
		z.strictObject({ query: text.regex(/^select\s/i) }),
		z.looseObject({ success: z.literal(true), result: records }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/query',
			query: a,
		}),
	),
	'records.sync': operation(
		'Fetch updated and deleted record IDs',
		'read',
		z.strictObject({
			modifiedTime: z.union([z.int().nonnegative(), z.string().regex(/^\d+$/)]),
			elementType: text,
			syncType: z.enum(['user', 'userandgroup', 'application']),
		}),
		z.looseObject({
			success: z.literal(true),
			result: z.looseObject({
				updated: z.array(z.union([text, record])),
				deleted: z.array(text),
				more: z.boolean(),
				lastModifiedTime: z.union([z.int(), text]),
			}),
		}),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/sync',
			query: a,
		}),
	),
	'records.convertlead': operation(
		'Convert a lead into related records',
		'destructive',
		z.strictObject({
			element: z.strictObject({ leadId: z.array(id).min(1), entities: fields }),
		}),
		z.looseObject({ success: z.literal(true), result: z.record(text, text) }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/convertlead',
			body: a,
			encoding: 'form',
		}),
	),
	'relationships.retrieveRelated': operation(
		'List records related to a record',
		'read',
		z.strictObject({ id, relatedLabel: text, relatedType: text }),
		z.looseObject({ success: z.literal(true), result: records }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/retrieve_related',
			query: a,
		}),
	),
	'relationships.queryRelated': operation(
		'Query related records',
		'read',
		z.strictObject({ id, relatedLabel: text, query: text }),
		z.looseObject({ success: z.literal(true), result: records }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/query_related',
			query: a,
		}),
	),
	'relationships.addRelated': operation(
		'Link two records',
		'write',
		z.strictObject({
			sourceRecordId: id,
			relatedRecordId: id,
			relationIdLabel: text,
		}),
		z.looseObject({ success: z.literal(true), result: message }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/add_related',
			body: a,
			encoding: 'form',
		}),
	),
	'relationships.deleteRelated': operation(
		'Remove a relationship',
		'destructive',
		z.strictObject({ sourceRecordId: id, relatedRecordId: id }),
		z.looseObject({ success: z.literal(true), result: status }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/delete_related',
			body: a,
			encoding: 'form',
		}),
	),
	'tags.tagsAdd': operation(
		'Attach tags',
		'write',
		z.strictObject({ id, tags: z.array(text).min(1) }),
		z.looseObject({ success: z.literal(true), result: message }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/tags_add',
			body: a,
			encoding: 'form',
		}),
	),
	'tags.tagsRetrieve': operation(
		'List tags',
		'read',
		z.strictObject({ id }),
		z.looseObject({
			success: z.literal(true),
			result: z.looseObject({ tags: z.array(text) }),
		}),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/tags_retrieve',
			query: a,
		}),
	),
	'tags.tagDelete': operation(
		'Remove tags',
		'destructive',
		z.strictObject({ id, tags: z.array(text), delete_all: z.boolean() }),
		z.looseObject({ success: z.literal(true), result: message }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/tag_delete',
			body: a,
			encoding: 'form',
		}),
	),
	'files.filesRetrieve': operation(
		'Download file contents',
		'read',
		z.strictObject({ id: text }),
		z.looseObject({
			success: z.literal(true),
			result: z.looseObject({
				fileid: z.union([text, z.int()]),
				filename: text,
				filecontents: z.string(),
			}),
		}),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/files_retrieve',
			query: a,
		}),
	),
	'records.lookup': operation(
		'Find exact phone or email matches',
		'read',
		z.strictObject({
			type: z.enum(['phone', 'email']),
			value: text,
			searchIn: z.record(text, z.array(text)).optional(),
		}),
		z.looseObject({ success: z.literal(true), result: records }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/lookup',
			query: a,
		}),
	),
	'records.getAccountHierarchy': operation(
		'Read an account hierarchy',
		'read',
		z.strictObject({ id }),
		z.looseObject({ success: z.literal(true), result: z.array(record) }),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/get_account_hierarchy',
			query: a,
		}),
	),
	'modules.picklistDependency': operation(
		'Read picklist dependencies',
		'read',
		z.strictObject({ module: text, sourcefield: text, targetfield: text }),
		z.looseObject({
			success: z.literal(true),
			result: z.looseObject({
				valuemapping: z.array(z.record(z.string(), z.json())),
			}),
		}),
		(a) => ({
			method: 'GET',
			path: '/restapi/v1/vtiger/default/picklist_dependency',
			query: a,
		}),
	),
	'modules.addPicklist': operation(
		'Add picklist values',
		'write',
		z.strictObject({
			elementType: text,
			element: z.strictObject({
				fieldname: text,
				values: z.array(text).min(1),
			}),
		}),
		z.looseObject({ success: z.literal(true), result: picklist }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/add_picklist',
			body: a,
			encoding: 'form',
		}),
	),
	'modules.editPicklist': operation(
		'Edit picklist values',
		'destructive',
		z.strictObject({
			elementType: text,
			element: z.strictObject({
				fieldname: text,
				current_value: text,
				new_value: text,
			}),
		}),
		z.looseObject({ success: z.literal(true), result: picklist }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/edit_picklist',
			body: a,
			encoding: 'form',
		}),
	),
	'modules.deletePicklist': operation(
		'Delete picklist values',
		'destructive',
		z.strictObject({
			elementType: text,
			element: z.strictObject({
				fieldname: text,
				delete_values: z.array(text).min(1),
				replace_with: text,
			}),
		}),
		z.looseObject({ success: z.literal(true), result: picklist }),
		(a) => ({
			method: 'POST',
			path: '/restapi/v1/vtiger/default/delete_picklist',
			body: a,
			encoding: 'form',
		}),
	),
};
export const vtigerEndpoints = {
	account: { me: operations['account.me'].endpoint },
	modules: {
		listtypes: operations['modules.listtypes'].endpoint,
		relatedtypes: operations['modules.relatedtypes'].endpoint,
		describe: operations['modules.describe'].endpoint,
		picklistDependency: operations['modules.picklistDependency'].endpoint,
		addPicklist: operations['modules.addPicklist'].endpoint,
		editPicklist: operations['modules.editPicklist'].endpoint,
		deletePicklist: operations['modules.deletePicklist'].endpoint,
	},
	records: {
		retrieve: operations['records.retrieve'].endpoint,
		create: operations['records.create'].endpoint,
		update: operations['records.update'].endpoint,
		revise: operations['records.revise'].endpoint,
		delete: operations['records.delete'].endpoint,
		reopen: operations['records.reopen'].endpoint,
		query: operations['records.query'].endpoint,
		sync: operations['records.sync'].endpoint,
		convertlead: operations['records.convertlead'].endpoint,
		lookup: operations['records.lookup'].endpoint,
		getAccountHierarchy: operations['records.getAccountHierarchy'].endpoint,
	},
	relationships: {
		retrieveRelated: operations['relationships.retrieveRelated'].endpoint,
		queryRelated: operations['relationships.queryRelated'].endpoint,
		addRelated: operations['relationships.addRelated'].endpoint,
		deleteRelated: operations['relationships.deleteRelated'].endpoint,
	},
	tags: {
		tagsAdd: operations['tags.tagsAdd'].endpoint,
		tagsRetrieve: operations['tags.tagsRetrieve'].endpoint,
		tagDelete: operations['tags.tagDelete'].endpoint,
	},
	files: { filesRetrieve: operations['files.filesRetrieve'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const vtigerEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const vtigerEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const vtigerEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const vtigerEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
