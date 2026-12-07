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
		geojson: op('geocoding.geojson'),
		googleCompatible: op('geocoding.googleCompatible'),
		lookup: op('geocoding.lookup'),
		xml: op('geocoding.xml'),
	},
	health: {
		ping: op('health.ping'),
	},
} as const;

export const opencageEndpointSchemas = {
	'geocoding.geojson': opencageSchemaEntry('geocoding.geojson'),
	'geocoding.googleCompatible': opencageSchemaEntry(
		'geocoding.googleCompatible',
	),
	'geocoding.lookup': opencageSchemaEntry('geocoding.lookup'),
	'geocoding.xml': opencageSchemaEntry('geocoding.xml'),
	'health.ping': opencageSchemaEntry('health.ping'),
} satisfies RequiredPluginEndpointSchemas<typeof opencageEndpointsNested>;

export const opencageEndpointMeta = {
	'geocoding.geojson': {
		riskLevel: 'read',
		description: 'request a GeoJSON geocoding response.',
	},
	'geocoding.googleCompatible': {
		riskLevel: 'read',
		description:
			'Return a forward or reverse lookup in the Google-compatible JSON format.',
	},
	'geocoding.lookup': {
		riskLevel: 'read',
		description: 'request a JSON geocoding response.',
	},
	'geocoding.xml': {
		riskLevel: 'read',
		description: 'request an XML geocoding response.',
	},
	'health.ping': {
		riskLevel: 'read',
		description: 'check API health and connectivity.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof opencageEndpointsNested>;
