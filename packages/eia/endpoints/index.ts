import { z } from 'zod';
import type { Request } from '../client';
import { operation } from './operation';
import { Data, Facets, Node } from './schemas';

const codes = z.string().trim().min(1).max(100).array().min(1).max(200);
const route = z
	.string()
	.trim()
	.toLowerCase()
	.regex(
		/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/,
		'use a route such as electricity/retail-sales',
	)
	.refine(
		(path) => !/(?:^|\/)(?:data|facet)$/.test(path),
		'leave /data and /facet out',
	);
const period = z
	.string()
	.trim()
	.regex(
		/^\d{4}(?:-Q[1-4]|-\d\d(?:-\d\d(?:T\d\d(?:[+-]\d\d(?::?\d\d)?)?)?)?)?$/,
		'use 2024, 2024-01, 2024-01-15 or 2024-01-15T00',
	)
	.refine((text) => {
		const [day = ''] = text.split('T');
		return (
			!/^\d{4}-\d\d/.test(day) ||
			(!Number.isNaN(Date.parse(day)) &&
				new Date(day).toISOString().startsWith(day))
		);
	}, 'this date does not exist');
type DataInput = {
	columns: string[];
	facets?: Record<string, string[] | undefined>;
	frequency?: string;
	start?: string;
	end?: string;
	newest_first: boolean;
	limit: number;
	offset?: number;
};
/** EIA takes lists and filters with square brackets in their names. */
const dataQuery = (a: DataInput): Request['query'] => ({
	'data[]': a.columns,
	...Object.fromEntries(
		Object.entries(a.facets ?? {}).map(([id, values]) => [
			`facets[${id}][]`,
			values,
		]),
	),
	frequency: a.frequency,
	start: a.start,
	end: a.end,
	'sort[0][column]': 'period',
	'sort[0][direction]': a.newest_first ? 'desc' : 'asc',
	length: a.limit,
	offset: a.offset,
});

const operations = {
	'datasets.browse': operation(
		'Look around the tree of data sets. A branch lists the routes below it. A data set lists its columns, filters (facets), frequencies and first and last period, which datasets.getData needs.',
		z.strictObject({
			route: route
				.default('')
				.describe(
					'Route, such as electricity or electricity/retail-sales. Left out, the top of the tree comes back.',
				),
		}),
		Node,
		({ route }) => ({ path: route ? `/v2/${route}` : '/v2' }),
	),
	'datasets.listFacetValues': operation(
		'List the values that a filter of a data set takes, such as every sector or region.',
		z.strictObject({
			route: route.describe(
				'Route of the data set, such as electricity/retail-sales.',
			),
			facet: z
				.string()
				.trim()
				.regex(/^[\w-]+$/, 'use an ID such as sectorid')
				.describe('ID of the filter, from datasets.browse.'),
		}),
		Facets,
		({ route, facet }) => ({ path: `/v2/${route}/facet/${facet}` }),
	),
	'datasets.getData': operation(
		'Read rows of any data set. Look up its columns, filters and frequencies with datasets.browse first.',
		z.strictObject({
			route: route.describe(
				'Route of the data set, such as electricity/retail-sales.',
			),
			columns: codes.describe(
				'Columns to return, such as price. Most data sets have one column named value.',
			),
			facets: z
				.record(z.string().regex(/^[\w-]+$/, 'use the ID of a filter'), codes)
				.optional()
				.describe('Filters, as the ID of the facet and a list of its values.'),
			frequency: z
				.string()
				.trim()
				.regex(/^[a-z-]+$/, 'use a frequency such as monthly')
				.optional()
				.describe(
					'How often, such as annual, monthly, weekly, daily or hourly. The data set has a default.',
				),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		({ route, ...a }) => ({ path: `/v2/${route}/data`, query: dataQuery(a) }),
	),
	'series.get': operation(
		'Read a series, up to 5000 rows a page, by the ID that older EIA pages show, such as ELEC.SALES.CO-RES.A or PET.RWTC.D.',
		z.strictObject({
			series_id: z
				.string()
				.trim()
				.regex(
					/^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+$/,
					'use an ID such as PET.RWTC.D',
				)
				.describe('ID of the series.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(5000)
				.describe('Rows a page, up to 5000. The default is 5000.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. `total` in the reply says how many rows there are.',
				),
		}),
		Data,
		({ series_id, limit, offset }) => ({
			path: `/v2/seriesid/${series_id}`,
			query: { length: limit, offset },
		}),
	),
	'electricity.listRetailSales': operation(
		'List the price, revenue, sales and number of customers of electricity by state and sector.',
		z.strictObject({
			states: codes
				.optional()
				.describe('Codes of states, such as CO, or US for the country.'),
			sectors: codes
				.optional()
				.describe(
					'RES residential, COM commercial, IND industrial, TRA transportation, OTH other or ALL.',
				),
			columns: z
				.enum(['price', 'revenue', 'sales', 'customers'])
				.array()
				.min(1)
				.default(['price', 'revenue', 'sales', 'customers'])
				.describe('Only these columns.'),
			frequency: z
				.enum(['monthly', 'quarterly', 'annual'])
				.default('monthly')
				.describe('How often. The default is monthly.'),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/electricity/retail-sales/data',
			query: dataQuery({
				...a,
				columns: a.columns,
				facets: { stateid: a.states, sectorid: a.sectors },
			}),
		}),
	),
	'electricity.listGenerationByFuel': operation(
		'List how much electricity each grid operator made from each fuel, hour by hour, in megawatthours.',
		z.strictObject({
			operators: codes
				.optional()
				.describe(
					'Codes of grid operators or regions, such as CISO, MIDA or US48. datasets.listFacetValues has them all.',
				),
			fuels: codes
				.optional()
				.describe(
					'Codes of fuels: SUN solar, WND wind, WAT hydro, NUC nuclear, NG natural gas, COL coal, OIL petroleum, OTH other.',
				),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/electricity/rto/fuel-type-data/data',
			query: dataQuery({
				...a,
				frequency: 'hourly',
				columns: ['value'],
				facets: { respondent: a.operators, fueltype: a.fuels },
			}),
		}),
	),
	'electricity.listDemandBySubregion': operation(
		'List the electricity demand of the parts of a grid operator, hour by hour, in megawatthours.',
		z.strictObject({
			operators: codes
				.optional()
				.describe('Codes of grid operators, such as CISO.'),
			subregions: codes
				.optional()
				.describe('Codes of the parts, such as PGAE.'),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/electricity/rto/region-sub-ba-data/data',
			query: dataQuery({
				...a,
				frequency: 'hourly',
				columns: ['value'],
				facets: { parent: a.operators, subba: a.subregions },
			}),
		}),
	),
	'petroleum.listSpotPrices': operation(
		'List spot prices of crude oil and fuels, such as WTI crude.',
		z.strictObject({
			series: codes
				.optional()
				.describe(
					'IDs of the series. RWTC is WTI crude at Cushing, RBRTE is Brent crude. datasets.listFacetValues has the rest.',
				),
			frequency: z
				.enum(['daily', 'weekly', 'monthly', 'annual'])
				.default('daily')
				.describe('How often. The default is daily.'),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/petroleum/pri/spt/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: { series: a.series },
			}),
		}),
	),
	'naturalGas.listFutures': operation(
		'List prices of natural gas futures contracts.',
		z.strictObject({
			series: codes
				.optional()
				.describe(
					'IDs of the series. RNGC1 is the next contract to expire, RNGC2 the one after it.',
				),
			frequency: z
				.enum(['daily', 'weekly', 'monthly', 'annual'])
				.default('daily')
				.describe('How often. The default is daily.'),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/natural-gas/pri/fut/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: { series: a.series },
			}),
		}),
	),
	'outlook.listShortTerm': operation(
		'List the Short-Term Energy Outlook: past values and the forecast of EIA for the next months.',
		z.strictObject({
			series: codes
				.optional()
				.describe(
					'IDs of the series, such as PAPR_OPEC for the petroleum supply of OPEC.',
				),
			frequency: z
				.enum(['monthly', 'quarterly', 'annual'])
				.default('monthly')
				.describe('How often. The default is monthly.'),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/steo/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: { seriesId: a.series },
			}),
		}),
	),
	'international.list': operation(
		'List energy statistics of other countries.',
		z.strictObject({
			countries: codes.optional().describe('Codes of countries, such as ARE.'),
			products: codes
				.optional()
				.describe('IDs of products. 55 is crude oil and other liquids.'),
			activities: codes
				.optional()
				.describe('IDs of activities, such as production or consumption.'),
			units: codes
				.optional()
				.describe('Codes of units. Values come in several units, so name one.'),
			frequency: z
				.enum(['monthly', 'quarterly', 'annual'])
				.default('annual')
				.describe('How often. The default is annual.'),
			start: period
				.optional()
				.describe(
					'First period, such as 2024, 2024-01, 2024-01-15 or 2024-01-15T00. Write it in the form of the frequency.',
				),
			end: period.optional().describe('Last period, in the same form.'),
			newest_first: z
				.boolean()
				.default(true)
				.describe('Newest period first. This is the default.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.default(100)
				.describe('Rows, up to 5000. The default is 100.'),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Rows to skip, for the next page. total says how many there are.',
				),
		}),
		Data,
		(a) => ({
			path: '/v2/international/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: {
					countryRegionId: a.countries,
					productId: a.products,
					activityId: a.activities,
					unit: a.units,
				},
			}),
		}),
	),
};

export const eiaEndpoints = {
	datasets: {
		browse: operations['datasets.browse'].endpoint,
		listFacetValues: operations['datasets.listFacetValues'].endpoint,
		getData: operations['datasets.getData'].endpoint,
	},
	series: {
		get: operations['series.get'].endpoint,
	},
	electricity: {
		listRetailSales: operations['electricity.listRetailSales'].endpoint,
		listGenerationByFuel:
			operations['electricity.listGenerationByFuel'].endpoint,
		listDemandBySubregion:
			operations['electricity.listDemandBySubregion'].endpoint,
	},
	petroleum: {
		listSpotPrices: operations['petroleum.listSpotPrices'].endpoint,
	},
	naturalGas: {
		listFutures: operations['naturalGas.listFutures'].endpoint,
	},
	outlook: {
		listShortTerm: operations['outlook.listShortTerm'].endpoint,
	},
	international: {
		list: operations['international.list'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type EiaEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type EiaEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const eiaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const eiaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const eiaEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const eiaEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
