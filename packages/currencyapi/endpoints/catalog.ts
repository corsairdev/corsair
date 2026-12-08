// Generated with endpoints/operation-types.ts from Currencyapi's OpenAPI spec:
// one entry per operation in currencyapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { currencyapiSchemaEntry } from './openapi-schema';
import { createCurrencyapiOperation as op } from './operations';

export const currencyapiEndpointsNested = {
	countries: {
		list: op('countries.list'),
	},
	currencies: {
		list: op('currencies.list'),
	},
	official: {
		compare: op('official.compare'),
		get: op('official.get'),
		listSources: op('official.listSources'),
		range: op('official.range'),
	},
	rates: {
		average: op('rates.average'),
		convert: op('rates.convert'),
		fluctuation: op('rates.fluctuation'),
		getPair: op('rates.getPair'),
		historical: op('rates.historical'),
		latest: op('rates.latest'),
		matrix: op('rates.matrix'),
		ohlc: op('rates.ohlc'),
		range: op('rates.range'),
	},
	status: {
		get: op('status.get'),
	},
} as const;

export const currencyapiEndpointSchemas = {
	'countries.list': currencyapiSchemaEntry('countries.list'),
	'currencies.list': currencyapiSchemaEntry('currencies.list'),
	'official.compare': currencyapiSchemaEntry('official.compare'),
	'official.get': currencyapiSchemaEntry('official.get'),
	'official.listSources': currencyapiSchemaEntry('official.listSources'),
	'official.range': currencyapiSchemaEntry('official.range'),
	'rates.average': currencyapiSchemaEntry('rates.average'),
	'rates.convert': currencyapiSchemaEntry('rates.convert'),
	'rates.fluctuation': currencyapiSchemaEntry('rates.fluctuation'),
	'rates.getPair': currencyapiSchemaEntry('rates.getPair'),
	'rates.historical': currencyapiSchemaEntry('rates.historical'),
	'rates.latest': currencyapiSchemaEntry('rates.latest'),
	'rates.matrix': currencyapiSchemaEntry('rates.matrix'),
	'rates.ohlc': currencyapiSchemaEntry('rates.ohlc'),
	'rates.range': currencyapiSchemaEntry('rates.range'),
	'status.get': currencyapiSchemaEntry('status.get'),
} satisfies RequiredPluginEndpointSchemas<typeof currencyapiEndpointsNested>;

export const currencyapiEndpointMeta = {
	'countries.list': {
		riskLevel: 'read',
		description:
			'Returns the list of countries known to currencyapi, including their associated currency information.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'List supported currencies.',
	},
	'official.compare': {
		riskLevel: 'read',
		description: 'Compare one currency pair across central banks.',
	},
	'official.get': {
		riskLevel: 'read',
		description: 'Official central bank exchange rates.',
	},
	'official.listSources': {
		riskLevel: 'read',
		description: 'List central bank sources.',
	},
	'official.range': {
		riskLevel: 'read',
		description: 'Official central bank exchange rates for a date range.',
	},
	'rates.average': {
		riskLevel: 'read',
		description: 'Average, low and high rates per month, quarter or year.',
	},
	'rates.convert': {
		riskLevel: 'read',
		description: 'Convert a value between currencies.',
	},
	'rates.fluctuation': {
		riskLevel: 'read',
		description: 'How rates changed between two dates.',
	},
	'rates.getPair': {
		riskLevel: 'read',
		description: 'Exchange rate of one currency pair.',
	},
	'rates.historical': {
		riskLevel: 'read',
		description: 'Historical exchange rates.',
	},
	'rates.latest': {
		riskLevel: 'read',
		description: 'Latest exchange rates.',
	},
	'rates.matrix': {
		riskLevel: 'read',
		description: 'Cross rates between several currencies.',
	},
	'rates.ohlc': {
		riskLevel: 'read',
		description: 'Hourly or daily OHLC candles.',
	},
	'rates.range': {
		riskLevel: 'read',
		description: 'Historical exchange rates for a time range.',
	},
	'status.get': {
		riskLevel: 'read',
		description: 'Account quota status.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof currencyapiEndpointsNested
>;
