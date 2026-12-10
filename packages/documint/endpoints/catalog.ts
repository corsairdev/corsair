// Generated with endpoints/operation-types.ts from Documint's Postman collection:
// one entry per operation in documint-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { documintSchemaEntry } from './openapi-schema';
import { createDocumintOperation as op } from './operations';

export const documintEndpointsNested = {
	documents: {
		create: op('documents.create'),
	},
	templates: {
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
} as const;

export const documintEndpointSchemas = {
	'documents.create': documintSchemaEntry('documents.create'),
	'templates.delete': documintSchemaEntry('templates.delete'),
	'templates.get': documintSchemaEntry('templates.get'),
	'templates.list': documintSchemaEntry('templates.list'),
	'templates.update': documintSchemaEntry('templates.update'),
} satisfies RequiredPluginEndpointSchemas<typeof documintEndpointsNested>;

export const documintEndpointMeta = {
	'documents.create': {
		riskLevel: 'destructive',
		description:
			'Generate one PDF from a template and supplied merge data. An active document consumes one merge from the account quota. The returned URL is subject to the provider retention policy. Set preview to true for a free, watermarked preview.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete one template by ID. This action cannot be undone.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Retrieve one template by ID. Use field selection to request only the metadata you need.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'List templates for the authenticated account, with pagination, sorting, field selection and comparison, membership, existence or regex filters.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description:
			'Change the display name of a template, or move it to or from trash.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof documintEndpointsNested>;
