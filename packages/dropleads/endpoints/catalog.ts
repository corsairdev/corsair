// Generated with endpoints/operation-types.ts from Dropleads's OpenAPI spec:
// one entry per operation in dropleads-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { dropleadsSchemaEntry } from './openapi-schema';
import { createDropleadsOperation as op } from './operations';

export const dropleadsEndpointsNested = {
	companies: {
		count: op('companies.count'),
		enrich: op('companies.enrich'),
		preview: op('companies.preview'),
		search: op('companies.search'),
	},
	credits: {
		getBalance: op('credits.getBalance'),
	},
	emails: {
		find: op('emails.find'),
		verify: op('emails.verify'),
	},
	people: {
		bulkEnrich: op('people.bulkEnrich'),
		count: op('people.count'),
		enrich: op('people.enrich'),
		estimateExportCost: op('people.estimateExportCost'),
		search: op('people.search'),
		simpleBulkEnrich: op('people.simpleBulkEnrich'),
		simpleEnrich: op('people.simpleEnrich'),
	},
	phones: {
		findMobile: op('phones.findMobile'),
	},
} as const;

export const dropleadsEndpointSchemas = {
	'companies.count': dropleadsSchemaEntry('companies.count'),
	'companies.enrich': dropleadsSchemaEntry('companies.enrich'),
	'companies.preview': dropleadsSchemaEntry('companies.preview'),
	'companies.search': dropleadsSchemaEntry('companies.search'),
	'credits.getBalance': dropleadsSchemaEntry('credits.getBalance'),
	'emails.find': dropleadsSchemaEntry('emails.find'),
	'emails.verify': dropleadsSchemaEntry('emails.verify'),
	'people.bulkEnrich': dropleadsSchemaEntry('people.bulkEnrich'),
	'people.count': dropleadsSchemaEntry('people.count'),
	'people.enrich': dropleadsSchemaEntry('people.enrich'),
	'people.estimateExportCost': dropleadsSchemaEntry(
		'people.estimateExportCost',
	),
	'people.search': dropleadsSchemaEntry('people.search'),
	'people.simpleBulkEnrich': dropleadsSchemaEntry('people.simpleBulkEnrich'),
	'people.simpleEnrich': dropleadsSchemaEntry('people.simpleEnrich'),
	'phones.findMobile': dropleadsSchemaEntry('phones.findMobile'),
} satisfies RequiredPluginEndpointSchemas<typeof dropleadsEndpointsNested>;

export const dropleadsEndpointMeta = {
	'companies.count': {
		riskLevel: 'read',
		description:
			'Get the total number of companies matching filters. Does not consume credits.',
	},
	'companies.enrich': {
		riskLevel: 'destructive',
		description:
			'Get full company records by domain or company name. DropLeads charges credits per match. Submit at most 50 domains and names in total.',
	},
	'companies.preview': {
		riskLevel: 'read',
		description:
			'Preview a small sample of companies matching filters. No credits charged.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Search for companies using filters. The public reference describes charges for returned companies.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description:
			'Get the current credit balance from the unified V2 credits table.',
	},
	'emails.find': {
		riskLevel: 'destructive',
		description:
			'Find a work email for a person given their name and company information. Required fields: `first_name`, `last_name`, and at least one of `company_domain` or `company_name`. Credits: 1 credit per successful lookup. No credits charged when status is `not_found`.',
	},
	'emails.verify': {
		riskLevel: 'destructive',
		description:
			'Verify the deliverability of a single email address. Required fields: `email` Credits: 0.1 credits for `valid` or `invalid` results. No credits charged for `catch_all` or `unknown`.',
	},
	'people.bulkEnrich': {
		riskLevel: 'destructive',
		description:
			'Enrich up to 10 people in a single request. Each match is verified individually. Deducts 0.2 credits per verified lead.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Get the total number of contacts matching filters. Does not consume credits.',
	},
	'people.enrich': {
		riskLevel: 'destructive',
		description:
			'Enrich a single person. Runs email verification and returns the record only if the email is verified. Deducts 0.2 credits per verified lead. At least one identifier is required: `id` (lead ID from search), LinkedIn URL alone, email + organization, or name + organization/domain.',
	},
	'people.estimateExportCost': {
		riskLevel: 'read',
		description:
			'Check the credit cost before saving/exporting leads by count or by explicit lead IDs. Does not consume credits.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Search for contacts using filters. Returns masked data (no email/phone revealed). Does not consume credits.',
	},
	'people.simpleBulkEnrich': {
		riskLevel: 'destructive',
		description:
			'Enrich up to 10 people without email verification. Deducts 0.2 credits per lead. Each item in `details` accepts `id` (lead ID from search) as the fastest identifier, or LinkedIn URL, email + organization, or name + organization/domain.',
	},
	'people.simpleEnrich': {
		riskLevel: 'destructive',
		description:
			'Enrich a single person without email verification - returns the match directly. Deducts 0.2 credits per lead. At least one identifier is required: `id` (lead ID from search), LinkedIn URL alone, email + organization, or name + organization/domain.',
	},
	'phones.findMobile': {
		riskLevel: 'destructive',
		description:
			'Find a mobile phone number for a person using their LinkedIn profile URL. Required fields: `linkedin_url` Credits: 3 credits per successful lookup.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof dropleadsEndpointsNested
>;
