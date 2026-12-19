import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { CognitoFormsContext } from '../index';
import {
	availability,
	availabilityInput,
	collection,
	download,
	entry,
	entryInput,
	entryRecord,
	file,
	fileRecord,
	form,
	formRecord,
	identifier,
	importInput,
	importRecord,
	integer,
	schema,
	view,
	viewEntry,
} from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		CognitoFormsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Cognito Forms input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Cognito Forms response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return {
		endpoint,
		meta: { description, riskLevel },
		schemas: { input, output },
		input,
		output,
	};
}

function get(path: string, query?: Request['query']): Request {
	return { method: 'GET', path, query };
}
const entries = (formId: string | number) => 'forms/' + formId + '/entries';
const grid = (formId: number, viewId: number) =>
	'odata/Forms(' + formId + ')/Views(' + viewId + ')/Entries';
export const operations = {
	'forms.list': operation(
		'List accessible, unarchived forms with Form:Read',
		'read',
		z.strictObject({}),
		z.array(formRecord),
		() => get('forms'),
	),
	'forms.schema': operation(
		'Read the input or output JSON Schema with Form:Read',
		'read',
		form.extend({
			input: z.boolean().optional(),
			includeLinks: z.boolean().optional(),
		}),
		schema,
		({ formId, ...query }) => get('forms/' + formId + '/schema', query),
	),
	'forms.setAvailability': operation(
		'Set public link start, end and unavailable text with Form:Read/Write',
		'write',
		availabilityInput,
		availability,
		({ formId, ...body }) => ({
			method: 'POST',
			path: 'forms/' + formId + '/public-link-availability',
			body,
		}),
	),
	'entries.get': operation(
		'Retrieve an entry and its workflow metadata with Entry:Read',
		'read',
		entry,
		entryRecord,
		({ formId, entryId }) => get(entries(formId) + '/' + entryId),
	),
	'entries.create': operation(
		'Create an entry and optionally perform a workflow action with Entry:Read/Write',
		'destructive',
		form.extend({ data: entryInput }),
		entryRecord,
		({ formId, data }) => ({
			method: 'POST',
			path: entries(formId),
			body: data,
		}),
	),
	'entries.update': operation(
		'Patch entry fields and optionally perform a workflow action with Entry:Read/Write',
		'destructive',
		entry.extend({ data: entryInput }),
		entryRecord,
		({ formId, entryId, data }) => ({
			method: 'PATCH',
			path: entries(formId) + '/' + entryId,
			body: data,
		}),
	),
	'entries.delete': operation(
		'Delete an entry with Entry:Read/Write/Delete',
		'destructive',
		entry,
		z.null(),
		({ formId, entryId }) => ({
			method: 'DELETE',
			path: entries(formId) + '/' + entryId,
		}),
	),
	'files.get': operation(
		'Download an entry attachment as base64 with Entry:Read',
		'read',
		entry.extend({ fileId: identifier }),
		download,
		({ formId, entryId, fileId }) =>
			get(
				entries(formId) +
					'/' +
					entryId +
					'/files/' +
					encodeURIComponent(fileId),
			),
	),
	'documents.get': operation(
		'Retrieve a generated document as base64 with Entry:Read',
		'read',
		entry.extend({ templateId: z.int().nonnegative() }),
		download,
		({ formId, entryId, templateId }) =>
			get(entries(formId) + '/' + entryId + '/documents/' + templateId),
	),
	'files.upload': operation(
		'Upload a file for attachment within 48 hours with Entry:Read/Write',
		'write',
		z.strictObject({ file }),
		fileRecord,
		({ file }) => ({ method: 'POST', path: 'files', upload: { file } }),
	),
	'imports.create': operation(
		'Start a CSV or XLSX import with Form:Read and Entry:Read/Write/Delete. SyncEntries can delete unmatched entries',
		'destructive',
		importInput,
		importRecord,
		({ formId, file, ...fields }) => ({
			method: 'POST',
			path: 'forms/' + formId + '/import-entries',
			upload: { file, fields },
		}),
	),
	'imports.get': operation(
		'Read an import status and entry counts with Form:Read',
		'read',
		form.extend({ importId: identifier }),
		importRecord,
		({ formId, importId }) =>
			get('forms/' + formId + '/import-status/' + encodeURIComponent(importId)),
	),
	'odata.listForms': operation(
		'List OData forms with optional count using Form:Read',
		'read',
		z.strictObject({ count: z.boolean().optional() }),
		collection(formRecord),
		({ count }) => get('odata/Forms', { $count: count }),
	),
	'odata.getForm': operation(
		'Read OData form details with Form:Read',
		'read',
		z.strictObject({ formId: integer }),
		formRecord,
		({ formId }) => get('odata/Forms(' + formId + ')'),
	),
	'odata.listEntries': operation(
		'List entries or just IDs from a grid view with Form:Read and Entry:Read',
		'read',
		view.extend({
			count: z.boolean().optional(),
			select: z.literal('Id').optional(),
		}),
		collection(viewEntry),
		({ formId, viewId, count, select }) =>
			get(grid(formId, viewId), { $count: count, $select: select }),
	),
	'odata.getEntry': operation(
		'Retrieve one entry in a grid view with Entry:Read',
		'read',
		view.extend({ entryId: integer }),
		viewEntry,
		({ formId, viewId, entryId }) =>
			get(grid(formId, viewId) + '(' + entryId + ')'),
	),
};
export const cognitoformsEndpoints = {
	forms: {
		list: operations['forms.list'].endpoint,
		schema: operations['forms.schema'].endpoint,
		setAvailability: operations['forms.setAvailability'].endpoint,
	},
	entries: {
		get: operations['entries.get'].endpoint,
		create: operations['entries.create'].endpoint,
		update: operations['entries.update'].endpoint,
		delete: operations['entries.delete'].endpoint,
	},
	files: {
		get: operations['files.get'].endpoint,
		upload: operations['files.upload'].endpoint,
	},
	documents: { get: operations['documents.get'].endpoint },
	imports: {
		create: operations['imports.create'].endpoint,
		get: operations['imports.get'].endpoint,
	},
	odata: {
		listForms: operations['odata.listForms'].endpoint,
		getForm: operations['odata.getForm'].endpoint,
		listEntries: operations['odata.listEntries'].endpoint,
		getEntry: operations['odata.getEntry'].endpoint,
	},
};
type Operations = typeof operations;
function selectOperations<K extends keyof Operations[keyof Operations]>(
	field: K,
) {
	// Object.fromEntries erases the key/value relationship. Every row retains
	// its original operation name and the corresponding field from that row.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operations]: Operations[Id][K] };
}
export const cognitoformsEndpointSchemas = selectOperations('schemas');
export const cognitoformsEndpointMeta = selectOperations('meta');
export const cognitoformsEndpointInputSchemas = selectOperations('input');
export const cognitoformsEndpointOutputSchemas = selectOperations('output');
