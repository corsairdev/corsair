import { z } from 'zod';

// EIA sends its warnings in a form that its docs do not describe, so they are passed on unchecked.
const open = z.unknown();
// Values come as text, because some are too long for a number.
const Row = z.looseObject({ period: z.union([z.string(), z.number()]) });
export const Data = z.looseObject({
	total: z.union([z.string(), z.number()]),
	dateFormat: z.string().nullish(),
	frequency: z.string().nullish(),
	description: z.string().nullish(),
	data: Row.array(),
	warnings: open.optional(),
	apiVersion: z.string().nullish(),
});
export const Node = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	routes: z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		})
		.array()
		.nullish(),
	frequency: z
		.looseObject({
			id: z.string(),
			description: z.string().nullish(),
			query: z.string().nullish(),
			format: z.string().nullish(),
		})
		.array()
		.nullish(),
	facets: z
		.looseObject({ id: z.string(), description: z.string().nullish() })
		.array()
		.nullish(),
	data: z
		.record(
			z.string(),
			z.looseObject({
				alias: z.string().nullish(),
				units: z.string().nullish(),
			}),
		)
		.nullish(),
	startPeriod: z.string().nullish(),
	endPeriod: z.string().nullish(),
	defaultDateFormat: z.string().nullish(),
	defaultFrequency: z.string().nullish(),
	apiVersion: z.string().nullish(),
});
export const Facets = z.looseObject({
	totalFacets: z.union([z.string(), z.number()]).nullish(),
	facets: z
		.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			alias: z.string().nullish(),
		})
		.array(),
	apiVersion: z.string().nullish(),
});
