// Generated with endpoints/operation-types.ts from FullEnrich's API reference:
// one entry per operation in fullenrich-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fullenrichSchemaEntry } from './openapi-schema';
import { createFullEnrichOperation as op } from './operations';

export const fullenrichEndpointsNested = {
	account: {
		getCredits: op('account.getCredits'),
		verifyKey: op('account.verifyKey'),
	},
	companies: {
		lookup: op('companies.lookup'),
		search: op('companies.search'),
	},
	contacts: {
		cancelEnrichment: op('contacts.cancelEnrichment'),
		enrich: op('contacts.enrich'),
		getEnrichment: op('contacts.getEnrichment'),
		getReverseLookup: op('contacts.getReverseLookup'),
		reverseLookup: op('contacts.reverseLookup'),
	},
	people: {
		lookup: op('people.lookup'),
		search: op('people.search'),
	},
	subAccounts: {
		create: op('subAccounts.create'),
		get: op('subAccounts.get'),
		list: op('subAccounts.list'),
		update: op('subAccounts.update'),
	},
} as const;

export const fullenrichEndpointSchemas = {
	'account.getCredits': fullenrichSchemaEntry('account.getCredits'),
	'account.verifyKey': fullenrichSchemaEntry('account.verifyKey'),
	'companies.lookup': fullenrichSchemaEntry('companies.lookup'),
	'companies.search': fullenrichSchemaEntry('companies.search'),
	'contacts.cancelEnrichment': fullenrichSchemaEntry(
		'contacts.cancelEnrichment',
	),
	'contacts.enrich': fullenrichSchemaEntry('contacts.enrich'),
	'contacts.getEnrichment': fullenrichSchemaEntry('contacts.getEnrichment'),
	'contacts.getReverseLookup': fullenrichSchemaEntry(
		'contacts.getReverseLookup',
	),
	'contacts.reverseLookup': fullenrichSchemaEntry('contacts.reverseLookup'),
	'people.lookup': fullenrichSchemaEntry('people.lookup'),
	'people.search': fullenrichSchemaEntry('people.search'),
	'subAccounts.create': fullenrichSchemaEntry('subAccounts.create'),
	'subAccounts.get': fullenrichSchemaEntry('subAccounts.get'),
	'subAccounts.list': fullenrichSchemaEntry('subAccounts.list'),
	'subAccounts.update': fullenrichSchemaEntry('subAccounts.update'),
} satisfies RequiredPluginEndpointSchemas<typeof fullenrichEndpointsNested>;

export const fullenrichEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'This endpoint returns the number of credits you can currently spend with the API key used for the request. If a consumption limit is set on that key, the balance is capped by the credits remaining under the limit.',
	},
	'account.verifyKey': {
		riskLevel: 'read',
		description: 'This endpoint checks if your API key is valid.',
	},
	'companies.lookup': {
		riskLevel: 'read',
		description:
			'Look up a single company using its identifiers (domain, or professional network URL/ID). Returns the best matching company.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Search for companies based on various filters. Values within one filter combine with OR (a result matches any of them); different filters combine with AND (a result matches every filter given).',
	},
	'contacts.cancelEnrichment': {
		riskLevel: 'destructive',
		description:
			'Stop a contact enrichment that is in progress. Contacts that are not finished are canceled. Results found before the cancel stay available with the Get Enrichment Result endpoint.',
	},
	'contacts.enrich': {
		riskLevel: 'read',
		description:
			'Start an asynchronous enrichment of 1 to 100 contacts; the answer is its enrichment_id. Each contact needs linkedin_url, or first_name and last_name with domain or company_name (silentFail skips a contact without them instead of failing the request). Credits are charged per field found: 1 for a work email, 3 for a personal email, 10 for a mobile phone. Read the result with contacts.getEnrichment, or have FullEnrich post it to the webhookUrl and contactWebhookUrl set in the plugin options.',
	},
	'contacts.getEnrichment': {
		riskLevel: 'read',
		description: 'Use this endpoint to retrieve the result from an enrich.',
	},
	'contacts.getReverseLookup': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the result from a reverse email lookup.',
	},
	'contacts.reverseLookup': {
		riskLevel: 'read',
		description:
			'Start an asynchronous reverse lookup of 1 to 100 emails; the answer is its enrichment_id. Each profile found costs 1 credit. Read the result with contacts.getReverseLookup, or have FullEnrich post it to the webhookUrl and contactWebhookUrl set in the plugin options.',
	},
	'people.lookup': {
		riskLevel: 'read',
		description:
			'Look up a single person using their identifiers (professional network URL/ID, or full name combined with a company identifier). Returns the best matching person.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Search for people based on various filters. Values within one filter combine with OR (a result matches any of them); different filters combine with AND (a result matches every filter given).',
	},
	'subAccounts.create': {
		riskLevel: 'write',
		description:
			'Create a sub-account in the workspace associated with the API key. This workspace-level management request must not include the Sub-Account-ID header.',
	},
	'subAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a sub-account by ID, including an archived sub-account. This workspace-level management request must not include the Sub-Account-ID header.',
	},
	'subAccounts.list': {
		riskLevel: 'read',
		description:
			'List sub-accounts in the workspace associated with the API key. Archived sub-accounts are excluded by default. This workspace-level management request must not include the Sub-Account-ID header.',
	},
	'subAccounts.update': {
		riskLevel: 'write',
		description:
			'Rename, archive, or restore a sub-account. Provide at least one of name or archived. This workspace-level management request must not include the Sub-Account-ID header.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof fullenrichEndpointsNested
>;
