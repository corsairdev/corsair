// Generated with endpoints/operation-types.ts from Builderio's OpenAPI spec:
// one entry per operation in builderio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { builderioSchemaEntry } from './openapi-schema';
import { createBuilderioOperation as op } from './operations';

export const builderioEndpointsNested = {
	assets: {
		deleteByUrl: op('assets.deleteByUrl'),
		upload: op('assets.upload'),
	},
	entries: {
		create: op('entries.create'),
		delete: op('entries.delete'),
		list: op('entries.list'),
		replace: op('entries.replace'),
		update: op('entries.update'),
	},
} as const;

export const builderioEndpointSchemas = {
	'assets.deleteByUrl': builderioSchemaEntry('assets.deleteByUrl'),
	'assets.upload': builderioSchemaEntry('assets.upload'),
	'entries.create': builderioSchemaEntry('entries.create'),
	'entries.delete': builderioSchemaEntry('entries.delete'),
	'entries.list': builderioSchemaEntry('entries.list'),
	'entries.replace': builderioSchemaEntry('entries.replace'),
	'entries.update': builderioSchemaEntry('entries.update'),
} satisfies RequiredPluginEndpointSchemas<typeof builderioEndpointsNested>;

export const builderioEndpointMeta = {
	'assets.deleteByUrl': {
		riskLevel: 'destructive',
		description:
			'Delete an asset by its original Builder CDN URL. The plugin URL-encodes the asset URL when submitting it.',
	},
	'assets.upload': {
		riskLevel: 'destructive',
		description:
			'Upload file bytes or import a file at a public HTTPS URL. The result can be published to the Asset Library.',
	},
	'entries.create': {
		riskLevel: 'destructive',
		description:
			'Create an entry in a Builder model. Published entries become available through Content API and changes can trigger webhooks.',
	},
	'entries.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an entry from the specified Builder model. Webhooks fire by default when the entry changes.',
	},
	'entries.list': {
		riskLevel: 'read',
		description:
			'Read content from one Builder model. Use limit and offset for paging. With noTargeting, entries are returned independently of the visitor targeting attributes.',
	},
	'entries.replace': {
		riskLevel: 'destructive',
		description:
			'Replace a Builder entry in full or create it at the supplied ID. Properties omitted from the representation are deleted.',
	},
	'entries.update': {
		riskLevel: 'destructive',
		description:
			'Patch selected properties of a Builder entry. This can change publication state or trigger webhooks unless triggerWebhooks is false.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof builderioEndpointsNested
>;
