// Generated with endpoints/operation-types.ts from Documentero's OpenAPI spec:
// one entry per operation in documentero-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { documenteroSchemaEntry } from './openapi-schema';
import { createDocumenteroOperation as op } from './operations';

export const documenteroEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	documents: {
		generate: op('documents.generate'),
	},
	templates: {
		getMetadata: op('templates.getMetadata'),
		list: op('templates.list'),
	},
} as const;

export const documenteroEndpointSchemas = {
	'account.get': documenteroSchemaEntry('account.get'),
	'documents.generate': documenteroSchemaEntry('documents.generate'),
	'templates.getMetadata': documenteroSchemaEntry('templates.getMetadata'),
	'templates.list': documenteroSchemaEntry('templates.list'),
} satisfies RequiredPluginEndpointSchemas<typeof documenteroEndpointsNested>;

export const documenteroEndpointMeta = {
	'account.get': {
		riskLevel: 'write',
		description:
			'Read the name of the account associated with the current API key.',
	},
	'documents.generate': {
		riskLevel: 'destructive',
		description:
			'Merge the supplied template data, select Word, PDF, or Excel output, and optionally send the generated file to the specified recipients.',
	},
	'templates.getMetadata': {
		riskLevel: 'write',
		description:
			'Retrieve the template fields and supported formats, or request its JSON Schema.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List the document templates and their IDs for this account.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof documenteroEndpointsNested
>;
