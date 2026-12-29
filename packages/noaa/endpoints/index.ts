import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { NOAAContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		NOAAContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid NOAA ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid NOAA ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const identifier = z.string().regex(/^[A-Za-z0-9_-]+(?::[A-Za-z0-9_-]+)*$/);
const ids = z.union([identifier, z.array(identifier).min(1)]).optional();
const byId = z.strictObject({ id: identifier });
const date = z.iso.date();
const paging = {
	limit: z.int().min(1).max(1000).optional(),
	offset: z.int().nonnegative().optional(),
	sortfield: z
		.enum(['id', 'name', 'mindate', 'maxdate', 'datacoverage'])
		.optional(),
	sortorder: z.enum(['asc', 'desc']).optional(),
};
const windowFields = {
	...paging,
	startdate: date.optional(),
	enddate: date.optional(),
};
function chronological(range: { startdate?: string; enddate?: string }) {
	return !range.startdate || !range.enddate || range.startdate <= range.enddate;
}
const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-180).max(180);
const extent = z
	.tuple([latitude, longitude, latitude, longitude])
	.refine(([south, , north]) => south <= north, 'Invalid latitude range');
const item = z.object({
	id: z.string().min(1),
	name: z.string().min(1),
	mindate: z.string().nullish(),
	maxdate: z.string().nullish(),
	datacoverage: z.number().nullish(),
});
const station = item.extend({
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
	elevation: z.number().nullish(),
	elevationUnit: z.string().nullish(),
});
const observation = z.object({
	date: z.string().min(1),
	datatype: z.string().min(1),
	station: z.string().min(1),
	value: z.number(),
	attributes: z.string().nullish(),
});
const count = z.int().nonnegative();
const metadata = z
	.object({ resultset: z.object({ limit: count, offset: count, count }) })
	.nullish();
function page<T extends z.ZodType>(row: T) {
	return z.object({ results: z.array(row), metadata });
}

const operations = {
	'datasets.list': operation(
		'datasets.list',
		'GET',
		'/cdo-web/api/v2/datasets',
		z
			.strictObject({
				...windowFields,
				datatypeid: ids,
				locationid: ids,
				stationid: ids,
			})
			.refine(chronological, 'Invalid date range'),
		page(item),
		'Find climate datasets with matching measurements, dates or locations.',
	),
	'datasets.get': operation(
		'datasets.get',
		'GET',
		'/cdo-web/api/v2/datasets/{id}',
		byId,
		item,
		'Look up one climate dataset by ID.',
	),
	'dataCategories.list': operation(
		'dataCategories.list',
		'GET',
		'/cdo-web/api/v2/datacategories',
		z
			.strictObject({
				...windowFields,
				datasetid: ids,
				locationid: ids,
				stationid: ids,
			})
			.refine(chronological, 'Invalid date range'),
		page(item),
		'Find data categories available for a dataset, station or location.',
	),
	'dataCategories.get': operation(
		'dataCategories.get',
		'GET',
		'/cdo-web/api/v2/datacategories/{id}',
		byId,
		item,
		'Look up one data category by ID.',
	),
	'dataTypes.list': operation(
		'dataTypes.list',
		'GET',
		'/cdo-web/api/v2/datatypes',
		z
			.strictObject({
				...windowFields,
				datasetid: ids,
				locationid: ids,
				stationid: ids,
				datacategoryid: ids,
			})
			.refine(chronological, 'Invalid date range'),
		page(item),
		'List the measurement codes supported by a dataset or station.',
	),
	'dataTypes.get': operation(
		'dataTypes.get',
		'GET',
		'/cdo-web/api/v2/datatypes/{id}',
		byId,
		item,
		'Look up one observation type by ID.',
	),
	'locationCategories.list': operation(
		'locationCategories.list',
		'GET',
		'/cdo-web/api/v2/locationcategories',
		z
			.strictObject({ ...windowFields, datasetid: ids })
			.refine(chronological, 'Invalid date range'),
		page(item),
		'List geographic groupings available in a dataset.',
	),
	'locationCategories.get': operation(
		'locationCategories.get',
		'GET',
		'/cdo-web/api/v2/locationcategories/{id}',
		byId,
		item,
		'Look up one location category by ID.',
	),
	'locations.list': operation(
		'locations.list',
		'GET',
		'/cdo-web/api/v2/locations',
		z
			.strictObject({
				...windowFields,
				datasetid: ids,
				locationcategoryid: ids,
				datacategoryid: ids,
			})
			.refine(chronological, 'Invalid date range'),
		page(item),
		'Find location IDs by category, dates or dataset.',
	),
	'locations.get': operation(
		'locations.get',
		'GET',
		'/cdo-web/api/v2/locations/{id}',
		byId,
		item,
		'Look up one geographic location by ID.',
	),
	'stations.list': operation(
		'stations.list',
		'GET',
		'/cdo-web/api/v2/stations',
		z
			.strictObject({
				...windowFields,
				datasetid: ids,
				locationid: ids,
				datacategoryid: ids,
				datatypeid: ids,
				extent: extent.optional(),
			})
			.refine(chronological, 'Invalid date range'),
		page(station),
		'Find stations by dataset, location or extent in south, west, north, east order.',
	),
	'stations.get': operation(
		'stations.get',
		'GET',
		'/cdo-web/api/v2/stations/{id}',
		byId,
		station,
		'Look up one observation station by ID.',
	),
	'observations.list': operation(
		'observations.list',
		'GET',
		'/cdo-web/api/v2/data',
		z
			.strictObject({
				...paging,
				datasetid: identifier,
				stationid: ids,
				locationid: ids,
				datatypeid: ids,
				startdate: date,
				enddate: date,
				units: z.enum(['metric', 'standard']).optional(),
				includemetadata: z.boolean().optional(),
			})
			.refine(chronological, 'Invalid date range'),
		page(observation),
		'Read observations for a dataset and date range, optionally filtered by location, station or measurement code.',
	),
};
export const noaaEndpoints = {
	datasets: {
		list: operations['datasets.list'].endpoint,
		get: operations['datasets.get'].endpoint,
	},
	dataCategories: {
		list: operations['dataCategories.list'].endpoint,
		get: operations['dataCategories.get'].endpoint,
	},
	dataTypes: {
		list: operations['dataTypes.list'].endpoint,
		get: operations['dataTypes.get'].endpoint,
	},
	locationCategories: {
		list: operations['locationCategories.list'].endpoint,
		get: operations['locationCategories.get'].endpoint,
	},
	locations: {
		list: operations['locations.list'].endpoint,
		get: operations['locations.get'].endpoint,
	},
	stations: {
		list: operations['stations.list'].endpoint,
		get: operations['stations.get'].endpoint,
	},
	observations: { list: operations['observations.list'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const noaaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const noaaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const noaaEndpointInputSchemas = project('input');
export const noaaEndpointOutputSchemas = project('output');
