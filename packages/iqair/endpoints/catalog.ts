// Generated with endpoints/operation-types.ts from Iqair's OpenAPI spec:
// one entry per operation in iqair-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { iqairSchemaEntry } from './openapi-schema';
import { createIqairOperation as op } from './operations';

export const iqairEndpointsNested = {
	cities: {
		get: op('cities.get'),
		getNearest: op('cities.getNearest'),
		list: op('cities.list'),
		listRanking: op('cities.listRanking'),
	},
	countries: {
		list: op('countries.list'),
	},
	states: {
		list: op('states.list'),
	},
	stations: {
		get: op('stations.get'),
		getNearest: op('stations.getNearest'),
		list: op('stations.list'),
	},
} as const;

export const iqairEndpointSchemas = {
	'cities.get': iqairSchemaEntry('cities.get'),
	'cities.getNearest': iqairSchemaEntry('cities.getNearest'),
	'cities.list': iqairSchemaEntry('cities.list'),
	'cities.listRanking': iqairSchemaEntry('cities.listRanking'),
	'countries.list': iqairSchemaEntry('countries.list'),
	'states.list': iqairSchemaEntry('states.list'),
	'stations.get': iqairSchemaEntry('stations.get'),
	'stations.getNearest': iqairSchemaEntry('stations.getNearest'),
	'stations.list': iqairSchemaEntry('stations.list'),
} satisfies RequiredPluginEndpointSchemas<typeof iqairEndpointsNested>;

export const iqairEndpointMeta = {
	'cities.get': {
		riskLevel: 'read',
		description:
			'Read current city air quality and weather. Richer readings depend on your API plan.',
	},
	'cities.getNearest': {
		riskLevel: 'read',
		description:
			'Read the nearest city by GPS coordinates or a supplied IP address. An empty request uses the server or proxy outbound IP.',
	},
	'cities.list': {
		riskLevel: 'read',
		description: 'List supported cities by English state and country names.',
	},
	'cities.listRanking': {
		riskLevel: 'read',
		description:
			'List ranked cities worldwide or in one country. Availability depends on your subscription.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'List countries with AirVisual air quality data.',
	},
	'states.list': {
		riskLevel: 'read',
		description: 'List supported states and regions by English country name.',
	},
	'stations.get': {
		riskLevel: 'read',
		description:
			'Read air quality and weather for a monitoring station by English station, city, state and country names.',
	},
	'stations.getNearest': {
		riskLevel: 'read',
		description:
			'Read the nearest reporting station by GPS coordinates or a supplied IP address. An empty request uses the server or proxy outbound IP.',
	},
	'stations.list': {
		riskLevel: 'read',
		description:
			'List monitoring stations operating in the specified city, state and country.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof iqairEndpointsNested>;
