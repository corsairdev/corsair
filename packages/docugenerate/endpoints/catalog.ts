// Generated with endpoints/operation-types.ts from DocuGenerate's OpenAPI spec:
// one entry per operation in docugenerate-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { docugenerateSchemaEntry } from './openapi-schema';
import { createDocuGenerateOperation as op } from './operations';

export const docugenerateEndpointsNested = {
	documents: {
		delete: op('documents.delete'),
		generate: op('documents.generate'),
		get: op('documents.get'),
		list: op('documents.list'),
		update: op('documents.update'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
} as const;

export const docugenerateEndpointSchemas = {
	'documents.delete': docugenerateSchemaEntry('documents.delete'),
	'documents.generate': docugenerateSchemaEntry('documents.generate'),
	'documents.get': docugenerateSchemaEntry('documents.get'),
	'documents.list': docugenerateSchemaEntry('documents.list'),
	'documents.update': docugenerateSchemaEntry('documents.update'),
	'templates.create': docugenerateSchemaEntry('templates.create'),
	'templates.delete': docugenerateSchemaEntry('templates.delete'),
	'templates.get': docugenerateSchemaEntry('templates.get'),
	'templates.list': docugenerateSchemaEntry('templates.list'),
	'templates.update': docugenerateSchemaEntry('templates.update'),
} satisfies RequiredPluginEndpointSchemas<typeof docugenerateEndpointsNested>;

export const docugenerateEndpointMeta = {
	'documents.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a stored generated document by ID.',
	},
	'documents.generate': {
		riskLevel: 'destructive',
		description:
			'Generate a document based on a template and a data set. It is possible to specify one of the following values for the `Content-Type` header when making the request: - `multipart/form-data` : using this content type is mandatory if you pass a binary `file` containing the data - `application/json` : if you pass the `data` as JSON, then either one the content types can be used To control how the browser handles the generated document, specify a value for the `Content-Disposition` header in your request: - `attachment` : the document will be downloaded by the browser (by default if no value is provided) - `inline` : the document will be displayed directly in the browser (if supported by the browser) You can also specify one of the following values for the `Accept` header, depending on how you want to receive the generated document: - `application/json` : the generated document is stored in the cloud and the response is a JSON object following the Document schema - `application/octet-stream` : the generated document is not stored in the cloud and the response represents the document in binary format In case of the binary format response, the server will return two additional headers: - `Content-Disposition` : which specifies the filename of the generated document - `X-Document-Id` : which contains the unique ID associated with the generated document.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Fetch a generated document’s metadata by ID. Use download to retrieve the document bytes.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'List all documents generated from the template `template_id`. The `template_id` should be provided as a query parameter. Results are ordered by the `created` time in descending order.',
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Rename a generated document by ID without regenerating the file.',
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Create a template from a `.docx`, `.doc`, `.odt`, `.rtf`, `.txt` or `.sql` file. Make sure to use the `multipart/form-data` content type when making the request. This is required for submitting the binary `file` containing the template.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete the saved template and stop using it to generate documents.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Fetch the template definition and its tags by ID. Use download to retrieve the source template.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'List all templates, ordered by the `created` time in descending order.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			'Change template settings or replace the uploaded source file by ID. Replacing delimiters rereads the template tags.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof docugenerateEndpointsNested
>;
