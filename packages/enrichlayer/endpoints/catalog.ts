// Generated with endpoints/operation-types.ts from EnrichLayer's OpenAPI spec:
// one entry per operation in enrichlayer-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { enrichlayerSchemaEntry } from './openapi-schema';
import { createEnrichLayerOperation as op } from './operations';

export const enrichlayerEndpointsNested = {
	companies: {
		findByName: op('companies.findByName'),
		findLogos: op('companies.findLogos'),
		get: op('companies.get'),
		getPicture: op('companies.getPicture'),
		resolve: op('companies.resolve'),
		resolveId: op('companies.resolveId'),
		search: op('companies.search'),
	},
	credits: {
		get: op('credits.get'),
	},
	emails: {
		checkDisposable: op('emails.checkDisposable'),
		findCandidates: op('emails.findCandidates'),
		findPersonal: op('emails.findPersonal'),
		validate: op('emails.validate'),
	},
	employees: {
		count: op('employees.count'),
		findByRole: op('employees.findByRole'),
		list: op('employees.list'),
		search: op('employees.search'),
	},
	jobs: {
		count: op('jobs.count'),
		get: op('jobs.get'),
		list: op('jobs.list'),
	},
	people: {
		get: op('people.get'),
		getPicture: op('people.getPicture'),
		identify: op('people.identify'),
		resolve: op('people.resolve'),
		resolveByEmail: op('people.resolveByEmail'),
		resolveByPhone: op('people.resolveByPhone'),
		search: op('people.search'),
	},
	phones: {
		findPersonal: op('phones.findPersonal'),
	},
	schools: {
		get: op('schools.get'),
	},
} as const;

export const enrichlayerEndpointSchemas = {
	'companies.findByName': enrichlayerSchemaEntry('companies.findByName'),
	'companies.findLogos': enrichlayerSchemaEntry('companies.findLogos'),
	'companies.get': enrichlayerSchemaEntry('companies.get'),
	'companies.getPicture': enrichlayerSchemaEntry('companies.getPicture'),
	'companies.resolve': enrichlayerSchemaEntry('companies.resolve'),
	'companies.resolveId': enrichlayerSchemaEntry('companies.resolveId'),
	'companies.search': enrichlayerSchemaEntry('companies.search'),
	'credits.get': enrichlayerSchemaEntry('credits.get'),
	'emails.checkDisposable': enrichlayerSchemaEntry('emails.checkDisposable'),
	'emails.findCandidates': enrichlayerSchemaEntry('emails.findCandidates'),
	'emails.findPersonal': enrichlayerSchemaEntry('emails.findPersonal'),
	'emails.validate': enrichlayerSchemaEntry('emails.validate'),
	'employees.count': enrichlayerSchemaEntry('employees.count'),
	'employees.findByRole': enrichlayerSchemaEntry('employees.findByRole'),
	'employees.list': enrichlayerSchemaEntry('employees.list'),
	'employees.search': enrichlayerSchemaEntry('employees.search'),
	'jobs.count': enrichlayerSchemaEntry('jobs.count'),
	'jobs.get': enrichlayerSchemaEntry('jobs.get'),
	'jobs.list': enrichlayerSchemaEntry('jobs.list'),
	'people.get': enrichlayerSchemaEntry('people.get'),
	'people.getPicture': enrichlayerSchemaEntry('people.getPicture'),
	'people.identify': enrichlayerSchemaEntry('people.identify'),
	'people.resolve': enrichlayerSchemaEntry('people.resolve'),
	'people.resolveByEmail': enrichlayerSchemaEntry('people.resolveByEmail'),
	'people.resolveByPhone': enrichlayerSchemaEntry('people.resolveByPhone'),
	'people.search': enrichlayerSchemaEntry('people.search'),
	'phones.findPersonal': enrichlayerSchemaEntry('phones.findPersonal'),
	'schools.get': enrichlayerSchemaEntry('schools.get'),
} satisfies RequiredPluginEndpointSchemas<typeof enrichlayerEndpointsNested>;

export const enrichlayerEndpointMeta = {
	'companies.findByName': {
		riskLevel: 'read',
		description:
			'Search companies by name and get their domain, industry, size, and location. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route.',
	},
	'companies.findLogos': {
		riskLevel: 'read',
		description:
			'Search companies by name or domain and get matches with logo URLs. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Cost: 1 credit / successful request, plus 1 credit with `use_cache=if-recent`, the default for new accounts. Get structured data of a Company Profile. Up to 15 credits with live_fetch=force and all five paid add-ons, plus 1 credit when the recent-cache charge applies.',
	},
	'companies.getPicture': {
		riskLevel: 'read',
		description:
			'Cost: 0 credit / successful request. Get the profile picture of a company. Returns profile pictures from cached company profiles.',
	},
	'companies.resolve': {
		riskLevel: 'read',
		description:
			'Cost: 2 credits / successful request. Resolve a Company Profile from company name, domain name, and location. Credits are charged on any 200 response, including when no matching company is found and the result contains a null value. Enriching the matched profile adds 1 credit.',
	},
	'companies.resolveId': {
		riskLevel: 'read',
		description:
			'Cost: 0 credit / successful request. Look up the vanity ID of a company by its numeric ID.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Cost: 3 credits / Company URL. Search for companies that meet a set of criteria within Enrich Layer’s dataset of company profiles. This API endpoint can return at most 10,000,000 results per search. Each search expression for a parameter is limited to a maximum of 255 characters. Search expressions follow the Boolean Search Syntax. A standard page costs up to 300 credits at 100 results. A fresh or enriched page is limited to 10 results and costs up to 60 credits.',
	},
	'credits.get': {
		riskLevel: 'read',
		description:
			'Cost: 0 credit / successful request. Get your current credit balance.',
	},
	'emails.checkDisposable': {
		riskLevel: 'read',
		description:
			'Cost: 0 credit / successful request. Check whether an email address belongs to a disposable email service.',
	},
	'emails.findCandidates': {
		riskLevel: 'read',
		description:
			'Find work email candidates for a person. Provide `full_name`, `first_name` or `last_name` together with `domain`. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route.',
	},
	'emails.findPersonal': {
		riskLevel: 'read',
		description:
			'Cost: 1 credit / email returned. Find personal email addresses associated with a given social media profile. At most 10 results per call. Precise validation adds 1 credit per email, bringing the per-call maximum to 20 credits.',
	},
	'emails.validate': {
		riskLevel: 'read',
		description:
			'Validate deliverability of an email address; when the domain resolves to a known company, a company enrichment summary is attached. Consumer mailboxes (isConsumer: true) get company: null. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route.',
	},
	'employees.count': {
		riskLevel: 'read',
		description:
			'Cost: 1 credit / successful request. Get the total number of employees of a company. Returns employee counts from various sources. Up to 8 credits with a historical at_date, an estimated count, and use_cache=if-recent.',
	},
	'employees.findByRole': {
		riskLevel: 'read',
		description:
			'Cost: 3 credits / successful request. Returns the profile of a person who most closely matches a specified role in a company. For instance, it can identify the "CTO" of "Apple". The endpoint returns a single result that represents the closest match. Credits are charged on any 200 response, including when no matching profile is found. For a detailed comparison, see the Employee Search Endpoint or the Person Search Endpoint. Enriching the matched profile adds 1 credit.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Cost: 3 credits / employee returned. Get a list of employees of a Company. At most 100 results or 1,962 credits with title filtering, locality, sorting, and numeric ID resolution. Fresh or enriched pages are capped at 10 results.',
	},
	'employees.search': {
		riskLevel: 'read',
		description:
			'Find employees at a company using a Boolean keyword expression. The vendor response may include next_page, but this search does not document a continuation parameter. Use employees.list for paginated employee lists. At most 100 results or 312 credits with locality and numeric ID resolution. Enriched pages are capped at 10 results.',
	},
	'jobs.count': {
		riskLevel: 'read',
		description:
			'Cost: 2 credits / successful request. Count the number of jobs posted by a company.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Cost: 2 credits / successful request. Get structured data of a Job Profile.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Cost: 2 credits / successful request. List jobs posted by a company.',
	},
	'people.get': {
		riskLevel: 'read',
		description:
			'Cost: 1 credit / successful request, plus 1 credit with `use_cache=if-recent`, the default for new accounts. Get structured data of a Person Profile. Up to 14 fixed credits with live_fetch=force and four fixed add-ons, plus 1 credit when the recent-cache charge applies and 1 per personal email or phone number returned. The vendor gives no cap on those results.',
	},
	'people.getPicture': {
		riskLevel: 'read',
		description:
			'Cost: 0 credit / successful request. Get the profile picture of a person. Returns profile pictures from cached people profiles.',
	},
	'people.identify': {
		riskLevel: 'read',
		description:
			'Look up a person by any identifier: an email address, a profile username or URL, or a Facebook, Twitter/X, or GitHub username or profile URL. One of them is required; if several are given, only the first in this order is used: github, email, profile, facebook, twitter. The response includes creditCost from X-EnrichLayer-Credit-Cost when supplied. The public reference does not publish a fixed price for this route.',
	},
	'people.resolve': {
		riskLevel: 'read',
		description:
			'Cost: 2 credits / successful request. Look up a person with a name and company information. Credits are charged by default even when no match is found; use `similarity_checks=skip` to avoid charges on null results. Enriching the matched profile adds 1 credit.',
	},
	'people.resolveByEmail': {
		riskLevel: 'read',
		description:
			'Cost: 3 credits / successful request. Resolve a person profile from an email address. Works with both personal and work email addresses. Credits are charged by default (`lookup_depth=deep`) even when no match is found; use `lookup_depth=superficial` to avoid charges on null results. Enriching the matched profile adds 1 credit.',
	},
	'people.resolveByPhone': {
		riskLevel: 'read',
		description:
			'Cost: 3 credits / successful request. No credits are charged when no social media profiles are found. Find social media profiles from a contact phone number.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Cost: 3 credits / Profile URL. Search for people who meet a set of criteria within Enrich Layer’s dataset of people profiles. This API endpoint can return at most 10,000,000 results per search. Each search expression for a parameter is limited to a maximum of 255 characters. Search expressions follow the Boolean Search Syntax. A standard page costs up to 300 credits at 100 results. A fresh or enriched page is limited to 10 results and costs up to 60 credits.',
	},
	'phones.findPersonal': {
		riskLevel: 'read',
		description:
			'Cost: 1 credit / contact number returned. Find personal phone numbers associated with a given social media profile. At most 10 results and 10 credits per call.',
	},
	'schools.get': {
		riskLevel: 'read',
		description:
			'Cost: 1 credit / successful request. Get structured data of a School Profile. The 1-credit profile costs 2 credits with use_cache=if-recent or 10 with live_fetch=force. The conservative maximum with both charges is 11 credits.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof enrichlayerEndpointsNested
>;
