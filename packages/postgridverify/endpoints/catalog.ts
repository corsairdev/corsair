// Generated with endpoints/operation-types.ts from PostGridVerify's OpenAPI spec:
// one entry per operation in postgridverify-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { postgridverifySchemaEntry } from './openapi-schema';
import { createPostGridVerifyOperation as op } from './operations';

export const postgridverifyEndpointsNested = {
	addresses: {
		complete: op('addresses.complete'),
		parse: op('addresses.parse'),
		preview: op('addresses.preview'),
		suggest: op('addresses.suggest'),
		verify: op('addresses.verify'),
		verifyBatch: op('addresses.verifyBatch'),
	},
	bulkLists: {
		get: op('bulkLists.get'),
		list: op('bulkLists.list'),
		upload: op('bulkLists.upload'),
	},
	international: {
		complete: op('international.complete'),
		preview: op('international.preview'),
		verify: op('international.verify'),
		verifyBatch: op('international.verifyBatch'),
	},
	postalCodes: {
		listCities: op('postalCodes.listCities'),
		listZipCodes: op('postalCodes.listZipCodes'),
	},
	usage: {
		get: op('usage.get'),
	},
} as const;

export const postgridverifyEndpointSchemas = {
	'addresses.complete': postgridverifySchemaEntry('addresses.complete'),
	'addresses.parse': postgridverifySchemaEntry('addresses.parse'),
	'addresses.preview': postgridverifySchemaEntry('addresses.preview'),
	'addresses.suggest': postgridverifySchemaEntry('addresses.suggest'),
	'addresses.verify': postgridverifySchemaEntry('addresses.verify'),
	'addresses.verifyBatch': postgridverifySchemaEntry('addresses.verifyBatch'),
	'bulkLists.get': postgridverifySchemaEntry('bulkLists.get'),
	'bulkLists.list': postgridverifySchemaEntry('bulkLists.list'),
	'bulkLists.upload': postgridverifySchemaEntry('bulkLists.upload'),
	'international.complete': postgridverifySchemaEntry('international.complete'),
	'international.preview': postgridverifySchemaEntry('international.preview'),
	'international.verify': postgridverifySchemaEntry('international.verify'),
	'international.verifyBatch': postgridverifySchemaEntry(
		'international.verifyBatch',
	),
	'postalCodes.listCities': postgridverifySchemaEntry('postalCodes.listCities'),
	'postalCodes.listZipCodes': postgridverifySchemaEntry(
		'postalCodes.listZipCodes',
	),
	'usage.get': postgridverifySchemaEntry('usage.get'),
} satisfies RequiredPluginEndpointSchemas<typeof postgridverifyEndpointsNested>;

export const postgridverifyEndpointMeta = {
	'addresses.complete': {
		riskLevel: 'read',
		description:
			'Resolve a partial street or a preview into full United States or Canadian addresses.',
	},
	'addresses.parse': {
		riskLevel: 'read',
		description:
			'Split an unstructured postal address into address components.',
	},
	'addresses.preview': {
		riskLevel: 'read',
		description:
			'List address autocomplete previews for a partial United States or Canadian street.',
	},
	'addresses.suggest': {
		riskLevel: 'read',
		description:
			'Suggest deliverable alternatives for a United States or Canadian address.',
	},
	'addresses.verify': {
		riskLevel: 'read',
		description:
			'Standardize and verify one United States or Canadian address.',
	},
	'addresses.verifyBatch': {
		riskLevel: 'read',
		description:
			'Verify up to 2,000 United States or Canadian addresses in input order.',
	},
	'bulkLists.get': {
		riskLevel: 'read',
		description:
			'Retrieve processing status, result availability, and job metadata for one bulk verification list.',
	},
	'bulkLists.list': {
		riskLevel: 'read',
		description:
			'List bulk verification jobs and their current processing status.',
	},
	'bulkLists.upload': {
		riskLevel: 'destructive',
		description:
			'Submit a billable CSV verification job with mappings for the address columns.',
	},
	'international.complete': {
		riskLevel: 'read',
		description:
			'Resolve an international address preview ID into a complete address.',
	},
	'international.preview': {
		riskLevel: 'read',
		description:
			'Preview international addresses by partial street, or expand a building with its container ID and advanced mode.',
	},
	'international.verify': {
		riskLevel: 'read',
		description: 'Standardize and verify one international address.',
	},
	'international.verifyBatch': {
		riskLevel: 'read',
		description: 'Verify a batch of international addresses in input order.',
	},
	'postalCodes.listCities': {
		riskLevel: 'read',
		description:
			'Look up cities, states, or provinces associated with a postal or ZIP code.',
	},
	'postalCodes.listZipCodes': {
		riskLevel: 'read',
		description:
			'Look up ZIP or postal codes for a city and state or province.',
	},
	'usage.get': {
		riskLevel: 'read',
		description: 'Get lookups used, account limits, and plan details.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof postgridverifyEndpointsNested
>;
