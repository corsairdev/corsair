// Generated with endpoints/operation-types.ts from Finlight's OpenAPI spec:
// one entry per operation in finlight-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { finlightSchemaEntry } from './openapi-schema';
import { createFinlightOperation as op } from './operations';

export const finlightEndpointsNested = {
	articles: {
		get: op('articles.get'),
		getByLink: op('articles.getByLink'),
		search: op('articles.search'),
	},
	companies: {
		get: op('companies.get'),
		list: op('companies.list'),
	},
	sources: {
		list: op('sources.list'),
	},
} as const;

export const finlightEndpointSchemas = {
	'articles.get': finlightSchemaEntry('articles.get'),
	'articles.getByLink': finlightSchemaEntry('articles.getByLink'),
	'articles.search': finlightSchemaEntry('articles.search'),
	'companies.get': finlightSchemaEntry('companies.get'),
	'companies.list': finlightSchemaEntry('companies.list'),
	'sources.list': finlightSchemaEntry('sources.list'),
} satisfies RequiredPluginEndpointSchemas<typeof finlightEndpointsNested>;

export const finlightEndpointMeta = {
	'articles.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single article by its Finlight article ID. Each call costs one credit.',
	},
	'articles.getByLink': {
		riskLevel: 'read',
		description:
			'Resolve a source article URL, including pre-index IDs, with a custom-source entitlement. Each call costs one credit.',
	},
	'articles.search': {
		riskLevel: 'read',
		description:
			'Search financial articles with a cursor and optional company and event data. Each result page costs one credit.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Retrieve one company record or revalidate a cached copy with its ETag. Each call, including a 304, costs one credit.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Resolve one ticker, name, ISIN or listing notation, or look up to ten company IDs. Each call costs one credit.',
	},
	'sources.list': {
		riskLevel: 'read',
		description:
			'List the source catalog in domain order. Each call costs one credit.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof finlightEndpointsNested>;
