// Generated with endpoints/operation-types.ts from Addressfinder's OpenAPI spec:
// one entry per operation in addressfinder-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { addressfinderSchemaEntry } from './openapi-schema';
import { createAddressfinderOperation as op } from './operations';

export const addressfinderEndpointsNested = {
	auAddresses: {
		autocomplete: op('auAddresses.autocomplete'),
		get: op('auAddresses.get'),
		verify: op('auAddresses.verify'),
	},
	auLocations: {
		autocomplete: op('auLocations.autocomplete'),
		get: op('auLocations.get'),
	},
	emails: {
		verify: op('emails.verify'),
	},
	internationalAddresses: {
		autocomplete: op('internationalAddresses.autocomplete'),
		get: op('internationalAddresses.get'),
	},
	nzAddresses: {
		autocomplete: op('nzAddresses.autocomplete'),
		get: op('nzAddresses.get'),
		reverseGeocode: op('nzAddresses.reverseGeocode'),
		verify: op('nzAddresses.verify'),
	},
	nzLocations: {
		autocomplete: op('nzLocations.autocomplete'),
		get: op('nzLocations.get'),
	},
	nzPointsOfInterest: {
		autocomplete: op('nzPointsOfInterest.autocomplete'),
		get: op('nzPointsOfInterest.get'),
	},
	phones: {
		verify: op('phones.verify'),
	},
} as const;

export const addressfinderEndpointSchemas = {
	'auAddresses.autocomplete': addressfinderSchemaEntry(
		'auAddresses.autocomplete',
	),
	'auAddresses.get': addressfinderSchemaEntry('auAddresses.get'),
	'auAddresses.verify': addressfinderSchemaEntry('auAddresses.verify'),
	'auLocations.autocomplete': addressfinderSchemaEntry(
		'auLocations.autocomplete',
	),
	'auLocations.get': addressfinderSchemaEntry('auLocations.get'),
	'emails.verify': addressfinderSchemaEntry('emails.verify'),
	'internationalAddresses.autocomplete': addressfinderSchemaEntry(
		'internationalAddresses.autocomplete',
	),
	'internationalAddresses.get': addressfinderSchemaEntry(
		'internationalAddresses.get',
	),
	'nzAddresses.autocomplete': addressfinderSchemaEntry(
		'nzAddresses.autocomplete',
	),
	'nzAddresses.get': addressfinderSchemaEntry('nzAddresses.get'),
	'nzAddresses.reverseGeocode': addressfinderSchemaEntry(
		'nzAddresses.reverseGeocode',
	),
	'nzAddresses.verify': addressfinderSchemaEntry('nzAddresses.verify'),
	'nzLocations.autocomplete': addressfinderSchemaEntry(
		'nzLocations.autocomplete',
	),
	'nzLocations.get': addressfinderSchemaEntry('nzLocations.get'),
	'nzPointsOfInterest.autocomplete': addressfinderSchemaEntry(
		'nzPointsOfInterest.autocomplete',
	),
	'nzPointsOfInterest.get': addressfinderSchemaEntry('nzPointsOfInterest.get'),
	'phones.verify': addressfinderSchemaEntry('phones.verify'),
} satisfies RequiredPluginEndpointSchemas<typeof addressfinderEndpointsNested>;

export const addressfinderEndpointMeta = {
	'auAddresses.autocomplete': {
		riskLevel: 'read',
		description: 'Address Autocomplete API.',
	},
	'auAddresses.get': {
		riskLevel: 'read',
		description: 'Address Metadata API.',
	},
	'auAddresses.verify': {
		riskLevel: 'read',
		description: 'Address Verification API.',
	},
	'auLocations.autocomplete': {
		riskLevel: 'read',
		description: 'Location Autocomplete API.',
	},
	'auLocations.get': {
		riskLevel: 'read',
		description: 'Location Metadata API.',
	},
	'emails.verify': {
		riskLevel: 'read',
		description: 'Email Verification API.',
	},
	'internationalAddresses.autocomplete': {
		riskLevel: 'read',
		description: 'International Address Autocomplete API.',
	},
	'internationalAddresses.get': {
		riskLevel: 'read',
		description: 'International Address Metadata API.',
	},
	'nzAddresses.autocomplete': {
		riskLevel: 'read',
		description: 'Address Autocomplete API.',
	},
	'nzAddresses.get': {
		riskLevel: 'read',
		description: 'Address Metadata API.',
	},
	'nzAddresses.reverseGeocode': {
		riskLevel: 'read',
		description: 'Address Reverse Geocode API.',
	},
	'nzAddresses.verify': {
		riskLevel: 'read',
		description: 'Address Verification API.',
	},
	'nzLocations.autocomplete': {
		riskLevel: 'read',
		description: 'Location Autocomplete API.',
	},
	'nzLocations.get': {
		riskLevel: 'read',
		description: 'Location Metadata API.',
	},
	'nzPointsOfInterest.autocomplete': {
		riskLevel: 'read',
		description: 'POI Autocomplete API.',
	},
	'nzPointsOfInterest.get': {
		riskLevel: 'read',
		description:
			'The Points of Interest Metadata API is used to collect metadata for a POI selected from the Points of Interest Autocomplete API.',
	},
	'phones.verify': {
		riskLevel: 'read',
		description: 'Phone Verification API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof addressfinderEndpointsNested
>;
