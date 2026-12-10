// Generated with endpoints/operation-types.ts from Clearout's OpenAPI spec:
// one entry per operation in clearout-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { clearoutSchemaEntry } from './openapi-schema';
import { createClearoutOperation as op } from './operations';

export const clearoutEndpointsNested = {
	account: {
		getCredits: op('account.getCredits'),
		getLimits: op('account.getLimits'),
		getPlans: op('account.getPlans'),
	},
	companies: {
		lookupByDomain: op('companies.lookupByDomain'),
		suggestDomains: op('companies.suggestDomains'),
	},
	domains: {
		lookupMx: op('domains.lookupMx'),
		lookupWhois: op('domains.lookupWhois'),
	},
	emailFinder: {
		find: op('emailFinder.find'),
		getQueuedResult: op('emailFinder.getQueuedResult'),
	},
	emailVerifier: {
		checkBusiness: op('emailVerifier.checkBusiness'),
		checkCatchAll: op('emailVerifier.checkCatchAll'),
		checkDisposable: op('emailVerifier.checkDisposable'),
		checkFree: op('emailVerifier.checkFree'),
		checkGibberish: op('emailVerifier.checkGibberish'),
		checkRole: op('emailVerifier.checkRole'),
		verify: op('emailVerifier.verify'),
	},
	finderLists: {
		cancel: op('finderLists.cancel'),
		delete: op('finderLists.delete'),
		download: op('finderLists.download'),
		getStatus: op('finderLists.getStatus'),
		list: op('finderLists.list'),
		start: op('finderLists.start'),
	},
	leads: {
		lookupByEmail: op('leads.lookupByEmail'),
		lookupByProfile: op('leads.lookupByProfile'),
	},
	names: {
		validate: op('names.validate'),
	},
	verificationLists: {
		cancel: op('verificationLists.cancel'),
		delete: op('verificationLists.delete'),
		download: op('verificationLists.download'),
		getStatus: op('verificationLists.getStatus'),
		list: op('verificationLists.list'),
		start: op('verificationLists.start'),
	},
} as const;

export const clearoutEndpointSchemas = {
	'account.getCredits': clearoutSchemaEntry('account.getCredits'),
	'account.getLimits': clearoutSchemaEntry('account.getLimits'),
	'account.getPlans': clearoutSchemaEntry('account.getPlans'),
	'companies.lookupByDomain': clearoutSchemaEntry('companies.lookupByDomain'),
	'companies.suggestDomains': clearoutSchemaEntry('companies.suggestDomains'),
	'domains.lookupMx': clearoutSchemaEntry('domains.lookupMx'),
	'domains.lookupWhois': clearoutSchemaEntry('domains.lookupWhois'),
	'emailFinder.find': clearoutSchemaEntry('emailFinder.find'),
	'emailFinder.getQueuedResult': clearoutSchemaEntry(
		'emailFinder.getQueuedResult',
	),
	'emailVerifier.checkBusiness': clearoutSchemaEntry(
		'emailVerifier.checkBusiness',
	),
	'emailVerifier.checkCatchAll': clearoutSchemaEntry(
		'emailVerifier.checkCatchAll',
	),
	'emailVerifier.checkDisposable': clearoutSchemaEntry(
		'emailVerifier.checkDisposable',
	),
	'emailVerifier.checkFree': clearoutSchemaEntry('emailVerifier.checkFree'),
	'emailVerifier.checkGibberish': clearoutSchemaEntry(
		'emailVerifier.checkGibberish',
	),
	'emailVerifier.checkRole': clearoutSchemaEntry('emailVerifier.checkRole'),
	'emailVerifier.verify': clearoutSchemaEntry('emailVerifier.verify'),
	'finderLists.cancel': clearoutSchemaEntry('finderLists.cancel'),
	'finderLists.delete': clearoutSchemaEntry('finderLists.delete'),
	'finderLists.download': clearoutSchemaEntry('finderLists.download'),
	'finderLists.getStatus': clearoutSchemaEntry('finderLists.getStatus'),
	'finderLists.list': clearoutSchemaEntry('finderLists.list'),
	'finderLists.start': clearoutSchemaEntry('finderLists.start'),
	'leads.lookupByEmail': clearoutSchemaEntry('leads.lookupByEmail'),
	'leads.lookupByProfile': clearoutSchemaEntry('leads.lookupByProfile'),
	'names.validate': clearoutSchemaEntry('names.validate'),
	'verificationLists.cancel': clearoutSchemaEntry('verificationLists.cancel'),
	'verificationLists.delete': clearoutSchemaEntry('verificationLists.delete'),
	'verificationLists.download': clearoutSchemaEntry(
		'verificationLists.download',
	),
	'verificationLists.getStatus': clearoutSchemaEntry(
		'verificationLists.getStatus',
	),
	'verificationLists.list': clearoutSchemaEntry('verificationLists.list'),
	'verificationLists.start': clearoutSchemaEntry('verificationLists.start'),
} satisfies RequiredPluginEndpointSchemas<typeof clearoutEndpointsNested>;

export const clearoutEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'Retrieve the total remaining credit balance along with a categorized breakdown (subscription, pay-as-you-go, and bonus credits) for both individual and organization accounts.',
	},
	'account.getLimits': {
		riskLevel: 'read',
		description:
			"Retrieve the account's active rate limits (Requests Per Minute) and parallel processing constraints for both real-time and bulk verification services.",
	},
	'account.getPlans': {
		riskLevel: 'read',
		description:
			"Retrieve details about the account's active subscription plan and any associated add-ons, including pricing and upcoming billing renewal cycles",
	},
	'companies.lookupByDomain': {
		riskLevel: 'read',
		description:
			'Look up company leads by domain. Clearout does not publish a fixed price for this operation.',
	},
	'companies.suggestDomains': {
		riskLevel: 'read',
		description:
			'Find company domains, logos and confidence scores by name. This lookup is free.',
	},
	'domains.lookupMx': {
		riskLevel: 'read',
		description:
			'Convenience API to find and return the MX records for domain in higher priority order',
	},
	'domains.lookupWhois': {
		riskLevel: 'read',
		description:
			'Convenience API to find and return the Whois record for domain in JSON format',
	},
	'emailFinder.find': {
		riskLevel: 'read',
		description:
			'Instantly discover email address of any person giving their name and domain or company name. A non-role match costs up to 4 credits. A role-based match costs 2 credits. With queue enabled, a 524 error may include body.additional_info.queue_id. Pass that ID as qid to emailFinder.getQueuedResult.',
	},
	'emailFinder.getQueuedResult': {
		riskLevel: 'read',
		description: 'To know the email finder request status in queue',
	},
	'emailVerifier.checkBusiness': {
		riskLevel: 'read',
		description:
			'Check whether the address belongs to a business account. Clearout does not publish a fixed price for this check.',
	},
	'emailVerifier.checkCatchAll': {
		riskLevel: 'read',
		description:
			'Check whether the domain accepts mail for any local address. Clearout does not publish a fixed price for this check.',
	},
	'emailVerifier.checkDisposable': {
		riskLevel: 'read',
		description:
			'Check whether the address uses a temporary email service. Clearout does not publish a fixed price for this check.',
	},
	'emailVerifier.checkFree': {
		riskLevel: 'read',
		description:
			'Check whether the address uses a free email provider. Clearout does not publish a fixed price for this check.',
	},
	'emailVerifier.checkGibberish': {
		riskLevel: 'read',
		description:
			'Check whether the address appears to contain gibberish. Clearout does not publish a fixed price for this check.',
	},
	'emailVerifier.checkRole': {
		riskLevel: 'read',
		description:
			'Check whether the address belongs to a role or group. Clearout does not publish a fixed price for this check.',
	},
	'emailVerifier.verify': {
		riskLevel: 'read',
		description:
			'Verify one email. A definitive Highest Accuracy result costs 1 credit. When the account defaults to Deep Verify and has an email_verifier.instant.completed webhook, Clearout can charge its Deep Verify rate. Deep Verify can return 524 while the check continues and deliver its result to the webhook.',
	},
	'finderLists.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel running bulk finder list',
	},
	'finderLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove your bulk finder contact list',
	},
	'finderLists.download': {
		riskLevel: 'destructive',
		description:
			'Download a completed contact export as a file up to 16 MiB. Corsair uses the private URL without exposing it.',
	},
	'finderLists.getStatus': {
		riskLevel: 'read',
		description:
			'To know the overall progress status of the bulk finder request',
	},
	'finderLists.list': {
		riskLevel: 'read',
		description:
			'The Get Email Finder List endpoint allows you to retrieve your email finder bulk lists. It supports filtering results and utilizes cursor-based pagination for navigating through large sets of data',
	},
	'finderLists.start': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV queue of up to 100 contacts for email discovery. Up to 4 credits per match and 400 credits total. Clearout sends its bulk completion email.',
	},
	'leads.lookupByEmail': {
		riskLevel: 'read',
		description:
			'Retrieve lead information from an email address. Up to 4 credits per email and 2 credits per phone result.',
	},
	'leads.lookupByProfile': {
		riskLevel: 'read',
		description:
			'Retrieve lead information from a LinkedIn profile URL. Up to 4 credits per email and 2 credits per phone result.',
	},
	'names.validate': {
		riskLevel: 'read',
		description:
			"Instantly verify the legitimacy of a person's name to ensure clean data at the point of capture. A definitive name result costs 2 credits.",
	},
	'verificationLists.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel running bulk verify contact list. Results of the emails verified up to the point of cancellation are saved, the remaining emails are marked as unknown.',
	},
	'verificationLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Bulk verify result removal',
	},
	'verificationLists.download': {
		riskLevel: 'destructive',
		description:
			'Download the completed verification export as a file up to 16 MiB. Corsair uses the private URL without exposing it. For a Deep Verify list the result is available once its `progress_status` is `completed`. The Billable Mode column shows `deep_verify` for emails charged at the Deep Verify rate.',
	},
	'verificationLists.getStatus': {
		riskLevel: 'read',
		description:
			'To know the overall progress status of bulk verify request. For a Deep Verify list, `progress_status` changes to `deep_verify_in_progress` once the standard verification pass is done, while the risky emails are being deep verified. `percentile` stays at or near 100 during this phase, so wait for `progress_status` to be `completed` before downloading the result. A Deep Verify list rejected after upload is reported here with error code 3025 or 3024.',
	},
	'verificationLists.list': {
		riskLevel: 'read',
		description:
			'The Get Email Verifier List endpoint allows you to retrieve your Email Verifier bulk lists. It supports filtering results and utilizes cursor-based pagination for navigating through large sets of data',
	},
	'verificationLists.start': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV queue of up to 100 addresses for standard verification. Up to 1 credit per definitive result and 100 credits total.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof clearoutEndpointsNested>;
