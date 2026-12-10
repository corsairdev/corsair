// Generated with endpoints/operation-types.ts from Aviato's OpenAPI spec:
// one entry per operation in aviato-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { aviatoSchemaEntry } from './openapi-schema';
import { createAviatoOperation as op } from './operations';

export const aviatoEndpointsNested = {
	billing: {
		getBalance: op('billing.getBalance'),
	},
	companies: {
		enrich: op('companies.enrich'),
		enrichBulk: op('companies.enrichBulk'),
		getFinancials: op('companies.getFinancials'),
		getLegal: op('companies.getLegal'),
		getSocialMetrics: op('companies.getSocialMetrics'),
		getWebTraffic: op('companies.getWebTraffic'),
		listAcquisitions: op('companies.listAcquisitions'),
		listEmployees: op('companies.listEmployees'),
		listFounders: op('companies.listFounders'),
		listFundInvestments: op('companies.listFundInvestments'),
		listFundingRounds: op('companies.listFundingRounds'),
		listFunds: op('companies.listFunds'),
		listInvestments: op('companies.listInvestments'),
		listOutboundInvestments: op('companies.listOutboundInvestments'),
		search: op('companies.search'),
	},
	exports: {
		getChunkLink: op('exports.getChunkLink'),
		getLinks: op('exports.getLinks'),
		list: op('exports.list'),
		listChunks: op('exports.listChunks'),
	},
	geocoder: {
		search: op('geocoder.search'),
	},
	people: {
		enrich: op('people.enrich'),
		enrichBulk: op('people.enrichBulk'),
		getAdEmailHashes: op('people.getAdEmailHashes'),
		getContactInfo: op('people.getContactInfo'),
		getContactInfoBulk: op('people.getContactInfoBulk'),
		getEmail: op('people.getEmail'),
		getEmailHash: op('people.getEmailHash'),
		getPhone: op('people.getPhone'),
		listCompanyInvestments: op('people.listCompanyInvestments'),
		listFoundedCompanies: op('people.listFoundedCompanies'),
		listFundInvestments: op('people.listFundInvestments'),
		listVestings: op('people.listVestings'),
		search: op('people.search'),
		searchSimple: op('people.searchSimple'),
	},
} as const;

export const aviatoEndpointSchemas = {
	'billing.getBalance': aviatoSchemaEntry('billing.getBalance'),
	'companies.enrich': aviatoSchemaEntry('companies.enrich'),
	'companies.enrichBulk': aviatoSchemaEntry('companies.enrichBulk'),
	'companies.getFinancials': aviatoSchemaEntry('companies.getFinancials'),
	'companies.getLegal': aviatoSchemaEntry('companies.getLegal'),
	'companies.getSocialMetrics': aviatoSchemaEntry('companies.getSocialMetrics'),
	'companies.getWebTraffic': aviatoSchemaEntry('companies.getWebTraffic'),
	'companies.listAcquisitions': aviatoSchemaEntry('companies.listAcquisitions'),
	'companies.listEmployees': aviatoSchemaEntry('companies.listEmployees'),
	'companies.listFounders': aviatoSchemaEntry('companies.listFounders'),
	'companies.listFundInvestments': aviatoSchemaEntry(
		'companies.listFundInvestments',
	),
	'companies.listFundingRounds': aviatoSchemaEntry(
		'companies.listFundingRounds',
	),
	'companies.listFunds': aviatoSchemaEntry('companies.listFunds'),
	'companies.listInvestments': aviatoSchemaEntry('companies.listInvestments'),
	'companies.listOutboundInvestments': aviatoSchemaEntry(
		'companies.listOutboundInvestments',
	),
	'companies.search': aviatoSchemaEntry('companies.search'),
	'exports.getChunkLink': aviatoSchemaEntry('exports.getChunkLink'),
	'exports.getLinks': aviatoSchemaEntry('exports.getLinks'),
	'exports.list': aviatoSchemaEntry('exports.list'),
	'exports.listChunks': aviatoSchemaEntry('exports.listChunks'),
	'geocoder.search': aviatoSchemaEntry('geocoder.search'),
	'people.enrich': aviatoSchemaEntry('people.enrich'),
	'people.enrichBulk': aviatoSchemaEntry('people.enrichBulk'),
	'people.getAdEmailHashes': aviatoSchemaEntry('people.getAdEmailHashes'),
	'people.getContactInfo': aviatoSchemaEntry('people.getContactInfo'),
	'people.getContactInfoBulk': aviatoSchemaEntry('people.getContactInfoBulk'),
	'people.getEmail': aviatoSchemaEntry('people.getEmail'),
	'people.getEmailHash': aviatoSchemaEntry('people.getEmailHash'),
	'people.getPhone': aviatoSchemaEntry('people.getPhone'),
	'people.listCompanyInvestments': aviatoSchemaEntry(
		'people.listCompanyInvestments',
	),
	'people.listFoundedCompanies': aviatoSchemaEntry(
		'people.listFoundedCompanies',
	),
	'people.listFundInvestments': aviatoSchemaEntry('people.listFundInvestments'),
	'people.listVestings': aviatoSchemaEntry('people.listVestings'),
	'people.search': aviatoSchemaEntry('people.search'),
	'people.searchSimple': aviatoSchemaEntry('people.searchSimple'),
} satisfies RequiredPluginEndpointSchemas<typeof aviatoEndpointsNested>;

export const aviatoEndpointMeta = {
	'billing.getBalance': {
		riskLevel: 'read',
		description: 'Get the credit balance for the team.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Get enriched details on a company. Aviato charges for full lookups that return data and does not publish a unit rate. Preview is free. A lookup that fails the require test returns 404 without charging a credit.',
	},
	'companies.enrichBulk': {
		riskLevel: 'read',
		description:
			'Get enriched details on multiple companies. Each successful lookup returns the same company object as `/company/enrich`. At most 100 billable lookups in one call at the team’s rate. Lookups without a matching result are uncharged. Aviato does not publish the unit rate for this endpoint.',
	},
	'companies.getFinancials': {
		riskLevel: 'read',
		description:
			"Get a company's financial information, including the estimated annual revenue range. Returns 404 without charging when no category data is available.",
	},
	'companies.getLegal': {
		riskLevel: 'read',
		description:
			"Get a company's legal identifiers and registered name. Returns 404 without charging when no category data is available.",
	},
	'companies.getSocialMetrics': {
		riskLevel: 'read',
		description:
			"Get a company's social audience counts and growth metrics. Returns 404 without charging when no category data is available.",
	},
	'companies.getWebTraffic': {
		riskLevel: 'read',
		description:
			"Get a company's web traffic history, sources, and visitor geography. Returns 404 without charging when no category data is available.",
	},
	'companies.listAcquisitions': {
		riskLevel: 'read',
		description:
			'Get the companies that have been acquired by the specified company.',
	},
	'companies.listEmployees': {
		riskLevel: 'read',
		description: 'Get the employees of the specified company.',
	},
	'companies.listFounders': {
		riskLevel: 'read',
		description: 'Get the founders of the specified company.',
	},
	'companies.listFundInvestments': {
		riskLevel: 'read',
		description:
			'Get the individual funds that a company has invested in. For example, Sequoia Capital may have a "Growth Fund".',
	},
	'companies.listFundingRounds': {
		riskLevel: 'read',
		description: 'Get the funding rounds of the specified company.',
	},
	'companies.listFunds': {
		riskLevel: 'read',
		description: 'Gets the funds that a company has raised.',
	},
	'companies.listInvestments': {
		riskLevel: 'read',
		description:
			'Get a list of the investments made into the specified company.',
	},
	'companies.listOutboundInvestments': {
		riskLevel: 'read',
		description: 'Gets the outbound investments that a company has made.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Search using the Aviato DSL. There is no application clause-count cap. Filter nesting is capped at 100 groups; excessive nesting returns 400. Backend query limits, request-size limits, and runtime/resource limits can still constrain searches. A customer may run at most 15 searches concurrently, shared across all API keys, person GET/POST search and company search. Excess concurrency returns 429 with Retry-After. Admission failures return 503 rather than bypassing the limit. Enrichment rate limits are unchanged. Request up to 250 matches at a time. Offset plus limit must be at most 10,000. Searches can consume credits. Aviato does not publish a unit rate.',
	},
	'exports.getChunkLink': {
		riskLevel: 'destructive',
		description:
			'Get the download link for a specific chunk. Set expiry in minutes. Corsair removes credential parameters from presigned links.',
	},
	'exports.getLinks': {
		riskLevel: 'destructive',
		description:
			'Get a download link for each chunk in the export. Set expiry in minutes. Corsair removes credential parameters from presigned links.',
	},
	'exports.list': {
		riskLevel: 'read',
		description: 'Fetch all available exports.',
	},
	'exports.listChunks': {
		riskLevel: 'read',
		description: 'Fetch all chunks in a given export.',
	},
	'geocoder.search': {
		riskLevel: 'read',
		description:
			'Allows you to search for a specific location, and returns a list of potential geocoded matches. If you are performing a people/company search, we highly recommend using the Geocoded ID of the location you intend to search for, and filtering by "locationIDList" contains {geocoded_id}.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			'Get enriched details on a person. Aviato charges for full lookups that return data and does not publish a unit rate. Preview is free. A lookup that fails the require test returns 404 without charging a credit.',
	},
	'people.enrichBulk': {
		riskLevel: 'read',
		description:
			'Get enriched details on multiple people at once. Max 20 at a time. At most 20 billable lookups in one call at the team’s rate. Lookups without a matching result are uncharged. Aviato does not publish the unit rate for this endpoint.',
	},
	'people.getAdEmailHashes': {
		riskLevel: 'read',
		description:
			"Get a person's personal email addresses hashed for ad-platform audience matching (customer lists, matched audiences, conversion APIs). Returns the same emails as `/person/email-hash`. Each platform expects emails normalized in its own way before hashing, and a hash of a differently normalized address can never match, so this endpoint normalizes each email the way each requested platform specifies and returns the hashes in the encoding that platform expects, ready to upload as-is. Hashes that come out identical after normalization are returned once. One charge per lookup that returns at least one hash, however many platforms are requested.",
	},
	'people.getContactInfo': {
		riskLevel: 'read',
		description:
			"Pull a person's contact info. Aviato charges only for lookups that return data. The unit rate is unpublished.",
	},
	'people.getContactInfoBulk': {
		riskLevel: 'read',
		description:
			'Get email contact information for multiple people at once. Max 100 at a time. Only charges credits for people with contact data found. At most 100 billable lookups in one call at the team’s rate. Lookups without a matching result are uncharged. Aviato does not publish the unit rate for this endpoint.',
	},
	'people.getEmail': {
		riskLevel: 'read',
		description:
			"Get a person's email addresses. Aviato charges only for lookups that return data. The unit rate is unpublished.",
	},
	'people.getEmailHash': {
		riskLevel: 'read',
		description:
			'Get SHA-256 hashed personal email addresses for a person. Returns only personal emails, hashed for privacy-safe matching.',
	},
	'people.getPhone': {
		riskLevel: 'read',
		description:
			"Get a person's phone numbers. Aviato charges only for lookups that return data. The unit rate is unpublished.",
	},
	'people.listCompanyInvestments': {
		riskLevel: 'read',
		description:
			'Get the companies that a person has invested in, along with investment info.',
	},
	'people.listFoundedCompanies': {
		riskLevel: 'read',
		description: 'Get the companies that a person has founded.',
	},
	'people.listFundInvestments': {
		riskLevel: 'read',
		description: 'Get the funds that a person has invested in.',
	},
	'people.listVestings': {
		riskLevel: 'read',
		description: 'Get the vestings of a person.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Search for people using the Aviato DSL. See the [DSL documentation](https://docs.data.aviato.co/aviato-dsl/aviato-dsl-v-1). There is no application clause-count cap. Filter nesting is capped at 100 groups; excessive nesting returns 400. Backend query limits, request-size limits, and runtime/resource limits can still constrain searches. A customer may run at most 15 searches concurrently, shared across all API keys, person GET/POST search and company search. Excess concurrency returns 429 with Retry-After. Admission failures return 503 rather than bypassing the limit. Enrichment rate limits are unchanged. Request up to 250 matches at a time. Offset plus limit must be at most 10,000. Searches can consume credits. Aviato does not publish a unit rate.',
	},
	'people.searchSimple': {
		riskLevel: 'read',
		description:
			"Search for people using simple query parameters. The resulting DSL has no application clause-count cap. Filter nesting is capped at 100 groups; excessive nesting returns 400. Backend query limits, request-size limits, and runtime/resource limits can still constrain searches. Shares the customer's 15 concurrent-search budget with person POST search and company search across all API keys. Excess concurrency returns 429 with Retry-After; admission failures return 503. At most 100 results per call. With enrich enabled, the maximum is 100 person credits.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof aviatoEndpointsNested>;
