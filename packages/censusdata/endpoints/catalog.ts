// Generated with endpoints/operation-types.ts from CensusData's OpenAPI spec:
// one entry per operation in censusdata-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { censusdataSchemaEntry } from './openapi-schema';
import { createCensusDataOperation as op } from './operations';

export const censusdataEndpointsNested = {
	documentation: {
		getSkill: op('documentation.getSkill'),
	},
	queries: {
		get: op('queries.get'),
		run: op('queries.run'),
	},
	service: {
		getHealth: op('service.getHealth'),
	},
	variables: {
		explore: op('variables.explore'),
		list: op('variables.list'),
	},
} as const;

export const censusdataEndpointSchemas = {
	'documentation.getSkill': censusdataSchemaEntry('documentation.getSkill'),
	'queries.get': censusdataSchemaEntry('queries.get'),
	'queries.run': censusdataSchemaEntry('queries.run'),
	'service.getHealth': censusdataSchemaEntry('service.getHealth'),
	'variables.explore': censusdataSchemaEntry('variables.explore'),
	'variables.list': censusdataSchemaEntry('variables.list'),
} satisfies RequiredPluginEndpointSchemas<typeof censusdataEndpointsNested>;

export const censusdataEndpointMeta = {
	'documentation.getSkill': {
		riskLevel: 'read',
		description:
			'Returns the US_CENSUS_SKILL.md file contents defining the AI agent skill.',
	},
	'queries.get': {
		riskLevel: 'read',
		description:
			'Natural Language Query Endpoint (GET). Requires an existing CensusData API key. Check the provider’s signup availability before requesting new access.',
	},
	'queries.run': {
		riskLevel: 'read',
		description:
			'Natural Language Query Endpoint (POST). Requires an existing CensusData API key. Check the provider’s signup availability before requesting new access.',
	},
	'service.getHealth': {
		riskLevel: 'read',
		description:
			'Simple health check endpoint to verify the API and keys are loaded.',
	},
	'variables.explore': {
		riskLevel: 'read',
		description:
			'Search the live US Census Bureau metadata repository for variables matching a keyword or concept. Allows developers, AI agents, and web UI users to discover what is possible without enumerating all 28,000 variables.',
	},
	'variables.list': {
		riskLevel: 'read',
		description:
			'List variable codes from a selected Census dataset and filter by table or keyword.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof censusdataEndpointsNested
>;
