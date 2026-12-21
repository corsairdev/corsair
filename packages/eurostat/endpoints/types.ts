import { z } from 'zod';

const text = z.string();
const lang = z.enum(['EN', 'FR', 'DE']).optional();
const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,119}$/);
const resource = {
	id,
	lang,
	version: z
		.string()
		.regex(/^\d+(?:\.\d+){0,2}$/)
		.optional(),
};
const paging = {
	offset: z.int().nonnegative().optional(),
	limit: z.int().min(1).max(1000).optional(),
};
const search = {
	...paging,
	lang,
	query: z.string().trim().min(1).max(150).optional(),
};
const cursor = {
	total: z.int().nonnegative(),
	nextOffset: z.int().positive().nullable(),
};
const header = z.object({
	id: text,
	version: text,
	name: text.optional(),
	description: text.optional(),
});
const dimension = z.object({
	id: text,
	role: z.enum(['Dimension', 'TimeDimension', 'Attribute']),
	position: z.int().positive().optional(),
	codelist: text.optional(),
	version: text.optional(),
});
const cataloguePage = z.object({
	...cursor,
	items: z.array(
		z.object({
			code: text,
			title: text,
			type: z.enum(['dataset', 'table']),
			updated: text.nullable(),
			structureUpdated: text.nullable(),
			start: text.nullable(),
			end: text.nullable(),
			values: z.int().nonnegative(),
		}),
	),
});

const filterName = z
	.string()
	.regex(/^[A-Za-z][A-Za-z0-9_]{0,79}$/)
	.refine(
		(key) =>
			![
				'lang',
				'format',
				'callback',
				'compress',
				'geolevel',
				'sincetimeperiod',
				'untiltimeperiod',
				'lasttimeperiod',
				'async',
				'time_period',
			].includes(key.toLowerCase()),
	);
const code = z.string().trim().min(1).max(150);
const dataFields = {
	dataset: id,
	lang,
	filters: z
		.record(filterName, z.union([code, z.array(code).min(1).max(150)]))
		.optional(),
	geoLevel: z
		.enum(['aggregate', 'country', 'nuts1', 'nuts2', 'nuts3', 'city'])
		.optional(),
	sinceTimePeriod: code.optional(),
	untilTimePeriod: code.optional(),
	lastTimePeriod: z.int().positive().optional(),
};
const querySchema = z.strictObject(dataFields);
function valid(input: z.input<typeof querySchema>) {
	const keys = Object.keys(input.filters ?? {}).map((s) => s.toLowerCase());
	if (keys.length !== new Set(keys).size || keys.length > 60) return false;
	if (input.geoLevel && keys.includes('geo')) return false;
	const modes = [
		keys.includes('time'),
		!!input.lastTimePeriod,
		!!(input.sinceTimePeriod || input.untilTimePeriod),
	];
	return modes.filter(Boolean).length <= 1;
}
const position = z.int().nonnegative();
const axis = z.looseObject({
	label: text.optional(),
	category: z.looseObject({
		index: z.union([z.record(text, position), z.array(text)]),
		label: z.record(text, text).optional(),
	}),
});
const cellKey = z.string().regex(/^(0|[1-9]\d*)$/);
const value = z.number().nullable();
const flag = text.nullable();
export const cube = z
	.looseObject({
		class: z.literal('dataset'),
		version: z.literal('2.0'),
		label: text,
		source: text.optional(),
		updated: text.optional(),
		id: z.array(text).min(1),
		size: z.array(position),
		dimension: z.record(text, axis),
		value: z.union([z.record(cellKey, value), z.array(value)]),
		status: z.union([text, z.record(cellKey, flag), z.array(flag)]).optional(),
		// JSON-stat extensions are provider-defined and vary by dataset.
		extension: z.record(text, z.unknown()).optional(),
	})
	.refine((data) => {
		if (
			data.id.length !== data.size.length ||
			new Set(data.id).size !== data.id.length
		)
			return false;
		const total = data.size.reduce((n, size) => n * size, 1);
		if (
			!Number.isSafeInteger(total) ||
			Object.keys(data.value).some((key) => Number(key) >= total)
		)
			return false;
		return data.id.every((key, i) => {
			const index = data.dimension[key]?.category.index;
			if (!index) return false;
			const entries = Object.values(index);
			if (
				entries.length !== data.size[i] ||
				new Set(entries).size !== entries.length
			)
				return false;
			return (
				Array.isArray(index) ||
				Object.values(index).every((position) => position < entries.length)
			);
		});
	});
const rows = z.object({
	...cursor,
	label: text,
	updated: text.optional(),
	items: z.array(
		z.object({
			coordinates: z.record(text, text),
			value: z.number(),
			status: flag,
		}),
	),
});

export const EurostatEndpointInputSchemas = {
	'data.get': z.strictObject(dataFields).refine(valid),
	'observations.list': z
		.strictObject({ ...dataFields, ...paging })
		.refine(valid),
	'datasets.search': z.strictObject({
		...search,
		type: z.enum(['dataset', 'table']).optional(),
	}),
	'datasets.get': z.strictObject(resource),
	'structures.get': z.strictObject(resource),
	'codelists.get': z.strictObject({ ...resource, ...search }),
} as const;
export const EurostatEndpointOutputSchemas = {
	'data.get': cube,
	'observations.list': rows,
	'datasets.search': cataloguePage,
	'datasets.get': header.extend({ structure: z.string().min(1) }),
	'structures.get': header.extend({ dimensions: z.array(dimension).min(1) }),
	'codelists.get': header.extend({
		...cursor,
		items: z.array(z.object({ id: text, name: text.optional() })),
	}),
} as const satisfies Record<
	keyof typeof EurostatEndpointInputSchemas,
	z.ZodType
>;
export type EurostatOperation = keyof typeof EurostatEndpointInputSchemas;
export type EurostatEndpointInputs = {
	[K in EurostatOperation]: z.input<(typeof EurostatEndpointInputSchemas)[K]>;
};
export type EurostatEndpointOutputs = {
	[K in EurostatOperation]: z.output<(typeof EurostatEndpointOutputSchemas)[K]>;
};
