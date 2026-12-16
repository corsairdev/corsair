// Generated with endpoints/operation-types.ts from Datalegion's OpenAPI spec:
// one entry per operation in datalegion-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { datalegionSchemaEntry } from './openapi-schema';
import { createDatalegionOperation as op } from './operations';

export const datalegionEndpointsNested = {
	companies: {
		bulkEnrich: op('companies.bulkEnrich'),
		count: op('companies.count'),
		discover: op('companies.discover'),
		enrich: op('companies.enrich'),
		reportIssue: op('companies.reportIssue'),
		search: op('companies.search'),
	},
	credits: {
		getBalance: op('credits.getBalance'),
	},
	people: {
		bulkEnrich: op('people.bulkEnrich'),
		bulkEnrichContacts: op('people.bulkEnrichContacts'),
		count: op('people.count'),
		discover: op('people.discover'),
		enrich: op('people.enrich'),
		reportIssue: op('people.reportIssue'),
		search: op('people.search'),
	},
	sandbox: {
		companies: {
			bulkEnrich: op('sandbox.companies.bulkEnrich'),
			count: op('sandbox.companies.count'),
			discover: op('sandbox.companies.discover'),
			enrich: op('sandbox.companies.enrich'),
			search: op('sandbox.companies.search'),
		},
		people: {
			bulkEnrich: op('sandbox.people.bulkEnrich'),
			count: op('sandbox.people.count'),
			discover: op('sandbox.people.discover'),
			enrich: op('sandbox.people.enrich'),
			search: op('sandbox.people.search'),
		},
	},
	service: {
		getHealth: op('service.getHealth'),
	},
	utility: {
		clean: op('utility.clean'),
		hashEmail: op('utility.hashEmail'),
		validate: op('utility.validate'),
	},
} as const;

export const datalegionEndpointSchemas = {
	'companies.bulkEnrich': datalegionSchemaEntry('companies.bulkEnrich'),
	'companies.count': datalegionSchemaEntry('companies.count'),
	'companies.discover': datalegionSchemaEntry('companies.discover'),
	'companies.enrich': datalegionSchemaEntry('companies.enrich'),
	'companies.reportIssue': datalegionSchemaEntry('companies.reportIssue'),
	'companies.search': datalegionSchemaEntry('companies.search'),
	'credits.getBalance': datalegionSchemaEntry('credits.getBalance'),
	'people.bulkEnrich': datalegionSchemaEntry('people.bulkEnrich'),
	'people.bulkEnrichContacts': datalegionSchemaEntry(
		'people.bulkEnrichContacts',
	),
	'people.count': datalegionSchemaEntry('people.count'),
	'people.discover': datalegionSchemaEntry('people.discover'),
	'people.enrich': datalegionSchemaEntry('people.enrich'),
	'people.reportIssue': datalegionSchemaEntry('people.reportIssue'),
	'people.search': datalegionSchemaEntry('people.search'),
	'sandbox.companies.bulkEnrich': datalegionSchemaEntry(
		'sandbox.companies.bulkEnrich',
	),
	'sandbox.companies.count': datalegionSchemaEntry('sandbox.companies.count'),
	'sandbox.companies.discover': datalegionSchemaEntry(
		'sandbox.companies.discover',
	),
	'sandbox.companies.enrich': datalegionSchemaEntry('sandbox.companies.enrich'),
	'sandbox.companies.search': datalegionSchemaEntry('sandbox.companies.search'),
	'sandbox.people.bulkEnrich': datalegionSchemaEntry(
		'sandbox.people.bulkEnrich',
	),
	'sandbox.people.count': datalegionSchemaEntry('sandbox.people.count'),
	'sandbox.people.discover': datalegionSchemaEntry('sandbox.people.discover'),
	'sandbox.people.enrich': datalegionSchemaEntry('sandbox.people.enrich'),
	'sandbox.people.search': datalegionSchemaEntry('sandbox.people.search'),
	'service.getHealth': datalegionSchemaEntry('service.getHealth'),
	'utility.clean': datalegionSchemaEntry('utility.clean'),
	'utility.hashEmail': datalegionSchemaEntry('utility.hashEmail'),
	'utility.validate': datalegionSchemaEntry('utility.validate'),
} satisfies RequiredPluginEndpointSchemas<typeof datalegionEndpointsNested>;

export const datalegionEndpointMeta = {
	'companies.bulkEnrich': {
		riskLevel: 'destructive',
		description:
			'Enrich one to 50 records in input order. Each matched item is billed independently in production. Inspect item-level errors before retrying individual records.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Get a free rounded match count using exactly one of filters, sql, or es_query. Inspect total_status for the meaning of the count.',
	},
	'companies.discover': {
		riskLevel: 'destructive',
		description:
			'Describe the records in natural language. The production call can consume credits per returned row, up to 100 per page. Use the same query with next_cursor for paging.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Look up the best match for one company. A matched record uses one enrichment credit in production. No match returns 404.',
	},
	'companies.reportIssue': {
		riskLevel: 'write',
		description:
			'Send a company data correction to Data Legion. Provide a corrected value or comment, and name the field for a field-level or group-level report.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Search using exactly one of filters, sql, or es_query. The production call can consume credits per returned row, up to 100 per page. For the next page reuse the input with next_cursor as cursor.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description:
			'Check remaining credits by contract. A null remaining balance on an unlimited contract is valid.',
	},
	'people.bulkEnrich': {
		riskLevel: 'destructive',
		description:
			'Enrich one to 50 records in input order. Each matched item is billed independently in production. Inspect item-level errors before retrying individual records.',
	},
	'people.bulkEnrichContacts': {
		riskLevel: 'destructive',
		description:
			'Enrich up to 50 LinkedIn profiles with just emails, phones, or both. Each item is billed to the credit pools covering its requested groups.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Get a free rounded match count using exactly one of filters, sql, or es_query. Inspect total_status for the meaning of the count.',
	},
	'people.discover': {
		riskLevel: 'destructive',
		description:
			'Describe the records in natural language. The production call can consume credits per returned row, up to 100 per page. Use the same query with next_cursor for paging.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			'Look up the best match for one person. A matched record uses one enrichment credit in production. No match returns 404.',
	},
	'people.reportIssue': {
		riskLevel: 'write',
		description:
			'Send a person data correction to Data Legion. Provide a corrected value or comment, and name the field for a field-level or group-level report.',
	},
	'people.search': {
		riskLevel: 'destructive',
		description:
			'Search using exactly one of filters, sql, or es_query. The production call can consume credits per returned row, up to 100 per page. For the next page reuse the input with next_cursor as cursor.',
	},
	'sandbox.companies.bulkEnrich': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.companies.count': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.companies.discover': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. The sandbox accepts only fixed example queries.',
	},
	'sandbox.companies.enrich': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.companies.search': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.people.bulkEnrich': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.people.count': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.people.discover': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. The sandbox accepts only fixed example queries.',
	},
	'sandbox.people.enrich': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'sandbox.people.search': {
		riskLevel: 'read',
		description:
			'Use the authenticated sandbox for this operation. Responses use synthetic records, and the call is free. Input validation uses the production request rules.',
	},
	'service.getHealth': {
		riskLevel: 'read',
		description: 'Check the current health of the Data Legion REST API.',
	},
	'utility.clean': {
		riskLevel: 'read',
		description:
			'Normalize named email, name, phone, or address fields. This operation does not use credits.',
	},
	'utility.hashEmail': {
		riskLevel: 'read',
		description:
			'Normalize and hash an email address as SHA-256, SHA-1, and MD5 for matching. This operation does not use credits.',
	},
	'utility.validate': {
		riskLevel: 'read',
		description:
			'Check supplied field formats and see errors, warnings, and suggestions. Email validation checks the domain and does not check the mailbox.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof datalegionEndpointsNested
>;
