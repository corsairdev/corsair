// Generated with endpoints/operation-types.ts from Prospeo's OpenAPI spec:
// one entry per operation in prospeo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { prospeoSchemaEntry } from './openapi-schema';
import { createProspeoOperation as op } from './operations';

export const prospeoEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	companies: {
		enrich: op('companies.enrich'),
		enrichMany: op('companies.enrichMany'),
		search: op('companies.search'),
	},
	filters: {
		suggest: op('filters.suggest'),
	},
	people: {
		enrich: op('people.enrich'),
		enrichMany: op('people.enrichMany'),
		search: op('people.search'),
	},
} as const;

export const prospeoEndpointSchemas = {
	'account.get': prospeoSchemaEntry('account.get'),
	'companies.enrich': prospeoSchemaEntry('companies.enrich'),
	'companies.enrichMany': prospeoSchemaEntry('companies.enrichMany'),
	'companies.search': prospeoSchemaEntry('companies.search'),
	'filters.suggest': prospeoSchemaEntry('filters.suggest'),
	'people.enrich': prospeoSchemaEntry('people.enrich'),
	'people.enrichMany': prospeoSchemaEntry('people.enrichMany'),
	'people.search': prospeoSchemaEntry('people.search'),
} satisfies RequiredPluginEndpointSchemas<typeof prospeoEndpointsNested>;

export const prospeoEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Read your Prospeo plan, balance and credit renewal date.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description: 'Enrich a single company record.',
	},
	'companies.enrichMany': {
		riskLevel: 'read',
		description: 'Enrich up to 50 company records synchronously.',
	},
	'companies.search': {
		riskLevel: 'read',
		description: 'Search companies with page and filter controls.',
	},
	'filters.suggest': {
		riskLevel: 'read',
		description: 'Find supported search filter values.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description: 'Enrich a single person record.',
	},
	'people.enrichMany': {
		riskLevel: 'read',
		description: 'Enrich up to 50 person records synchronously.',
	},
	'people.search': {
		riskLevel: 'read',
		description: 'Search people with page and filter controls.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof prospeoEndpointsNested>;
