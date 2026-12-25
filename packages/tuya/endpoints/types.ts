import type { UnionToIntersection } from 'corsair/core';
import type { z } from 'zod';
import { categories, devices } from './devices';
import { homes, rooms } from './homes';
import { automations, rules, scenes, timers } from './scenes';
import { cameras, notifications, statistics, weather } from './services';
import { groups, spaces } from './spaces';

export const operations = {
	devices,
	categories,
	homes,
	rooms,
	spaces,
	groups,
	rules,
	scenes,
	automations,
	timers,
	weather,
	notifications,
	statistics,
	cameras,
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
export const TuyaEndpointInputSchemas = Object.fromEntries(
	entries.map(([path, op]) => [path, op.input]),
) as { [K in keyof Flat]: Flat[K]['input'] };
export const TuyaEndpointOutputSchemas = Object.fromEntries(
	entries.map(([path, op]) => [path, op.output]),
) as { [K in keyof Flat]: Flat[K]['output'] };
export type TuyaEndpointInputs = {
	[K in keyof Flat]: z.input<Flat[K]['input']>;
};
export type TuyaEndpointOutputs = {
	[K in keyof Flat]: z.output<Flat[K]['output']>;
};
export const tuyaEndpointSchemas = Object.fromEntries(
	entries.map(([path, { input, output }]) => [path, { input, output }]),
) as {
	[K in keyof Flat]: Pick<Flat[K], 'input' | 'output'>;
};
export const tuyaEndpointMeta = Object.fromEntries(
	entries.map(([path, { riskLevel, description }]) => [
		path,
		{ riskLevel, description },
	]),
) as {
	[K in keyof Flat]: Pick<Flat[K], 'riskLevel' | 'description'>;
};
