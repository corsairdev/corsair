// Generated with endpoints/operation-types.ts from Anymail Finder's API reference:
// one entry per operation in anymailfinder-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { anymailfinderSchemaEntry } from './openapi-schema';
import { createAnymailFinderOperation as op } from './operations';

export const anymailfinderEndpointsNested = {
	account: {
		getCredits: op('account.getCredits'),
	},
	bulkSearches: {
		create: op('bulkSearches.create'),
		download: op('bulkSearches.download'),
		get: op('bulkSearches.get'),
	},
	emails: {
		findCompany: op('emails.findCompany'),
		findDecisionMaker: op('emails.findDecisionMaker'),
		findPerson: op('emails.findPerson'),
		reportBad: op('emails.reportBad'),
		reverseLookup: op('emails.reverseLookup'),
		verify: op('emails.verify'),
	},
	geoLeads: {
		create: op('geoLeads.create'),
		download: op('geoLeads.download'),
		get: op('geoLeads.get'),
	},
} as const;

export const anymailfinderEndpointSchemas = {
	'account.getCredits': anymailfinderSchemaEntry('account.getCredits'),
	'bulkSearches.create': anymailfinderSchemaEntry('bulkSearches.create'),
	'bulkSearches.download': anymailfinderSchemaEntry('bulkSearches.download'),
	'bulkSearches.get': anymailfinderSchemaEntry('bulkSearches.get'),
	'emails.findCompany': anymailfinderSchemaEntry('emails.findCompany'),
	'emails.findDecisionMaker': anymailfinderSchemaEntry(
		'emails.findDecisionMaker',
	),
	'emails.findPerson': anymailfinderSchemaEntry('emails.findPerson'),
	'emails.reportBad': anymailfinderSchemaEntry('emails.reportBad'),
	'emails.reverseLookup': anymailfinderSchemaEntry('emails.reverseLookup'),
	'emails.verify': anymailfinderSchemaEntry('emails.verify'),
	'geoLeads.create': anymailfinderSchemaEntry('geoLeads.create'),
	'geoLeads.download': anymailfinderSchemaEntry('geoLeads.download'),
	'geoLeads.get': anymailfinderSchemaEntry('geoLeads.get'),
} satisfies RequiredPluginEndpointSchemas<typeof anymailfinderEndpointsNested>;

export const anymailfinderEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'Read the credits left on the account and the email of the account that owns the key. Free.',
	},
	'bulkSearches.create': {
		riskLevel: 'read',
		description:
			'Start a bulk search over a table of up to 100,000 rows. The columns mapped decide the search: names with a company (or a LinkedIn URL) find people, a domain or company with decision_maker_category finds decision makers, a domain or company alone finds company emails, and an email column alone verifies emails. Free to start; credits are charged when the results are first downloaded, up to 2 a row: at worst 200,000 credits for 100,000 decision-maker rows. bulkSearches.get shows the amount first. Follow it with bulkSearches.get. Anymail Finder keeps the search and its results in the account for good.',
	},
	'bulkSearches.download': {
		riskLevel: 'read',
		description:
			'Download the results of a completed bulk search as JSON rows. The first full download charges per row with a valid email (1 credit for person, company and LinkedIn searches, 2 for decision makers); later downloads are free, and preview_only "true" is a free preview without the paid data.',
	},
	'bulkSearches.get': {
		riskLevel: 'read',
		description:
			"Read a bulk search's status (queued, running, paused, completed, failed), row counts (valid, not found, failed) and the credits its download will need. Free.",
	},
	'emails.findCompany': {
		riskLevel: 'read',
		description:
			'Find up to 20 verified emails at a company from its domain or name, all emails or only generic or personal ones. Costs 1 credit for the whole search only when a verified email is returned; a repeat within 30 days is free.',
	},
	'emails.findDecisionMaker': {
		riskLevel: 'read',
		description:
			'Find the decision maker in a role (ceo, sales, marketing, hr and more) at a company and their verified email, name, job title and LinkedIn URL. Costs 2 credits only when a verified email is returned; a repeat finding the same person within 30 days is free.',
	},
	'emails.findPerson': {
		riskLevel: 'read',
		description:
			"Find one person's verified work email from their name and company (domain or company name), or from their LinkedIn profile URL. Costs 1 credit only when a verified email is returned; a miss, a blacklisted result and a repeat within 30 days are free. Answers in 5-15 seconds, longer when the company's mail server is slow.",
	},
	'emails.reportBad': {
		riskLevel: 'write',
		description:
			'Report an email Anymail Finder returned as valid that bounced, with the reason and the bounce message. Anymail Finder reviews it and may refund the credit. Free.',
	},
	'emails.reverseLookup': {
		riskLevel: 'read',
		description:
			'Find the person behind an email: LinkedIn profile URL, name, job title and company. Costs 2 credits when the person is found; a repeat within 30 days is free.',
	},
	'emails.verify': {
		riskLevel: 'read',
		description:
			'Verify one email address: valid (deliverable), risky (inconclusive, may bounce) or invalid, catch-all domains included. Costs 0.2 credits whatever the result; a repeat within 30 days is free.',
	},
	'geoLeads.create': {
		riskLevel: 'read',
		description:
			'Start a GeoLead search: find businesses matching a query (e.g. "restaurants") within 1-25 km of a point, then their company and decision-maker emails. Free to start; credits are charged when the results are first downloaded. Follow it with geoLeads.get. Anymail Finder keeps the search and its results in the account for good.',
	},
	'geoLeads.download': {
		riskLevel: 'read',
		description:
			'Download the results of a completed GeoLead search as JSON rows. The first full download charges per row: 1 credit with only company emails, 2 with decision-maker emails; rows without an email are free, and preview_only "true" is a free preview.',
	},
	'geoLeads.get': {
		riskLevel: 'read',
		description:
			"Read a GeoLead search's status (extraction_queued, extraction_running, queued, running, paused, completed, failed), row counts and the credits its download will need. Free.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof anymailfinderEndpointsNested
>;
