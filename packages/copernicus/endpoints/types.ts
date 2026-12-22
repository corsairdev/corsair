import type { UnionToIntersection } from 'corsair/core';
import type { z } from 'zod';
import { catalog, products, subscriptions, traces } from './catalog';
import { batch, batchStatistics, imagery } from './imagery';
import { jobs, openeo, processGraphs } from './openeo';
import { ownData, zarr } from './own-data';

export const operations = {
	catalog,
	products,
	imagery,
	openeo,
	jobs,
	processGraphs,
	subscriptions,
	traces,
	batch,
	batchStatistics,
	ownData,
	zarr,
};

type Operations = typeof operations;
type Catalog = {
	[G in keyof Operations]: {
		[K in keyof Operations[G] & string as `${G}.${K}`]: Operations[G][K];
	};
};
type Flat = UnionToIntersection<Catalog[keyof Catalog]>;

const entries = Object.entries(operations).flatMap(([group, items]) =>
	Object.entries(items).map(
		([name, item]) => [group + '.' + name, item] as const,
	),
);
export const CopernicusEndpointInputSchemas = Object.fromEntries(
	entries.map(([path, op]) => [path, op.input]),
) as { [K in keyof Flat]: Flat[K]['input'] };
export const CopernicusEndpointOutputSchemas = Object.fromEntries(
	entries.map(([path, op]) => [path, op.output]),
) as { [K in keyof Flat]: Flat[K]['output'] };
export type CopernicusEndpointInputs = {
	[K in keyof Flat]: z.input<Flat[K]['input']>;
};
export type CopernicusEndpointOutputs = {
	[K in keyof Flat]: z.output<Flat[K]['output']>;
};
export const copernicusEndpointSchemas = Object.fromEntries(
	entries.map(([path, { input, output }]) => [path, { input, output }]),
) as {
	[K in keyof Flat]: Pick<Flat[K], 'input' | 'output'>;
};
export const copernicusEndpointMeta = Object.fromEntries(
	entries.map(([path, { riskLevel, description }]) => [
		path,
		{ riskLevel, description },
	]),
) as {
	[K in keyof Flat]: Pick<Flat[K], 'riskLevel' | 'description'>;
};
