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
		listRange: op('official.listRange'),
	},
	rates: {
		getAverage: op('rates.getAverage'),
		convert: op('rates.convert'),
		getFluctuation: op('rates.getFluctuation'),
		getPair: op('rates.getPair'),
		getHistorical: op('rates.getHistorical'),
		getLatest: op('rates.getLatest'),
		getMatrix: op('rates.getMatrix'),
		listOhlc: op('rates.listOhlc'),
		listRange: op('rates.listRange'),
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
	'official.listRange': currencyapiSchemaEntry('official.listRange'),
	'rates.getAverage': currencyapiSchemaEntry('rates.getAverage'),
	'rates.convert': currencyapiSchemaEntry('rates.convert'),
	'rates.getFluctuation': currencyapiSchemaEntry('rates.getFluctuation'),
	'rates.getPair': currencyapiSchemaEntry('rates.getPair'),
	'rates.getHistorical': currencyapiSchemaEntry('rates.getHistorical'),
	'rates.getLatest': currencyapiSchemaEntry('rates.getLatest'),
	'rates.getMatrix': currencyapiSchemaEntry('rates.getMatrix'),
	'rates.listOhlc': currencyapiSchemaEntry('rates.listOhlc'),
	'rates.listRange': currencyapiSchemaEntry('rates.listRange'),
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
	'official.listRange': {
		riskLevel: 'read',
		description: 'Official central bank exchange rates for a date range.',
	},
	'rates.getAverage': {
		riskLevel: 'read',
		description: 'Average, low and high rates per month, quarter or year.',
	},
	'rates.convert': {
		riskLevel: 'read',
		description: 'Convert a value between currencies.',
	},
	'rates.getFluctuation': {
		riskLevel: 'read',
		description: 'How rates changed between two dates.',
	},
	'rates.getPair': {
		riskLevel: 'read',
		description: 'Exchange rate of one currency pair.',
	},
	'rates.getHistorical': {
		riskLevel: 'read',
		description: 'Historical exchange rates.',
	},
	'rates.getLatest': {
		riskLevel: 'read',
		description: 'Latest exchange rates.',
	},
	'rates.getMatrix': {
		riskLevel: 'read',
		description: 'Cross rates between several currencies.',
	},
	'rates.listOhlc': {
		riskLevel: 'read',
		description: 'Hourly or daily OHLC candles.',
	},
	'rates.listRange': {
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
