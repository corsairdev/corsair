import { z } from 'zod';
import type { Request } from '../client';
import { operation } from './operation';
import { Data, Facets, Node } from './schemas';

/** Codes that EIA knows only in capitals. */
const upper = (form: RegExp, hint: string) =>
	z.string().trim().toUpperCase().regex(form, hint).array().min(1).max(200);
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
		/^\d{4}(?:-Q[1-4]|-\d\d(?:-\d\d(?:T(?:[01]\d|2[0-3])(?:[+-](?:0\d|1[0-4])(?::?[0-5]\d)?)?)?)?)?$/,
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
/** How EIA writes a period of each frequency. It leaves rows out without a word when a period has another form. */
const forms: Record<string, [RegExp, string]> = {
	annual: [/^\d{4}$/, '2024'],
	quarterly: [/^\d{4}-Q\d$/, '2024-Q1'],
	monthly: [/^\d{4}-\d\d$/, '2024-01'],
	weekly: [/^\d{4}-\d\d-\d\d$/, '2024-01-15'],
	daily: [/^\d{4}-\d\d-\d\d$/, '2024-01-15'],
	hourly: [/^\d{4}-\d\d-\d\dT\d\d$/, '2024-01-15T00'],
	'local-hourly': [/T\d\d[+-]/, '2024-01-15T00-05:00'],
};
function checkPeriods(
	{
		frequency = '',
		start,
		end,
	}: { frequency?: string; start?: string; end?: string },
	ctx: z.RefinementCtx,
) {
	const [form, example] = forms[frequency] ?? [];
	if (!frequency && (start || end))
		ctx.addIssue({
			code: 'custom',
			path: ['frequency'],
			message:
				'name it when you set start or end, because the form of a period depends on it. datasets.browse has the frequencies',
		});
	for (const [name, period] of Object.entries({ start, end }))
		if (period && form && !form.test(period))
			ctx.addIssue({
				code: 'custom',
				path: [name],
				message: `write it as ${example} when the frequency is ${frequency}, or EIA leaves rows out`,
			});
	if (!start || !end) return;
	// The form of an unknown frequency is not known, but both periods have to have the same one.
	if (!form && start.length !== end.length)
		ctx.addIssue({
			code: 'custom',
			path: ['end'],
			message: 'write start and end in the same form, the one of the frequency',
		});
	else if (start.slice(0, 13) > end.slice(0, 13))
		ctx.addIssue({
			code: 'custom',
			path: ['end'],
			message: 'end has to be start or later',
		});
}
type Rows = { total: string | number; data: object[]; note?: string };
/** Says why there are no rows, or that there are more. */
function explained<T extends Rows>(
	reply: T,
	{ offset = 0 }: { offset?: number },
): T {
	const total = Number(reply.total);
	const last = offset + reply.data.length;
	if (!reply.data.length)
		return {
			...reply,
			note:
				total > 0
					? 'offset is past the last row.'
					: 'No rows. EIA answers a code that it does not know with an empty list. Capitals count: datasets.listFacetValues has the codes, and datasets.browse the first and last period.',
		};
	return last < total
		? {
				...reply,
				note: `Rows ${offset + 1} to ${last} of ${total}. Use offset for the next ones.`,
			}
		: reply;
}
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
		'Look around the tree of data sets. A branch lists the routes below it. A data set lists its columns with their units, its filters (facets), its frequencies and its first and last period, which datasets.getData needs. endPeriod shows whether a data set is still updated.',
		z.strictObject({
			route: route
				.or(z.literal(''))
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
		'Read rows of any data set. Look up its columns, filters and frequencies with datasets.browse first. Without filters, totals and their parts come together, such as a country and its states, so do not add the rows up.',
		z
			.strictObject({
				route: route.describe(
					'Route of the data set, such as electricity/retail-sales.',
				),
				columns: codes.describe(
					'Columns to return, such as price. Most data sets have one column named value.',
				),
				facets: z
					.record(z.string().regex(/^[\w-]+$/, 'use the ID of a filter'), codes)
					.optional()
					.describe(
						'Filters, as the ID of the facet and a list of its values. Capitals count, and a value that does not exist gives an empty list. datasets.listFacetValues has the values.',
					),
				frequency: z
					.string()
					.trim()
					.regex(/^[a-z-]+$/, 'use a frequency such as monthly')
					.optional()
					.describe(
						'How often, such as annual, monthly, weekly, daily or hourly. The data set has a default. Needed with start or end.',
					),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine(checkPeriods),
		Data,
		({ route, ...a }) => ({ path: `/v2/${route}/data`, query: dataQuery(a) }),
		explained,
	),
	'series.get': operation(
		'Read a series by the ID that older EIA pages show, such as ELEC.SALES.CO-RES.A or PET.RWTC.D, up to 5000 rows a page. The rows come in the order EIA gives them, so look at `period` for the newest. EIA warns that such an ID can return more or fewer rows than expected.',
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
		explained,
	),
	'electricity.listRetailSales': operation(
		'List the price, revenue, sales and number of customers of electricity by state and sector. Without filters, states, groups of states, the whole country (US) and all sectors together (ALL) come in one list, so name states and sectors before you add rows up. Values come with their unit in the same row.',
		z
			.strictObject({
				states: upper(/^[A-Z]{2,3}$/, 'use a code such as CO')
					.optional()
					.describe(
						'Two-letter codes of states, such as CO, US for the country, or a group of states such as MTN.',
					),
				sectors: upper(
					/^(?:RES|COM|IND|TRA|OTH|ALL)$/,
					'use RES, COM, IND, TRA, OTH or ALL',
				)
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
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine(checkPeriods),
		Data,
		(a) => ({
			path: '/v2/electricity/retail-sales/data',
			query: dataQuery({
				...a,
				columns: a.columns,
				facets: { stateid: a.states, sectorid: a.sectors },
			}),
		}),
		explained,
	),
	'electricity.listGenerationByFuel': operation(
		'List how much electricity each grid operator made from each fuel, hour by hour, in megawatthours. Hours are in UTC. Grid operators, regions and the whole country (US48) come in one list, so name operators before you add rows up.',
		z
			.strictObject({
				operators: codes
					.optional()
					.describe(
						'Codes of grid operators or regions, such as CISO, MIDA or US48. datasets.listFacetValues has them all. Codes count capitals, and EIA answers one it does not know with an empty list.',
					),
				fuels: upper(/^[A-Z0-9]{2,3}$/, 'use a code such as SUN')
					.optional()
					.describe(
						'Codes of fuels: SUN solar, WND wind, WAT hydro, NUC nuclear, NG natural gas, COL coal, OIL petroleum, GEO geothermal, BAT batteries, PS pumped storage, OTH other. There are more: datasets.listFacetValues with route electricity/rto/fuel-type-data and facet fueltype has them all.',
					),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine((a, ctx) =>
				checkPeriods({ ...a, frequency: 'hourly' }, ctx),
			),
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
		explained,
	),
	'electricity.listDemandBySubregion': operation(
		'List the electricity demand of the parts of a grid operator, hour by hour, in megawatthours. Hours are in UTC.',
		z
			.strictObject({
				operators: codes
					.optional()
					.describe('Codes of grid operators, such as CISO.'),
				subregions: codes
					.optional()
					.describe(
						'Codes of the parts, such as PGAE. Codes count capitals, and EIA answers one it does not know with an empty list.',
					),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine((a, ctx) =>
				checkPeriods({ ...a, frequency: 'hourly' }, ctx),
			),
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
		explained,
	),
	'petroleum.listSpotPrices': operation(
		'List spot prices of crude oil and fuels, such as WTI crude. Without series, all products come in one list. Values come with their unit in the same row.',
		z
			.strictObject({
				series: codes
					.optional()
					.describe(
						'IDs of the series. RWTC is WTI crude at Cushing, RBRTE is Brent crude. datasets.listFacetValues has the rest. Codes count capitals, and EIA answers one it does not know with an empty list.',
					),
				frequency: z
					.enum(['daily', 'weekly', 'monthly', 'annual'])
					.default('daily')
					.describe('How often. The default is daily.'),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine(checkPeriods),
		Data,
		(a) => ({
			path: '/v2/petroleum/pri/spt/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: { series: a.series },
			}),
		}),
		explained,
	),
	'naturalGas.listPrices': operation(
		'List the spot price of natural gas at Henry Hub, or past prices of futures contracts. EIA has no prices of futures after April 5, 2024. Only the spot price, series RNGWHHD, goes on. Values come with their unit in the same row.',
		z
			.strictObject({
				series: codes
					.default(['RNGWHHD'])
					.describe(
						'IDs of the series. RNGWHHD is the Henry Hub spot price and the default. RNGC1 to RNGC4 are futures contracts, which end on April 5, 2024: RNGC1 is the next one to expire, RNGC2 the one after it.',
					),
				frequency: z
					.enum(['daily', 'weekly', 'monthly', 'annual'])
					.default('daily')
					.describe('How often. The default is daily.'),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine(checkPeriods),
		Data,
		(a) => ({
			path: '/v2/natural-gas/pri/fut/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: { series: a.series },
			}),
		}),
		explained,
	),
	'outlook.listShortTerm': operation(
		'List the Short-Term Energy Outlook of EIA: past values and the forecast. Rows do not say which is which. Newest first starts with the last month of the forecast, up to two years ahead, so set end to the present month for past values. Values come with their unit in the same row.',
		z
			.strictObject({
				series: codes
					.optional()
					.describe(
						'IDs of the series, such as PAPR_OPEC for the petroleum supply of OPEC. datasets.listFacetValues with route steo and facet seriesId has them all. Codes count capitals, and EIA answers one it does not know with an empty list.',
					),
				frequency: z
					.enum(['monthly', 'quarterly', 'annual'])
					.default('monthly')
					.describe('How often. The default is monthly.'),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine(checkPeriods),
		Data,
		(a) => ({
			path: '/v2/steo/data',
			query: dataQuery({
				...a,
				columns: ['value'],
				facets: { seriesId: a.series },
			}),
		}),
		explained,
	),
	'international.list': operation(
		'List energy statistics of countries. The same figure comes once for each unit, and groups of countries come together with countries, so name units and countries before you add rows up.',
		z
			.strictObject({
				countries: codes
					.optional()
					.describe(
						'Codes of countries, such as ARE. Codes count capitals, and EIA answers one it does not know with an empty list.',
					),
				products: codes
					.optional()
					.describe('IDs of products. 55 is crude oil and other liquids.'),
				activities: codes
					.optional()
					.describe('IDs of activities, such as production or consumption.'),
				units: codes
					.optional()
					.describe(
						'Codes of units. Values come in several units, so name one.',
					),
				frequency: z
					.enum(['monthly', 'quarterly', 'annual'])
					.default('annual')
					.describe('How often. The default is annual.'),
				start: period
					.optional()
					.describe(
						'First period, in the form of the frequency: 2024 for annual, 2024-Q1 for quarterly, 2024-01 for monthly, 2024-01-15 for weekly and daily, 2024-01-15T00 for hourly.',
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
						'Rows to skip, for the next page. `total` says how many there are.',
					),
			})
			.superRefine(checkPeriods),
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
		explained,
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
		listPrices: operations['naturalGas.listPrices'].endpoint,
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
// As above: each entry keeps its own ID.
export const eiaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
// As above: each entry keeps its own ID.
export const eiaEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
// As above: each entry keeps its own ID.
export const eiaEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
