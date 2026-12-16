// Generated with endpoints/operation-types.ts from Airparser's OpenAPI spec:
// one entry per operation in airparser-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { airparserSchemaEntry } from './openapi-schema';
import { createAirparserOperation as op } from './operations';

export const airparserEndpointsNested = {
	documents: {
		get: op('documents.get'),
		getExtended: op('documents.getExtended'),
		list: op('documents.list'),
		parse: op('documents.parse'),
		upload: op('documents.upload'),
	},
	inboxes: {
		create: op('inboxes.create'),
		delete: op('inboxes.delete'),
		get: op('inboxes.get'),
		list: op('inboxes.list'),
	},
	schemas: {
		clone: op('schemas.clone'),
		update: op('schemas.update'),
	},
} as const;

export const airparserEndpointSchemas = {
	'documents.get': airparserSchemaEntry('documents.get'),
	'documents.getExtended': airparserSchemaEntry('documents.getExtended'),
	'documents.list': airparserSchemaEntry('documents.list'),
	'documents.parse': airparserSchemaEntry('documents.parse'),
	'documents.upload': airparserSchemaEntry('documents.upload'),
	'inboxes.create': airparserSchemaEntry('inboxes.create'),
	'inboxes.delete': airparserSchemaEntry('inboxes.delete'),
	'inboxes.get': airparserSchemaEntry('inboxes.get'),
	'inboxes.list': airparserSchemaEntry('inboxes.list'),
	'schemas.clone': airparserSchemaEntry('schemas.clone'),
	'schemas.update': airparserSchemaEntry('schemas.update'),
} satisfies RequiredPluginEndpointSchemas<typeof airparserEndpointsNested>;

export const airparserEndpointMeta = {
	'documents.get': {
		riskLevel: 'read',
		description: 'Read the parsed webhook-style structure for one document.',
	},
	'documents.getExtended': {
		riskLevel: 'read',
		description:
			'Read document details, including the extracted and original text when available.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'List documents in an inbox with optional date, text and status filters.',
	},
	'documents.parse': {
		riskLevel: 'destructive',
		description:
			'Upload a document and wait about a minute for extraction. The response indicates when the document is still processing.',
	},
	'documents.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a document or ZIP archive for background parsing. The reply includes the tracking ID.',
	},
	'inboxes.create': {
		riskLevel: 'write',
		description:
			'Create an inbox with a name and select its text or vision parsing engine.',
	},
	'inboxes.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently remove the inbox and stop its document extraction.',
	},
	'inboxes.get': {
		riskLevel: 'read',
		description:
			'Fetch the inbox configuration and its current extraction schema.',
	},
	'inboxes.list': {
		riskLevel: 'read',
		description: 'List the inboxes accessible to the current API key.',
	},
	'schemas.clone': {
		riskLevel: 'write',
		description: 'Copy one inbox’s extraction schema to the destination inbox.',
	},
	'schemas.update': {
		riskLevel: 'write',
		description:
			'Replace the inbox extraction fields for future document parsing.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof airparserEndpointsNested
>;
