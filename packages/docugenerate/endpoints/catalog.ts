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
			'Generate a document from a template and either inline `data` (JSON) or a spreadsheet `file`; a `file` is sent as multipart automatically. By default DocuGenerate stores the document and the result is its metadata. Set `return_binary: true` to get the file itself as base64 without storing it in DocuGenerate; files up to 50 MiB come back inline, and a host that keeps files may return a `fileId` instead. If no file comes back, the result carries `fileUnavailable`.',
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
