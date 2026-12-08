// Generated with endpoints/operation-types.ts from IdealPostcodes's OpenAPI spec:
// one entry per operation in idealpostcodes-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { idealpostcodesSchemaEntry } from './openapi-schema';
import { createIdealPostcodesOperation as op } from './operations';

export const idealpostcodesEndpointsNested = {
	addresses: {
		autocomplete: op('addresses.autocomplete'),
		cleanse: op('addresses.cleanse'),
		getByUdprn: op('addresses.getByUdprn'),
		getByUmprn: op('addresses.getByUmprn'),
		resolve: op('addresses.resolve'),
		search: op('addresses.search'),
	},
	configs: {
		create: op('configs.create'),
		delete: op('configs.delete'),
		get: op('configs.get'),
		list: op('configs.list'),
		update: op('configs.update'),
	},
	emails: {
		validate: op('emails.validate'),
	},
	keys: {
		availability: op('keys.availability'),
		details: op('keys.details'),
		downloadLogs: op('keys.downloadLogs'),
		update: op('keys.update'),
		usage: op('keys.usage'),
	},
	phones: {
		validate: op('phones.validate'),
	},
	places: {
		resolve: op('places.resolve'),
		search: op('places.search'),
	},
	postcodes: {
		lookup: op('postcodes.lookup'),
	},
} as const;

export const idealpostcodesEndpointSchemas = {
	'addresses.autocomplete': idealpostcodesSchemaEntry('addresses.autocomplete'),
	'addresses.cleanse': idealpostcodesSchemaEntry('addresses.cleanse'),
	'addresses.getByUdprn': idealpostcodesSchemaEntry('addresses.getByUdprn'),
	'addresses.getByUmprn': idealpostcodesSchemaEntry('addresses.getByUmprn'),
	'addresses.resolve': idealpostcodesSchemaEntry('addresses.resolve'),
	'addresses.search': idealpostcodesSchemaEntry('addresses.search'),
	'configs.create': idealpostcodesSchemaEntry('configs.create'),
	'configs.delete': idealpostcodesSchemaEntry('configs.delete'),
	'configs.get': idealpostcodesSchemaEntry('configs.get'),
	'configs.list': idealpostcodesSchemaEntry('configs.list'),
	'configs.update': idealpostcodesSchemaEntry('configs.update'),
	'emails.validate': idealpostcodesSchemaEntry('emails.validate'),
	'keys.availability': idealpostcodesSchemaEntry('keys.availability'),
	'keys.details': idealpostcodesSchemaEntry('keys.details'),
	'keys.downloadLogs': idealpostcodesSchemaEntry('keys.downloadLogs'),
	'keys.update': idealpostcodesSchemaEntry('keys.update'),
	'keys.usage': idealpostcodesSchemaEntry('keys.usage'),
	'phones.validate': idealpostcodesSchemaEntry('phones.validate'),
	'places.resolve': idealpostcodesSchemaEntry('places.resolve'),
	'places.search': idealpostcodesSchemaEntry('places.search'),
	'postcodes.lookup': idealpostcodesSchemaEntry('postcodes.lookup'),
} satisfies RequiredPluginEndpointSchemas<typeof idealpostcodesEndpointsNested>;

export const idealpostcodesEndpointMeta = {
	'addresses.autocomplete': {
		riskLevel: 'read',
		description:
			'Returns address suggestions for a partial address, ordered by relevance. Use it to power real-time address autofill.',
	},
	'addresses.cleanse': {
		riskLevel: 'read',
		description:
			'Returns the closest matching address for a freeform address input, with Match Level indicators describing how closely each element of the suggested address matches the input. The more impaired the input address, the harder it is to cleanse.',
	},
	'addresses.getByUdprn': {
		riskLevel: 'read',
		description:
			'Returns the full address for a Unique Delivery Point Reference Number (UDPRN).',
	},
	'addresses.getByUmprn': {
		riskLevel: 'read',
		description:
			'Returns the address for a multiple occupancy household, identified by its UMPRN (Multiple Residence Unique ID).',
	},
	'addresses.resolve': {
		riskLevel: 'read',
		description:
			'Returns the complete address for an autocomplete suggestion, identified by its address ID.',
	},
	'addresses.search': {
		riskLevel: 'read',
		description:
			'Returns a list of UK addresses matching the query, ordered by relevance score. `limit` defaults to 10 and caps at 100. `page` defaults to 0.',
	},
	'configs.create': {
		riskLevel: 'write',
		description: 'Creates a named configuration on a key and returns it.',
	},
	'configs.delete': {
		riskLevel: 'destructive',
		description: 'Permanently deletes a configuration object.',
	},
	'configs.get': {
		riskLevel: 'read',
		description:
			'Returns a configuration by name. This request needs no `user_token`, so a browser integration can read its own configuration at runtime.',
	},
	'configs.list': {
		riskLevel: 'read',
		description:
			'Returns every configuration stored against a key, oldest first.',
	},
	'configs.update': {
		riskLevel: 'write',
		description:
			"Replaces a configuration's payload and returns the updated configuration. The name is fixed at creation.",
	},
	'emails.validate': {
		riskLevel: 'read',
		description:
			'Validates an email address and reports whether it is deliverable.',
	},
	'keys.availability': {
		riskLevel: 'read',
		description:
			"Returns public information on an API Key: whether it can be used right now (`available`), the search contexts the key is licensed for (`contexts`) and the context that best matches the caller's IP address (`context`).",
	},
	'keys.details': {
		riskLevel: 'read',
		description:
			'Returns private data on a key: remaining lookups, licensed datasets, usage limits, notification settings and the search contexts the key can serve.',
	},
	'keys.downloadLogs': {
		riskLevel: 'read',
		description:
			'Returns a CSV of the paid lookups made on a key, with the information recorded against each one.',
	},
	'keys.update': {
		riskLevel: 'write',
		description:
			"Updates a key's settings and returns its private details. Only the fields you send change. A key on an unlimited plan ignores changes to `datasets`, `daily_limit` and `monthly_limit`. Datasets set by your plan cannot be changed here: sending one with a different value returns a 400.",
	},
	'keys.usage': {
		riskLevel: 'read',
		description:
			'Reports the number of lookups a key consumed over a date range, as a total and a daily breakdown.',
	},
	'phones.validate': {
		riskLevel: 'read',
		description: 'Phone Number Validation.',
	},
	'places.resolve': {
		riskLevel: 'read',
		description:
			'Returns the full place for a place ID taken from a `/places` suggestion.',
	},
	'places.search': {
		riskLevel: 'read',
		description:
			'Returns place suggestions for a query, ranked by relevance. Places cover countries, administrative areas, capitals and other administrative seats.',
	},
	'postcodes.lookup': {
		riskLevel: 'read',
		description:
			'Returns one page of addresses for a postcode. Increment the zero-based page to see more results. Postcode searches are space and case insensitive.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof idealpostcodesEndpointsNested
>;
