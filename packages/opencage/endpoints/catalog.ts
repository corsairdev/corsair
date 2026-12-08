// Generated with endpoints/operation-types.ts from OpenCage's OpenAPI spec:
// one entry per operation in opencage-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { opencageSchemaEntry } from './openapi-schema';
import { createOpenCageOperation as op } from './operations';

export const opencageEndpointsNested = {
	geocoding: {
		lookupGeoJson: op('geocoding.lookupGeoJson'),
		lookupGoogleCompatible: op('geocoding.lookupGoogleCompatible'),
		lookup: op('geocoding.lookup'),
		lookupXml: op('geocoding.lookupXml'),
	},
	health: {
		ping: op('health.ping'),
	},
} as const;

export const opencageEndpointSchemas = {
	'geocoding.lookupGeoJson': opencageSchemaEntry('geocoding.lookupGeoJson'),
	'geocoding.lookupGoogleCompatible': opencageSchemaEntry(
		'geocoding.lookupGoogleCompatible',
	),
	'geocoding.lookup': opencageSchemaEntry('geocoding.lookup'),
	'geocoding.lookupXml': opencageSchemaEntry('geocoding.lookupXml'),
	'health.ping': opencageSchemaEntry('health.ping'),
} satisfies RequiredPluginEndpointSchemas<typeof opencageEndpointsNested>;

export const opencageEndpointMeta = {
	'geocoding.lookupGeoJson': {
		riskLevel: 'read',
		description: 'request a GeoJSON geocoding response.',
	},
	'geocoding.lookupGoogleCompatible': {
		riskLevel: 'read',
		description:
			'Return a forward lookup in the Google-compatible JSON format.',
	},
	'geocoding.lookup': {
		riskLevel: 'read',
		description: 'request a JSON geocoding response.',
	},
	'geocoding.lookupXml': {
		riskLevel: 'read',
		description: 'request an XML geocoding response.',
	},
	'health.ping': {
		riskLevel: 'read',
		description: 'check API health and connectivity.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof opencageEndpointsNested>;
