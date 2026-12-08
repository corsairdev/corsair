// Generated with endpoints/operation-types.ts from Censusbureau's OpenAPI spec:
// one entry per operation in censusbureau-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { censusbureauSchemaEntry } from './openapi-schema';
import { createCensusbureauOperation as op } from './operations';

export const censusbureauEndpointsNested = {
	datasets: {
		get: op('datasets.get'),
		list: op('datasets.list'),
		query: op('datasets.query'),
	},
	examples: {
		list: op('examples.list'),
	},
	geographies: {
		list: op('geographies.list'),
	},
	groups: {
		get: op('groups.get'),
		list: op('groups.list'),
	},
	tags: {
		list: op('tags.list'),
	},
	variables: {
		get: op('variables.get'),
		list: op('variables.list'),
	},
} as const;

export const censusbureauEndpointSchemas = {
	'datasets.get': censusbureauSchemaEntry('datasets.get'),
	'datasets.list': censusbureauSchemaEntry('datasets.list'),
	'datasets.query': censusbureauSchemaEntry('datasets.query'),
	'examples.list': censusbureauSchemaEntry('examples.list'),
	'geographies.list': censusbureauSchemaEntry('geographies.list'),
	'groups.get': censusbureauSchemaEntry('groups.get'),
	'groups.list': censusbureauSchemaEntry('groups.list'),
	'tags.list': censusbureauSchemaEntry('tags.list'),
	'variables.get': censusbureauSchemaEntry('variables.get'),
	'variables.list': censusbureauSchemaEntry('variables.list'),
} satisfies RequiredPluginEndpointSchemas<typeof censusbureauEndpointsNested>;

export const censusbureauEndpointMeta = {
	'datasets.get': {
		riskLevel: 'read',
		description: 'Get catalog metadata for a Census dataset.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'Discover datasets available from the Census Data API.',
	},
	'datasets.query': {
		riskLevel: 'read',
		description: 'Query aggregate, time series, or microdata variables.',
	},
	'examples.list': {
		riskLevel: 'read',
		description: 'List the published query examples for a dataset.',
	},
	'geographies.list': {
		riskLevel: 'read',
		description: 'List geography levels and their parent levels.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get variables in a Census group.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List Census dataset variable groups.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List tags applied to a Census dataset.',
	},
	'variables.get': {
		riskLevel: 'read',
		description: 'Get metadata for one Census variable.',
	},
	'variables.list': {
		riskLevel: 'read',
		description: 'List variables defined by a Census dataset.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof censusbureauEndpointsNested
>;
