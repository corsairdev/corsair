// Generated with endpoints/operation-types.ts from Aviationstack's OpenAPI spec:
// one entry per operation in aviationstack-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { aviationstackSchemaEntry } from './openapi-schema';
import { createAviationstackOperation as op } from './operations';

export const aviationstackEndpointsNested = {
	aircraftTypes: {
		list: op('aircraftTypes.list'),
	},
	airlines: {
		list: op('airlines.list'),
	},
	airplanes: {
		list: op('airplanes.list'),
	},
	airports: {
		list: op('airports.list'),
	},
	cities: {
		list: op('cities.list'),
	},
	countries: {
		list: op('countries.list'),
	},
	flights: {
		list: op('flights.list'),
	},
	routes: {
		list: op('routes.list'),
	},
	schedules: {
		listFuture: op('schedules.listFuture'),
		listTimetable: op('schedules.listTimetable'),
	},
	taxes: {
		list: op('taxes.list'),
	},
} as const;

export const aviationstackEndpointSchemas = {
	'aircraftTypes.list': aviationstackSchemaEntry('aircraftTypes.list'),
	'airlines.list': aviationstackSchemaEntry('airlines.list'),
	'airplanes.list': aviationstackSchemaEntry('airplanes.list'),
	'airports.list': aviationstackSchemaEntry('airports.list'),
	'cities.list': aviationstackSchemaEntry('cities.list'),
	'countries.list': aviationstackSchemaEntry('countries.list'),
	'flights.list': aviationstackSchemaEntry('flights.list'),
	'routes.list': aviationstackSchemaEntry('routes.list'),
	'schedules.listFuture': aviationstackSchemaEntry('schedules.listFuture'),
	'schedules.listTimetable': aviationstackSchemaEntry(
		'schedules.listTimetable',
	),
	'taxes.list': aviationstackSchemaEntry('taxes.list'),
} satisfies RequiredPluginEndpointSchemas<typeof aviationstackEndpointsNested>;

export const aviationstackEndpointMeta = {
	'aircraftTypes.list': {
		riskLevel: 'read',
		description: 'Look up aircraft types in the aviation catalog.',
	},
	'airlines.list': {
		riskLevel: 'read',
		description: 'Look up airlines in the aviation catalog.',
	},
	'airplanes.list': {
		riskLevel: 'read',
		description: 'Look up airplane records in the aviation catalog.',
	},
	'airports.list': {
		riskLevel: 'read',
		description: 'Look up airports in the aviation catalog.',
	},
	'cities.list': {
		riskLevel: 'read',
		description: 'Look up aviation cities in the aviation catalog.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'Look up aviation countries in the aviation catalog.',
	},
	'flights.list': {
		riskLevel: 'read',
		description: 'List real-time or historical flights.',
	},
	'routes.list': {
		riskLevel: 'read',
		description: 'List airline routes and their airports.',
	},
	'schedules.listFuture': {
		riskLevel: 'read',
		description: 'Get airport flight schedules for a future date.',
	},
	'schedules.listTimetable': {
		riskLevel: 'read',
		description: 'Get current arrivals or departures for an airport.',
	},
	'taxes.list': {
		riskLevel: 'read',
		description: 'Look up aviation tax codes in the aviation catalog.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof aviationstackEndpointsNested
>;
