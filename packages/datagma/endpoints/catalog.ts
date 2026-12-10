// Datagma's OpenAPI, Postman collection, and Phone Finder documentation:
// one entry per operation in datagma-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { datagmaSchemaEntry } from './openapi-schema';
import { createDatagmaOperation as op } from './operations';

export const datagmaEndpointsNested = {
	companies: {
		findSiren: op('companies.findSiren'),
		getFunding: op('companies.getFunding'),
		getTechStack: op('companies.getTechStack'),
		getTraffic: op('companies.getTraffic'),
	},
	credits: {
		get: op('credits.get'),
	},
	emails: {
		findWork: op('emails.findWork'),
		resolve: op('emails.resolve'),
	},
	people: {
		checkJobChange: op('people.checkJobChange'),
		search: op('people.search'),
	},
	phones: {
		findByName: op('phones.findByName'),
		find: op('phones.find'),
		resolve: op('phones.resolve'),
	},
	profiles: {
		enrich: op('profiles.enrich'),
	},
	social: {
		resolveByUsername: op('social.resolveByUsername'),
		resolveByEmail: op('social.resolveByEmail'),
	},
} as const;

export const datagmaEndpointSchemas = {
	'companies.findSiren': datagmaSchemaEntry('companies.findSiren'),
	'companies.getFunding': datagmaSchemaEntry('companies.getFunding'),
	'companies.getTechStack': datagmaSchemaEntry('companies.getTechStack'),
	'companies.getTraffic': datagmaSchemaEntry('companies.getTraffic'),
	'credits.get': datagmaSchemaEntry('credits.get'),
	'emails.findWork': datagmaSchemaEntry('emails.findWork'),
	'emails.resolve': datagmaSchemaEntry('emails.resolve'),
	'people.checkJobChange': datagmaSchemaEntry('people.checkJobChange'),
	'people.search': datagmaSchemaEntry('people.search'),
	'phones.find': datagmaSchemaEntry('phones.find'),
	'phones.resolve': datagmaSchemaEntry('phones.resolve'),
	'profiles.enrich': datagmaSchemaEntry('profiles.enrich'),
	'social.resolveByEmail': datagmaSchemaEntry('social.resolveByEmail'),
	'social.resolveByUsername': datagmaSchemaEntry('social.resolveByUsername'),
	'phones.findByName': datagmaSchemaEntry('phones.findByName'),
} satisfies RequiredPluginEndpointSchemas<typeof datagmaEndpointsNested>;

export const datagmaEndpointMeta = {
	'companies.findSiren': {
		riskLevel: 'read',
		description:
			'Find the French SIREN company identifier using its domain, name or LinkedIn identifier. Datagma does not document a fixed price for this lookup.',
	},
	'companies.getFunding': {
		riskLevel: 'read',
		description:
			'Look up funding data for one company domain. Datagma does not document a fixed price for this lookup.',
	},
	'companies.getTechStack': {
		riskLevel: 'read',
		description:
			'Look up the technologies used by one domain. Datagma does not document a fixed price for this lookup.',
	},
	'companies.getTraffic': {
		riskLevel: 'read',
		description:
			'Look up website traffic data for one domain. Datagma does not document a fixed price for this lookup.',
	},
	'credits.get': {
		riskLevel: 'read',
		description:
			'Read the account’s credit balance and plan. This lookup is free. The API credential returned by the provider is removed.',
	},
	'emails.findWork': {
		riskLevel: 'read',
		description:
			'Find a professional email from the person’s name and company name, domain, or LinkedIn company URL. A verified email costs 1 credit. Unverified catch-all addresses are free.',
	},
	'emails.resolve': {
		riskLevel: 'read',
		description:
			'Resolve a personal email address outside the EU. For a work email, use profiles.enrich. The price of this reverse lookup is not documented.',
	},
	'people.checkJobChange': {
		riskLevel: 'read',
		description:
			'Check whether one person still works at the last known company. This beta works mainly in France, Spain, Italy, and Germany. Job title can disambiguate people with the same name. Datagma returns the credits charged in creditBurn.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Find up to 10 people at one company and filter by role. A matching page costs 10 credits. A page without matches costs 1 credit.',
	},
	'phones.find': {
		riskLevel: 'read',
		description:
			'Find a verified mobile phone by profile URL or email. Each verified phone found costs 30 credits. No match is free. Datagma can also check whether the number is on WhatsApp.',
	},
	'phones.resolve': {
		riskLevel: 'read',
		description:
			'Look up one phone number using its country calling code and national number. The price of this reverse lookup is not documented.',
	},
	'profiles.enrich': {
		riskLevel: 'read',
		description:
			'Enrich one person or company from a profile URL, work email, company website, company name, or SIREN. For a name-based person lookup, put the company name or domain in data and send fullName or both firstName and lastName. A successful person match costs 2 credits, or 32 with one verified phone via phoneFull. Datagma does not publish charges for personFull, companyFull, companyPremium, or deepTraffic.',
	},
	'social.resolveByEmail': {
		riskLevel: 'read',
		description:
			'Find a social profile on X or Twitter from an email address. Datagma does not document a fixed price for this lookup.',
	},
	'social.resolveByUsername': {
		riskLevel: 'read',
		description:
			'Look up one X or Twitter profile by its case-sensitive user name. Datagma does not publish a fixed price for this lookup.',
	},
	'phones.findByName': {
		riskLevel: 'read',
		description:
			'Find a verified mobile by full name and company name. A verified match costs 30 credits at the advertised rate. No match is free. The vendor does not provide mobile numbers for people based in France. The public guide does not specify the response fields.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof datagmaEndpointsNested>;
